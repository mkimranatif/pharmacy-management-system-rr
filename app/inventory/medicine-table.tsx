"use client"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { EditMedicineDialog } from "@/components/inventory/edit-medicine-dialog"
import { DeleteMedicineDialog } from "@/components/inventory/delete-medicine-dialog"

interface Medicine {
  id: number
  sku: string
  name: string
  category: string
  cost_price: number
  selling_price: number
  reorder_level: number
}

interface Props {
  medicines: Medicine[]
  onUpdate: (updated: Medicine) => void
  onDelete: (id: number) => void
}

export function MedicineTableComponent({ medicines, onUpdate, onDelete }: Props) {
  const profit = (selling: number, cost: number) => {
    const p = selling - cost
    return ((p / cost) * 100).toFixed(1)
  }

  if (medicines.length === 0) {
    return (
      <Card>
        <CardContent className="pt-6">
          <p className="text-center text-muted-foreground">No medicines found</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead className="border-b">
          <tr>
            <th className="text-left py-3 px-4 font-semibold text-muted-foreground">Name</th>
            <th className="text-left py-3 px-4 font-semibold text-muted-foreground">Category</th>
            <th className="text-right py-3 px-4 font-semibold text-muted-foreground">Cost</th>
            <th className="text-right py-3 px-4 font-semibold text-muted-foreground">Price</th>
            <th className="text-right py-3 px-4 font-semibold text-muted-foreground">Margin</th>
            <th className="text-center py-3 px-4 font-semibold text-muted-foreground">Actions</th>
          </tr>
        </thead>
        <tbody>
          {medicines.map((med) => (
            <tr key={med.id} className="border-b hover:bg-muted/50">
              <td className="py-3 px-4">
                <p className="font-semibold">{med.name}</p>
                <p className="text-xs text-muted-foreground">{med.sku}</p>
              </td>
              <td className="py-3 px-4">{med.category}</td>
              <td className="py-3 px-4 text-right">${med.cost_price.toFixed(2)}</td>
              <td className="py-3 px-4 text-right font-semibold">${med.selling_price.toFixed(2)}</td>
              <td className="py-3 px-4 text-right">
                <Badge variant="secondary">{profit(med.selling_price, med.cost_price)}%</Badge>
              </td>
              <td className="py-3 px-4 text-center flex gap-1 justify-center">
                <EditMedicineDialog medicine={med} onUpdate={onUpdate} />
                <DeleteMedicineDialog medicineId={med.id} medicineName={med.name} onDelete={() => onDelete(med.id)} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
