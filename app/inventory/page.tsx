"use client"

import { useAuth } from "@/components/auth-provider"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { Sidebar } from "@/components/sidebar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Plus, Search, AlertTriangle } from "lucide-react"
import { AddMedicineForm } from "@/components/inventory/add-medicine-form"
import { AddBatchForm } from "@/components/inventory/add-batch-form"
import { MedicineTable } from "@/components/inventory/medicine-table"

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

export default function InventoryPage() {
  const { user, loading, isAuthenticated } = useAuth()
  const router = useRouter()
  const [medicines, setMedicines] = useState<Medicine[]>([])
  const [batches, setBatches] = useState<Batch[]>([])
  const [search, setSearch] = useState("")
  const [filteredMedicines, setFilteredMedicines] = useState<Medicine[]>([])
  const [loadingData, setLoadingData] = useState(true)
  const [addMedicineOpen, setAddMedicineOpen] = useState(false)
  const [addBatchOpen, setAddBatchOpen] = useState(false)

  useEffect(() => {
    if (!loading && (!isAuthenticated || user?.role !== "ADMIN")) {
      router.push("/auth/login")
    }
  }, [loading, isAuthenticated, user?.role, router])

  // Fetch medicines and batches
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [medicinesRes, batchesRes] = await Promise.all([fetch("/api/medicines"), fetch("/api/batches")])

        if (medicinesRes.ok) {
          setMedicines(await medicinesRes.json())
        }
        if (batchesRes.ok) {
          setBatches(await batchesRes.json())
        }
      } catch (error) {
        console.error("Error fetching data:", error)
      } finally {
        setLoadingData(false)
      }
    }

    fetchData()
  }, [])

  // Filter medicines based on search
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

  // Get batches for a medicine
  const getBatchesForMedicine = (medicineId: number) => {
    return batches.filter((b) => b.medicine_id === medicineId)
  }

  // Calculate total stock for a medicine
  const getTotalStock = (medicineId: number) => {
    return getBatchesForMedicine(medicineId).reduce((sum, b) => sum + b.quantity_in_stock, 0)
  }

  // Get expiring soon count (within 30 days)
  const getExpiringCount = () => {
    const thirtyDaysFromNow = new Date()
    thirtyDaysFromNow.setDate(thirtyDaysFromNow.getDate() + 30)

    return batches.filter((b) => {
      const expiryDate = new Date(b.expiry_date)
      return expiryDate <= thirtyDaysFromNow
    }).length
  }

  // Get low stock count
  const getLowStockCount = () => {
    return medicines.filter((m) => getTotalStock(m.id) <= m.reorder_level).length
  }

  if (loading || loadingData) {
    return <div className="flex items-center justify-center h-screen">Loading...</div>
  }

  return (
    <>
      <Sidebar />
      <div className="ml-64 h-screen overflow-hidden bg-[#f9fafb]">
        <div className="h-screen overflow-y-auto">
          <div className="p-6 md:p-8 max-w-7xl mx-auto">
            <div className="mb-8">
              <h1 className="text-3xl font-bold mb-2">Inventory Management</h1>
              <p className="text-muted-foreground">Track stock levels, batches, and expiry dates</p>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Total Medicines</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{medicines.length}</div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Low Stock Items</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-amber-600">{getLowStockCount()}</div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Expiring Soon</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-2">
                    <div className="text-2xl font-bold text-destructive">{getExpiringCount()}</div>
                    <AlertTriangle className="w-5 h-5 text-destructive" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Total Batches</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{batches.length}</div>
                </CardContent>
              </Card>
            </div>

            {/* Tabs */}
            <Tabs defaultValue="medicines" className="space-y-4">
              <TabsList>
                <TabsTrigger value="medicines">Medicines</TabsTrigger>
                <TabsTrigger value="batches">Stock In / Batches</TabsTrigger>
              </TabsList>

              {/* Medicines Tab */}
              <TabsContent value="medicines" className="space-y-4">
                <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
                  <div className="flex-1 relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      placeholder="Search by name or SKU..."
                      className="pl-10"
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                    />
                  </div>

                  <Dialog open={addMedicineOpen} onOpenChange={setAddMedicineOpen}>
                    <DialogTrigger asChild>
                      <Button className="gap-2">
                        <Plus className="w-4 h-4" />
                        Add Medicine
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Add New Medicine</DialogTitle>
                        <DialogDescription>Add a new medicine to your pharmacy inventory</DialogDescription>
                      </DialogHeader>
                      <AddMedicineForm
                        onSuccess={() => {
                          setAddMedicineOpen(false)
                          // Refresh medicines list
                          fetch("/api/medicines").then((res) => res.json().then(setMedicines))
                        }}
                      />
                    </DialogContent>
                  </Dialog>
                </div>

                <div className="border rounded-lg bg-white overflow-hidden">
                  <div className="overflow-x-auto max-h-[600px] overflow-y-auto">
                    <MedicineTable medicines={filteredMedicines} batches={batches} getTotalStock={getTotalStock} />
                  </div>
                </div>
              </TabsContent>

              {/* Stock In / Batches Tab */}
              <TabsContent value="batches" className="space-y-4">
                <div className="flex justify-end">
                  <Dialog open={addBatchOpen} onOpenChange={setAddBatchOpen}>
                    <DialogTrigger asChild>
                      <Button className="gap-2">
                        <Plus className="w-4 h-4" />
                        Add Stock (New Batch)
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Add Stock (New Batch)</DialogTitle>
                        <DialogDescription>Record a new batch of medicine received from supplier</DialogDescription>
                      </DialogHeader>
                      <AddBatchForm
                        medicines={medicines}
                        onSuccess={() => {
                          setAddBatchOpen(false)
                          // Refresh batches list
                          fetch("/api/batches").then((res) => res.json().then(setBatches))
                        }}
                      />
                    </DialogContent>
                  </Dialog>
                </div>

                <div className="space-y-4 max-h-[600px] overflow-y-auto">
                  {batches.length === 0 ? (
                    <Card>
                      <CardContent className="pt-6">
                        <p className="text-center text-muted-foreground">
                          No batches yet. Add the first batch to get started.
                        </p>
                      </CardContent>
                    </Card>
                  ) : (
                    batches.map((batch) => {
                      const medicine = medicines.find((m) => m.id === batch.medicine_id)
                      const expiryDate = new Date(batch.expiry_date)
                      const isExpiringSoon = expiryDate <= new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)

                      return (
                        <Card key={batch.id} className={isExpiringSoon ? "border-amber-200 bg-amber-50" : ""}>
                          <CardContent className="pt-6">
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                              <div>
                                <p className="text-xs font-medium text-muted-foreground uppercase">Medicine</p>
                                <p className="font-semibold">{medicine?.name}</p>
                              </div>
                              <div>
                                <p className="text-xs font-medium text-muted-foreground uppercase">Batch #</p>
                                <p className="font-semibold">{batch.batch_number}</p>
                              </div>
                              <div>
                                <p className="text-xs font-medium text-muted-foreground uppercase">Quantity</p>
                                <p className="font-semibold">{batch.quantity_in_stock}</p>
                              </div>
                              <div>
                                <p className="text-xs font-medium text-muted-foreground uppercase">Expiry</p>
                                <p className={`font-semibold ${isExpiringSoon ? "text-amber-600" : ""}`}>
                                  {expiryDate.toLocaleDateString()}
                                </p>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      )
                    })
                  )}
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </>
  )
}
