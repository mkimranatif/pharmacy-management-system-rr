"use client"

import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Printer } from "lucide-react"

interface Receipt {
  id: string
  sale_id: string
  receipt_number: string
  created_at: string
}

interface Props {
  receipt: Receipt
}

export function ReceiptTemplate({ receipt }: Props) {
  const handlePrint = () => {
    window.print()
  }

  return (
    <Card className="w-full max-w-sm print:shadow-none print:border-0">
      <CardHeader className="text-center border-b py-4">
        <h1 className="text-2xl font-bold">PHARMACY</h1>
        <p className="text-sm text-muted-foreground">Receipt #{receipt.receipt_number}</p>
      </CardHeader>

      <CardContent className="py-6 space-y-4">
        <div className="text-center text-sm">
          <p>Date: {new Date(receipt.created_at).toLocaleDateString()}</p>
          <p>Time: {new Date(receipt.created_at).toLocaleTimeString()}</p>
        </div>

        <div className="border-t border-b py-4 space-y-2 text-sm">
          <div className="flex justify-between">
            <span>Medicine Name</span>
            <span>Amount</span>
          </div>
          <p className="text-xs text-muted-foreground">[Items would be listed here]</p>
        </div>

        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span>Subtotal:</span>
            <span>$0.00</span>
          </div>
          <div className="flex justify-between font-bold border-t pt-2">
            <span>Total:</span>
            <span>$0.00</span>
          </div>
        </div>

        <div className="border-t pt-4 text-center text-xs text-muted-foreground">
          <p>Thank you for your purchase!</p>
          <p>Please keep your receipt</p>
        </div>

        <Button onClick={handlePrint} className="w-full gap-2 print:hidden">
          <Printer className="w-4 h-4" />
          Print Receipt
        </Button>
      </CardContent>
    </Card>
  )
}
