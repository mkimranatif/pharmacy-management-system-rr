"use client"

import { useAuth } from "@/components/auth-provider"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { Sidebar } from "@/components/sidebar"
import { Card, CardContent } from "@/components/ui/card"
import { Package, AlertTriangle, TrendingDown } from "lucide-react"

interface Medicine {
  id: string
  name: string
  sku: string
  quantity_in_stock: number
  reorder_level: number
  selling_price: number
}

export default function MedicineStockPage() {
  const { user, loading, isAuthenticated } = useAuth()
  const router = useRouter()
  const [medicines, setMedicines] = useState<Medicine[]>([])
  const [loadingData, setLoadingData] = useState(true)

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      router.push("/auth/login")
    }
  }, [loading, isAuthenticated, router])

  useEffect(() => {
    const fetchMedicines = async () => {
      try {
        const res = await fetch("/api/medicines")
        if (res.ok) {
          const data = await res.json()
          setMedicines(data)
        }
      } catch (error) {
        console.error("[v0] Error fetching medicines:", error)
      } finally {
        setLoadingData(false)
      }
    }

    if (isAuthenticated) {
      fetchMedicines()
    }
  }, [isAuthenticated])

  if (loading || loadingData) {
    return <div className="flex items-center justify-center h-screen">Loading...</div>
  }

  const lowStockMedicines = medicines.filter((m) => m.quantity_in_stock <= m.reorder_level)
  const normalStockMedicines = medicines.filter((m) => m.quantity_in_stock > m.reorder_level)

  return (
    <div className="flex h-screen w-full">
      <Sidebar />
      <div className="ml-64 flex-1 flex flex-col overflow-hidden">
        <div className="flex-1 overflow-y-auto p-8 bg-slate-50">
          <div className="max-w-6xl mx-auto">
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-slate-900 mb-2">Medicine Stock</h1>
              <p className="text-slate-600">Monitor current inventory levels and reorder points</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-slate-600 mb-1">Total Medicines</p>
                      <p className="text-3xl font-bold text-slate-900">{medicines.length}</p>
                    </div>
                    <Package className="w-8 h-8 text-blue-600" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-slate-600 mb-1">Low Stock</p>
                      <p className="text-3xl font-bold text-orange-600">{lowStockMedicines.length}</p>
                    </div>
                    <TrendingDown className="w-8 h-8 text-orange-600" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-slate-600 mb-1">Normal Stock</p>
                      <p className="text-3xl font-bold text-green-600">{normalStockMedicines.length}</p>
                    </div>
                    <Package className="w-8 h-8 text-green-600" />
                  </div>
                </CardContent>
              </Card>
            </div>

            {lowStockMedicines.length > 0 && (
              <div className="mb-8">
                <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-orange-600" />
                  Low Stock Alert
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {lowStockMedicines.map((medicine) => (
                    <Card key={medicine.id} className="border-orange-200 bg-orange-50">
                      <CardContent className="pt-6">
                        <p className="font-bold text-slate-900 mb-2">{medicine.name}</p>
                        <div className="space-y-1 text-sm">
                          <p className="text-slate-600">SKU: {medicine.sku}</p>
                          <p className="text-orange-600 font-semibold">Stock: {medicine.quantity_in_stock} units</p>
                          <p className="text-slate-600">Reorder at: {medicine.reorder_level} units</p>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )}

            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-4">All Medicines</h2>
              <Card>
                <CardContent className="pt-6">
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead className="border-b">
                        <tr>
                          <th className="text-left py-3 px-4 text-slate-600">Medicine Name</th>
                          <th className="text-left py-3 px-4 text-slate-600">SKU</th>
                          <th className="text-left py-3 px-4 text-slate-600">Stock Level</th>
                          <th className="text-left py-3 px-4 text-slate-600">Reorder Level</th>
                          <th className="text-left py-3 px-4 text-slate-600">Price</th>
                        </tr>
                      </thead>
                      <tbody>
                        {medicines.map((medicine) => (
                          <tr key={medicine.id} className="border-b hover:bg-slate-50">
                            <td className="py-3 px-4 font-medium text-slate-900">{medicine.name}</td>
                            <td className="py-3 px-4 text-slate-600">{medicine.sku}</td>
                            <td className="py-3 px-4">
                              <span
                                className={
                                  medicine.quantity_in_stock <= medicine.reorder_level
                                    ? "text-orange-600 font-semibold"
                                    : "text-green-600 font-semibold"
                                }
                              >
                                {medicine.quantity_in_stock}
                              </span>
                            </td>
                            <td className="py-3 px-4 text-slate-600">{medicine.reorder_level}</td>
                            <td className="py-3 px-4 font-semibold text-slate-900">
                              ${medicine.selling_price.toFixed(2)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
