"use client"

import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Printer, Download } from "lucide-react"
import { useRef } from "react"

interface InvoiceItem {
  medicine_name: string
  quantity: number
  unit_price: number
  line_total: number
}

interface InvoiceProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  receiptNumber: string
  items: InvoiceItem[]
  subtotal: number
  discount: number
  total: number
  paymentMethod: string
  date: Date
  customerName?: string
}

export function InvoicePrinter({
  open,
  onOpenChange,
  receiptNumber,
  items,
  subtotal,
  discount,
  total,
  paymentMethod,
  date,
  customerName,
}: InvoiceProps) {
  const printRef = useRef<HTMLDivElement>(null)

  const handlePrint = () => {
    if (printRef.current) {
      const printWindow = window.open("", "", "width=800,height=600")
      if (printWindow) {
        printWindow.document.write(printRef.current.innerHTML)
        printWindow.document.close()
        printWindow.print()
      }
    }
  }

  const handleDownloadPDF = () => {
    // Simple PDF download simulation
    const content = printRef.current?.innerText || ""
    const element = document.createElement("a")
    element.setAttribute("href", "data:text/plain;charset=utf-8," + encodeURIComponent(content))
    element.setAttribute("download", `Receipt-${receiptNumber}.txt`)
    element.style.display = "none"
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Invoice Preview</DialogTitle>
        </DialogHeader>

        <div ref={printRef} className="bg-white p-6 text-sm font-mono">
          <div className="text-center mb-6 border-b pb-4">
            <h1 className="text-2xl font-bold">A-PHARMA</h1>
            <p className="text-muted-foreground">Professional Pharmacy Management</p>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-6">
            <div>
              <p className="font-semibold">Receipt #: {receiptNumber}</p>
              <p>Date: {date.toLocaleDateString()}</p>
              <p>Time: {date.toLocaleTimeString()}</p>
            </div>
            <div className="text-right">
              {customerName && <p className="font-semibold">Customer: {customerName}</p>}
              <p>Payment: {paymentMethod}</p>
            </div>
          </div>

          <table className="w-full mb-6 border-y">
            <thead>
              <tr className="border-b">
                <th className="text-left py-2">Item</th>
                <th className="text-right py-2">Qty</th>
                <th className="text-right py-2">Price</th>
                <th className="text-right py-2">Total</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item, index) => (
                <tr key={index} className="border-b">
                  <td className="py-2">{item.medicine_name}</td>
                  <td className="text-right">{item.quantity}</td>
                  <td className="text-right">${item.unit_price.toFixed(2)}</td>
                  <td className="text-right">${item.line_total.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="space-y-2 mb-6 text-right border-t pt-4">
            <div className="flex justify-end gap-4">
              <span>Subtotal:</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            {discount > 0 && (
              <div className="flex justify-end gap-4 text-amber-600">
                <span>Discount:</span>
                <span>-${discount.toFixed(2)}</span>
              </div>
            )}
            <div className="flex justify-end gap-4 font-bold text-lg border-t pt-2">
              <span>TOTAL:</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>

          <div className="text-center border-t pt-4 text-xs text-muted-foreground">
            <p>Thank you for your purchase!</p>
            <p>Please visit us again</p>
          </div>
        </div>

        <div className="flex gap-2 justify-end">
          <Button onClick={handlePrint} className="gap-2">
            <Printer className="w-4 h-4" />
            Print
          </Button>
          <Button onClick={handleDownloadPDF} variant="outline" className="gap-2 bg-transparent">
            <Download className="w-4 h-4" />
            Download
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
