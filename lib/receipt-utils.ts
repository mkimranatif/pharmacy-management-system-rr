export function generateReceiptNumber(): string {
  const timestamp = Date.now().toString(36).toUpperCase()
  const random = Math.random().toString(36).substr(2, 5).toUpperCase()
  return `REC-${timestamp}-${random}`
}

export function formatReceiptDate(date: Date): string {
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  })
}

export function formatReceiptTime(date: Date): string {
  return date.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  })
}

export interface ReceiptItem {
  name: string
  quantity: number
  unitPrice: number
  lineTotal: number
}

export interface ReceiptData {
  receiptNumber: string
  date: Date
  items: ReceiptItem[]
  subtotal: number
  discount: number
  tax: number
  total: number
  paymentMethod: string
  customerName?: string
}

export function calculateReceiptTotals(items: ReceiptItem[]) {
  const subtotal = items.reduce((sum, item) => sum + item.lineTotal, 0)
  return { subtotal }
}

export function formatCurrency(value: number): string {
  return `$${value.toFixed(2)}`
}
