"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Trash2, AlertTriangle } from "lucide-react"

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

interface Props {
  items: CartItem[]
  onUpdateQuantity: (medicineId: number, batchId: number, quantity: number) => void
  onRemoveItem: (medicineId: number, batchId: number) => void
  onClearCart: () => void
}

export function POSCart({ items, onUpdateQuantity, onRemoveItem, onClearCart }: Props) {
  if (items.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Shopping Cart</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-center text-muted-foreground py-8">
            Cart is empty. Search and add medicines to get started.
          </p>
        </CardContent>
      </Card>
    )
  }

  const itemsCount = items.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0">
        <CardTitle>Shopping Cart ({itemsCount})</CardTitle>
        <Button onClick={onClearCart} variant="outline" size="sm">
          Clear All
        </Button>
      </CardHeader>
      <CardContent>
        <div className="space-y-3 max-h-96 overflow-y-auto">
          {items.map((item) => {
            const expiryDate = new Date(item.expiry_date)
            const isExpiringSoon = expiryDate <= new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)

            return (
              <div
                key={`${item.medicine_id}-${item.batch_id}`}
                className={`${isExpiringSoon ? "border-amber-200 bg-amber-50" : "border-border"} p-3 border rounded-lg space-y-2`}
              >
                <div className="flex justify-between items-start gap-2">
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-sm truncate">{item.medicine_name}</h4>
                    <p className="text-xs text-muted-foreground">{item.batch_number}</p>
                    {isExpiringSoon && (
                      <p className="text-xs text-amber-700 flex items-center gap-1 mt-1">
                        <AlertTriangle className="w-3 h-3" />
                        Expiring soon
                      </p>
                    )}
                  </div>
                  <Button
                    onClick={() => onRemoveItem(item.medicine_id, item.batch_id)}
                    variant="ghost"
                    size="sm"
                    className="text-destructive hover:text-destructive"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>

                <div className="flex items-center gap-2">
                  <div className="flex-1 flex items-center gap-2">
                    <Button
                      onClick={() => onUpdateQuantity(item.medicine_id, item.batch_id, item.quantity - 1)}
                      variant="outline"
                      size="sm"
                      className="w-8 h-8 p-0"
                    >
                      -
                    </Button>
                    <Input
                      type="number"
                      min="1"
                      max={item.max_quantity}
                      value={item.quantity}
                      onChange={(e) =>
                        onUpdateQuantity(item.medicine_id, item.batch_id, Number.parseInt(e.target.value) || 1)
                      }
                      className="w-12 h-8 text-center"
                    />
                    <Button
                      onClick={() => onUpdateQuantity(item.medicine_id, item.batch_id, item.quantity + 1)}
                      variant="outline"
                      size="sm"
                      className="w-8 h-8 p-0"
                    >
                      +
                    </Button>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold">${(item.unit_price * item.quantity).toFixed(2)}</p>
                    <p className="text-xs text-muted-foreground">${item.unit_price.toFixed(2)} each</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
