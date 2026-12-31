"use client"

import { useAuth } from "@/components/auth-provider"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { Sidebar } from "@/components/sidebar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { AlertCircle, Search, ShoppingCart } from "lucide-react"
import { POSCart } from "@/components/pos/pos-cart"
import { POSSearch } from "@/components/pos/pos-search"

interface CartItem {
  medicine_id: number
  medicine_name: string
  batch_id: number
  batch_number: string
  quantity: number
  unit_price: number
  max_quantity: number
  expiry_date: string
}

export default function POSPage() {
  const { user, loading, isAuthenticated } = useAuth()
  const router = useRouter()
  const [cartItems, setCartItems] = useState<CartItem[]>([])
  const [discount, setDiscount] = useState("0")
  const [discountType, setDiscountType] = useState<"fixed" | "percentage">("fixed")
  const [paymentMethod, setPaymentMethod] = useState("CASH")
  const [loadingCheckout, setLoadingCheckout] = useState(false)
  const [checkoutMessage, setCheckoutMessage] = useState<{ type: "success" | "error"; text: string } | null>(null)
  const [customer, setCustomer] = useState("")
  const [dosageInstructions, setDosageInstructions] = useState("")

  useEffect(() => {
    if (!loading && (!isAuthenticated || (user?.role !== "ADMIN" && user?.role !== "PHARMACIST"))) {
      router.push("/auth/login")
    }
  }, [loading, isAuthenticated, user?.role, router])

  const handleAddToCart = (item: CartItem) => {
    setCartItems((prev) => {
      const existing = prev.find((i) => i.medicine_id === item.medicine_id && i.batch_id === item.batch_id)

      if (existing) {
        return prev.map((i) =>
          i.medicine_id === item.medicine_id && i.batch_id === item.batch_id
            ? { ...i, quantity: Math.min(i.quantity + 1, i.max_quantity) }
            : i,
        )
      }

      return [...prev, item]
    })
  }

  const handleUpdateQuantity = (medicineId: number, batchId: number, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveItem(medicineId, batchId)
    } else {
      setCartItems((prev) =>
        prev.map((i) =>
          i.medicine_id === medicineId && i.batch_id === batchId
            ? { ...i, quantity: Math.min(quantity, i.max_quantity) }
            : i,
        ),
      )
    }
  }

  const handleRemoveItem = (medicineId: number, batchId: number) => {
    setCartItems((prev) => prev.filter((i) => !(i.medicine_id === medicineId && i.batch_id === batchId)))
  }

  const handleClearCart = () => {
    setCartItems([])
    setDiscount("0")
    setPaymentMethod("CASH")
    setCustomer("")
    setDosageInstructions("")
  }

  const calculateSubtotal = () => {
    return cartItems.reduce((sum, item) => sum + item.unit_price * item.quantity, 0)
  }

  const calculateDiscount = () => {
    const subtotal = calculateSubtotal()
    if (discountType === "fixed") {
      return Math.min(Number.parseFloat(discount) || 0, subtotal)
    } else {
      return (subtotal * (Number.parseFloat(discount) || 0)) / 100
    }
  }

  const calculateTotal = () => {
    const subtotal = calculateSubtotal()
    const discountAmount = calculateDiscount()
    return Math.max(0, subtotal - discountAmount)
  }

  const handleCheckout = async () => {
    if (cartItems.length === 0) {
      setCheckoutMessage({ type: "error", text: "Cart is empty" })
      return
    }

    setLoadingCheckout(true)
    setCheckoutMessage(null)

    try {
      const subtotal = calculateSubtotal()
      const discountAmount = calculateDiscount()
      const total = calculateTotal()

      const res = await fetch("/api/sales", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          user_id: user?.id,
          customer: customer,
          dosage_instructions: dosageInstructions,
          items: cartItems.map((item) => ({
            medicine_id: item.medicine_id,
            batch_id: item.batch_id,
            quantity_sold: item.quantity,
            unit_price_at_sale: item.unit_price,
            line_total: item.unit_price * item.quantity,
          })),
          subtotal,
          discount_amount: discountAmount,
          tax_amount: 0,
          total_amount: total,
          payment_method: paymentMethod,
        }),
      })

      if (!res.ok) {
        throw new Error("Checkout failed")
      }

      const result = await res.json()

      setCheckoutMessage({
        type: "success",
        text: `Sale completed! Receipt: ${result.receipt_number}`,
      })

      // Reset cart and form
      setCartItems([])
      setDiscount("0")
      setPaymentMethod("CASH")
      setCustomer("")
      setDosageInstructions("")

      // Reset message after 5 seconds
      setTimeout(() => {
        setCheckoutMessage(null)
      }, 5000)
    } catch (error) {
      console.error("Checkout error:", error)
      setCheckoutMessage({
        type: "error",
        text: error instanceof Error ? error.message : "Checkout failed",
      })
    } finally {
      setLoadingCheckout(false)
    }
  }

  if (loading) {
    return <div className="flex items-center justify-center h-screen">Loading...</div>
  }

  const subtotal = calculateSubtotal()
  const discountAmount = calculateDiscount()
  const total = calculateTotal()

  return (
    <div className="flex h-screen w-full">
      <Sidebar />
      <div className="ml-64 flex-1 flex flex-col overflow-hidden bg-[#f9fafb]">
        <div className="flex-1 overflow-y-auto p-8">
          <div className="max-w-7xl mx-auto">
            <h1 className="text-3xl font-bold mb-2">Point of Sale</h1>
            <p className="text-muted-foreground mb-8">Fast checkout for customer sales</p>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Search & Cart Section */}
              <div className="lg:col-span-2 space-y-6">
                {checkoutMessage && (
                  <div
                    className={`flex items-center gap-2 p-4 rounded-lg ${
                      checkoutMessage.type === "success"
                        ? "bg-green-100 border border-green-300 text-green-700"
                        : "bg-destructive/10 border border-destructive/20 text-destructive"
                    }`}
                  >
                    <AlertCircle className="w-4 h-4" />
                    <p className="text-sm font-medium">{checkoutMessage.text}</p>
                  </div>
                )}

                {/* Search */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Search className="w-5 h-5" />
                      Search Medicines
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <POSSearch onSelectMedicine={handleAddToCart} />
                  </CardContent>
                </Card>

                {/* Cart */}
                <POSCart
                  items={cartItems}
                  onUpdateQuantity={handleUpdateQuantity}
                  onRemoveItem={handleRemoveItem}
                  onClearCart={handleClearCart}
                />
              </div>

              {/* Payment Section */}
              <div className="space-y-4">
                <Card className="sticky top-8">
                  <CardHeader>
                    <CardTitle>Checkout</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {/* Customer Selection */}
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Customer (Optional)</label>
                      <Input
                        type="text"
                        placeholder="Select or create customer..."
                        value={customer}
                        onChange={(e) => setCustomer(e.target.value)}
                        className="flex-1"
                      />
                    </div>

                    {/* Dosage Instructions */}
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Dosage Instructions (For Labels)</label>
                      <Input
                        type="text"
                        placeholder="e.g., 1+0+1 after meals"
                        value={dosageInstructions}
                        onChange={(e) => setDosageInstructions(e.target.value)}
                        className="flex-1"
                      />
                    </div>

                    {/* Subtotal */}
                    <div className="flex justify-between pb-3 border-b border-border">
                      <span className="text-muted-foreground">Subtotal:</span>
                      <span className="font-semibold">${subtotal.toFixed(2)}</span>
                    </div>

                    {/* Discount */}
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Discount</label>
                      <div className="flex gap-2">
                        <Input
                          type="number"
                          step="0.01"
                          value={discount}
                          onChange={(e) => setDiscount(e.target.value)}
                          placeholder="0"
                          className="flex-1"
                        />
                        <Select
                          value={discountType}
                          onValueChange={(val) => setDiscountType(val as "fixed" | "percentage")}
                        >
                          <SelectTrigger className="w-24">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="fixed">$</SelectItem>
                            <SelectItem value="percentage">%</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      {discountAmount > 0 && (
                        <div className="flex justify-between pt-2 border-t border-border">
                          <span className="text-sm text-muted-foreground">Discount:</span>
                          <span className="text-sm font-semibold text-amber-600">-${discountAmount.toFixed(2)}</span>
                        </div>
                      )}
                    </div>

                    {/* Total */}
                    <div className="flex justify-between pt-3 pb-4 border-b border-border">
                      <span className="text-lg font-bold">Total:</span>
                      <span className="text-2xl font-bold text-primary">${total.toFixed(2)}</span>
                    </div>

                    {/* Payment Method */}
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Payment Method</label>
                      <Select value={paymentMethod} onValueChange={setPaymentMethod}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="CASH">Cash</SelectItem>
                          <SelectItem value="CARD">Card</SelectItem>
                          <SelectItem value="CREDIT">Credit (Due)</SelectItem>
                          <SelectItem value="MOBILE">Mobile Payment</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Checkout Button */}
                    <Button
                      onClick={handleCheckout}
                      disabled={cartItems.length === 0 || loadingCheckout}
                      className="w-full gap-2"
                      size="lg"
                    >
                      <ShoppingCart className="w-5 h-5" />
                      {loadingCheckout ? "Processing..." : "Complete Sale"}
                    </Button>

                    {/* Print & Share Options */}
                    <div className="grid grid-cols-2 gap-2 pt-2">
                      <Button
                        variant="outline"
                        size="sm"
                        className="gap-2 bg-transparent"
                        onClick={() => window.print()}
                      >
                        📄 Print Invoice
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="gap-2 bg-transparent"
                        onClick={() => alert("Print prescription labels with dosage: " + dosageInstructions)}
                      >
                        🏷️ Print Labels
                      </Button>
                    </div>

                    <div className="grid grid-cols-2 gap-2 pt-2">
                      <Button
                        variant="outline"
                        size="sm"
                        className="gap-2 bg-transparent text-green-600"
                        onClick={() => {
                          const message = `Invoice Total: $${total.toFixed(2)}\nItems: ${cartItems.length}\nPayment: ${paymentMethod}`
                          window.open(`https://wa.me/?text=${encodeURIComponent(message)}`, "_blank")
                        }}
                      >
                        📱 WhatsApp
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="gap-2 bg-transparent"
                        onClick={() =>
                          alert("SMS Notification: Invoice for $" + total.toFixed(2) + " sent to customer")
                        }
                      >
                        💬 SMS
                      </Button>
                    </div>

                    <Button onClick={handleClearCart} variant="outline" className="w-full bg-transparent">
                      Clear Cart
                    </Button>

                    {/* Cart Summary */}
                    <div className="pt-4 border-t border-border space-y-2">
                      <p className="text-sm text-muted-foreground">
                        {cartItems.length} {cartItems.length === 1 ? "item" : "items"} in cart
                      </p>
                      {cartItems.length > 0 && (
                        <p className="text-xs text-muted-foreground">
                          {cartItems.reduce((sum, item) => sum + item.quantity, 0)} units total
                        </p>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
