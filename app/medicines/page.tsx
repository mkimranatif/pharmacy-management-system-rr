"use client"

import { useAuth } from "@/components/auth-provider"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { Sidebar } from "@/components/sidebar"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Search } from "lucide-react"

interface Batch {
  id: number
  batch_number: string
  quantity_in_stock: number
  expiry_date: string
}

interface Medicine {
  id: number
  sku: string
  name: string
  category: string
  selling_price: number
  batches: Batch[]
  total_stock: number
}

export default function MedicinesPage() {
  const { user, loading, isAuthenticated } = useAuth()
  const router = useRouter()
  const [medicines, setMedicines] = useState<Medicine[]>([])
  const [search, setSearch] = useState("")
  const [filteredMedicines, setFilteredMedicines] = useState<Medicine[]>([])
  const [loadingData, setLoadingData] = useState(true)

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      router.push("/auth/login")
    }
  }, [loading, isAuthenticated, router])

  useEffect(() => {
    const fetchMedicines = async () => {
      try {
        const [medicinesRes, batchesRes] = await Promise.all([fetch("/api/medicines"), fetch("/api/batches")])

        if (medicinesRes.ok && batchesRes.ok) {
          const medsData = await medicinesRes.json()
          const batchesData = await batchesRes.json()

          const medicinesWithBatches = medsData.map((med: any) => ({
            ...med,
            batches: batchesData.filter((b: any) => b.medicine_id === med.id),
            total_stock: batchesData
              .filter((b: any) => b.medicine_id === med.id)
              .reduce((sum: number, b: any) => sum + b.quantity_in_stock, 0),
          }))

          setMedicines(medicinesWithBatches)
        }
      } catch (error) {
        console.error("Error fetching medicines:", error)
      } finally {
        setLoadingData(false)
      }
    }

    fetchMedicines()
  }, [])

  useEffect(() => {
    if (search) {
      setFilteredMedicines(
        medicines.filter(
          (m) =>
            m.name.toLowerCase().includes(search.toLowerCase()) || m.sku.toLowerCase().includes(search.toLowerCase()),
        ),
      )
    } else {
      setFilteredMedicines(medicines)
    }
  }, [search, medicines])

  if (loading || loadingData) {
    return <div className="flex items-center justify-center h-screen">Loading...</div>
  }

  return (
    <div className="flex h-screen">
      <Sidebar />
      <div className="ml-64 flex-1 flex flex-col overflow-hidden">
        <div className="flex-1 overflow-auto p-8">
          <div className="max-w-4xl">
            <h1 className="text-3xl font-bold mb-2">Medicine Search</h1>
            <p className="text-muted-foreground mb-8">Quick lookup of available medicines and stock</p>

            <div className="mb-6 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search by name or SKU..."
                className="pl-10"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <div className="space-y-4">
              {filteredMedicines.length === 0 ? (
                <Card>
                  <CardContent className="pt-6">
                    <p className="text-center text-muted-foreground">
                      {medicines.length === 0 ? "No medicines available" : "No results found"}
                    </p>
                  </CardContent>
                </Card>
              ) : (
                filteredMedicines.map((medicine) => (
                  <Card key={medicine.id}>
                    <CardHeader>
                      <div className="flex justify-between items-start">
                        <div>
                          <CardTitle>{medicine.name}</CardTitle>
                          <p className="text-sm text-muted-foreground mt-1">{medicine.sku}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-2xl font-bold text-primary">${medicine.selling_price.toFixed(2)}</p>
                          <p className="text-sm text-muted-foreground">Stock: {medicine.total_stock}</p>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        {medicine.batches.length === 0 ? (
                          <p className="text-sm text-destructive">No stock available</p>
                        ) : (
                          <>
                            <p className="text-sm font-medium text-muted-foreground">Available Batches:</p>
                            {medicine.batches.map((batch) => {
                              const expiryDate = new Date(batch.expiry_date)
                              const isExpiring = expiryDate <= new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)

                              return (
                                <div
                                  key={batch.id}
                                  className={`p-2 rounded border text-sm ${
                                    isExpiring ? "border-amber-200 bg-amber-50" : "border-border"
                                  }`}
                                >
                                  <div className="flex justify-between">
                                    <span className="font-medium">{batch.batch_number}</span>
                                    <span className="font-semibold">{batch.quantity_in_stock} units</span>
                                  </div>
                                  <div className="text-xs text-muted-foreground flex justify-between mt-1">
                                    <span>Expires:</span>
                                    <span className={isExpiring ? "text-amber-700 font-medium" : ""}>
                                      {expiryDate.toLocaleDateString()}
                                    </span>
                                  </div>
                                </div>
                              )
                            })}
                          </>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
