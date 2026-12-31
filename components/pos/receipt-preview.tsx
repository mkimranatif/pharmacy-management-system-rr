"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Printer, Mail } from "lucide-react"

interface ReceiptItem {
  medicine_name: string
  quantity: number
  unit_price: number
  line_total: number
}

interface Props {
  receipt_number: string
  items: ReceiptItem[]
  subtotal: number
  discount: number
  total: number
  customer_name?: string
  payment_method: string
  date: Date
}

export function ReceiptPreview({
  receipt_number,
  items,
  subtotal,
  discount,
  total,
  customer_name,
  payment_method,
  date,
}: Props) {
  const handlePrint = () => {
    window.print()
  }

  return (
    <Card className="w-full max-w-md mx-auto print:shadow-none">
      <CardHeader className="text-center pb-2">
        <CardTitle className="text-lg">Pharmacy Receipt</CardTitle>
        <p className="text-xs text-muted-foreground">{receipt_number}</p>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="border-t border-b py-2 space-y-1 text-xs">
          <p>{date.toLocaleDateString()}</p>
          {customer_name && <p>Customer: {customer_name}</p>}
          <p>Payment: {payment_method}</p>
        </div>

        <div className="space-y-2">
          <table className="w-full text-xs">
            <tbody>
              {items.map((item, idx) => (
                <tr key={idx} className="border-b last:border-0">
                  <td className="py-1">{item.medicine_name}</td>
                  <td className="text-right">{item.quantity}x</td>
                  <td className="text-right">${item.line_total.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="space-y-1 text-sm border-t pt-2">
          <div className="flex justify-between">
            <span>Subtotal:</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          {discount > 0 && (
            <div className="flex justify-between text-amber-600">
              <span>Discount:</span>
              <span>-${discount.toFixed(2)}</span>
            </div>
          )}
          <div className="flex justify-between font-bold border-t pt-1">
            <span>Total:</span>
            <span>${total.toFixed(2)}</span>
          </div>
        </div>

        <div className="flex gap-2 print:hidden">
          <Button onClick={handlePrint} variant="outline" size="sm" className="flex-1 gap-2 bg-transparent">
            <Printer className="w-4 h-4" />
            Print
          </Button>
          <Button variant="outline" size="sm" className="flex-1 gap-2 bg-transparent">
            <Mail className="w-4 h-4" />
            Email
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
