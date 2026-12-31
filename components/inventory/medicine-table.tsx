import { Card, CardContent } from "@/components/ui/card"
import { AlertTriangle } from "lucide-react"

interface Medicine {
  id: number
  sku: string
  name: string
  category: string
  cost_price: number
  selling_price: number
  reorder_level: number
}

interface Batch {
  id: number
  medicine_id: number
  batch_number: string
  quantity_in_stock: number
  expiry_date: string
  date_received: string
  supplier_name: string
}

interface Props {
  medicines: Medicine[]
  batches: Batch[]
  getTotalStock: (medicineId: number) => number
}

export function MedicineTable({ medicines, batches, getTotalStock }: Props) {
  if (medicines.length === 0) {
    return (
      <Card>
        <CardContent className="pt-6">
          <p className="text-center text-muted-foreground">
            No medicines found. Add the first medicine to get started.
          </p>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border">
            <th className="text-left py-3 px-4 font-semibold text-muted-foreground">Name</th>
            <th className="text-left py-3 px-4 font-semibold text-muted-foreground">SKU</th>
            <th className="text-left py-3 px-4 font-semibold text-muted-foreground">Category</th>
            <th className="text-right py-3 px-4 font-semibold text-muted-foreground">Stock</th>
            <th className="text-right py-3 px-4 font-semibold text-muted-foreground">Cost</th>
            <th className="text-right py-3 px-4 font-semibold text-muted-foreground">Selling</th>
            <th className="text-center py-3 px-4 font-semibold text-muted-foreground">Status</th>
          </tr>
        </thead>
        <tbody>
          {medicines.map((medicine) => {
            const totalStock = getTotalStock(medicine.id)
            const isLowStock = totalStock <= medicine.reorder_level
            const medicineBatches = batches.filter((b) => b.medicine_id === medicine.id)
            const hasExpiringSoon = medicineBatches.some((b) => {
              const expiryDate = new Date(b.expiry_date)
              return expiryDate <= new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
            })

            return (
              <tr key={medicine.id} className="border-b border-border hover:bg-muted/50">
                <td className="py-3 px-4 font-medium">{medicine.name}</td>
                <td className="py-3 px-4 text-muted-foreground">{medicine.sku}</td>
                <td className="py-3 px-4">{medicine.category}</td>
                <td className="py-3 px-4 text-right font-semibold">{totalStock}</td>
                <td className="py-3 px-4 text-right">${medicine.cost_price.toFixed(2)}</td>
                <td className="py-3 px-4 text-right">${medicine.selling_price.toFixed(2)}</td>
                <td className="py-3 px-4 text-center">
                  <div className="flex items-center justify-center gap-2">
                    {isLowStock && (
                      <div className="flex items-center gap-1 px-2 py-1 rounded-full bg-amber-100 text-amber-700 text-xs font-medium">
                        <AlertTriangle className="w-3 h-3" />
                        Low
                      </div>
                    )}
                    {hasExpiringSoon && (
                      <div className="flex items-center gap-1 px-2 py-1 rounded-full bg-red-100 text-red-700 text-xs font-medium">
                        <AlertTriangle className="w-3 h-3" />
                        Expiring
                      </div>
                    )}
                    {!isLowStock && !hasExpiringSoon && (
                      <div className="px-2 py-1 rounded-full bg-green-100 text-green-700 text-xs font-medium">OK</div>
                    )}
                  </div>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
