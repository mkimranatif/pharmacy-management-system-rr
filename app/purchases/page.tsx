"use client"

import { useAuth } from "@/components/auth-provider"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { Sidebar } from "@/components/sidebar"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ShoppingBag, Plus, Eye, Trash2 } from "lucide-react"

interface Purchase {
  id: string
  purchase_number: string
  vendor: string
  date: string
  amount: number
  status: "pending" | "completed" | "cancelled"
  items_count: number
}

interface PurchaseDetails {
  purchase: Purchase | null
}

export default function PurchasesPage() {
  const { user, loading, isAuthenticated } = useAuth()
  const router = useRouter()
  const [purchases, setPurchases] = useState<Purchase[]>([])
  const [loadingData, setLoadingData] = useState(true)
  const [selectedPurchase, setSelectedPurchase] = useState<Purchase | null>(null)
  const [showDetailsModal, setShowDetailsModal] = useState(false)

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      router.push("/auth/login")
    }
  }, [loading, isAuthenticated, router])

  useEffect(() => {
    setLoadingData(false)
    setPurchases([
      {
        id: "1",
        purchase_number: "PO-001",
        vendor: "MediSupply Co.",
        date: "2025-12-25",
        amount: 15000,
        status: "completed",
        items_count: 24,
      },
      {
        id: "2",
        purchase_number: "PO-002",
        vendor: "PharmaDirect",
        date: "2025-12-24",
        amount: 8500,
        status: "completed",
        items_count: 18,
      },
      {
        id: "3",
        purchase_number: "PO-003",
        vendor: "MediSupply Co.",
        date: "2025-12-25",
        amount: 12000,
        status: "pending",
        items_count: 32,
      },
    ])
  }, [isAuthenticated])

  const handleViewPurchase = (purchase: Purchase) => {
    setSelectedPurchase(purchase)
    setShowDetailsModal(true)
  }

  const handleDeletePurchase = (purchaseId: string) => {
    if (confirm("Are you sure you want to delete this purchase?")) {
      setPurchases(purchases.filter((p) => p.id !== purchaseId))
    }
  }

  if (loading || loadingData) {
    return <div className="flex items-center justify-center h-screen">Loading...</div>
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-800"
      case "pending":
        return "bg-yellow-100 text-yellow-800"
      case "cancelled":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="flex h-screen bg-slate-50">
      <div className="w-64 fixed left-0 top-0 h-screen overflow-y-auto">
        <Sidebar />
      </div>

      <div className="flex-1 ml-64 flex flex-col overflow-hidden">
        <div className="flex-1 overflow-auto p-8 bg-slate-50">
          <div className="max-w-6xl">
            <div className="mb-8 flex justify-between items-center">
              <div>
                <h1 className="text-3xl font-bold text-slate-900 mb-2">Purchases</h1>
                <p className="text-slate-600">Track purchase orders and supplier orders</p>
              </div>
              <Button className="gap-2 bg-[#22c55e] hover:bg-[#16a34a] text-white">
                <Plus className="w-4 h-4" />
                New Purchase Order
              </Button>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {purchases.length === 0 ? (
                <Card>
                  <CardContent className="pt-6 text-center text-slate-600">
                    <ShoppingBag className="w-12 h-12 mx-auto mb-4 opacity-20" />
                    <p>No purchase orders found</p>
                  </CardContent>
                </Card>
              ) : (
                purchases.map((purchase) => (
                  <Card key={purchase.id} className="hover:shadow-lg transition-shadow">
                    <CardContent className="pt-6">
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="font-bold text-slate-900">{purchase.purchase_number}</h3>
                            <span
                              className={`text-xs px-2 py-1 rounded-full font-semibold ${getStatusColor(purchase.status)}`}
                            >
                              {purchase.status.charAt(0).toUpperCase() + purchase.status.slice(1)}
                            </span>
                          </div>
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-slate-600">
                            <div>
                              <p className="text-xs font-medium">Vendor</p>
                              <p className="font-semibold text-slate-900">{purchase.vendor}</p>
                            </div>
                            <div>
                              <p className="text-xs font-medium">Date</p>
                              <p className="font-semibold text-slate-900">{purchase.date}</p>
                            </div>
                            <div>
                              <p className="text-xs font-medium">Amount</p>
                              <p className="font-semibold text-slate-900">${purchase.amount.toFixed(2)}</p>
                            </div>
                            <div>
                              <p className="text-xs font-medium">Items</p>
                              <p className="font-semibold text-slate-900">{purchase.items_count}</p>
                            </div>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button
                            onClick={() => handleViewPurchase(purchase)}
                            variant="outline"
                            size="sm"
                            className="gap-2 bg-[#22c55e] hover:bg-[#16a34a] text-white border-0"
                          >
                            <Eye className="w-4 h-4" />
                            View
                          </Button>
                          <Button
                            onClick={() => handleDeletePurchase(purchase.id)}
                            variant="outline"
                            size="sm"
                            className="text-red-600 hover:text-red-700 hover:bg-red-50 bg-transparent"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))
              )}
            </div>
          </div>
        </div>
      </div>

      {showDetailsModal && selectedPurchase && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <Card className="w-full max-w-md">
            <CardContent className="pt-6">
              <h2 className="text-xl font-bold mb-4">{selectedPurchase.purchase_number} Details</h2>
              <div className="space-y-3 text-sm mb-6">
                <div className="flex justify-between">
                  <span className="text-slate-600">Vendor:</span>
                  <span className="font-semibold">{selectedPurchase.vendor}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Date:</span>
                  <span className="font-semibold">{selectedPurchase.date}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Amount:</span>
                  <span className="font-semibold text-[#22c55e]">${selectedPurchase.amount.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Items:</span>
                  <span className="font-semibold">{selectedPurchase.items_count}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Status:</span>
                  <span
                    className={`px-2 py-1 rounded text-xs font-semibold ${getStatusColor(selectedPurchase.status)}`}
                  >
                    {selectedPurchase.status}
                  </span>
                </div>
              </div>
              <Button
                onClick={() => setShowDetailsModal(false)}
                className="w-full bg-[#22c55e] hover:bg-[#16a34a] text-white"
              >
                Close
              </Button>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
