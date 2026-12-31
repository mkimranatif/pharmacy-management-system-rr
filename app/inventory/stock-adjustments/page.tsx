"use client"

import { useAuth } from "@/components/auth-provider"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { Sidebar } from "@/components/sidebar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { StockAdjustmentForm } from "@/components/inventory/stock-adjustment-form"
import { AdjustmentHistory } from "@/components/inventory/adjustment-history"

export default function StockAdjustmentsPage() {
  const { user, loading, isAuthenticated } = useAuth()
  const router = useRouter()
  const [medicines, setMedicines] = useState([])
  const [loadingData, setLoadingData] = useState(true)

  useEffect(() => {
    if (!loading && (!isAuthenticated || user?.role !== "ADMIN")) {
      router.push("/auth/login")
    }
  }, [loading, isAuthenticated, user?.role, router])

  useEffect(() => {
    const fetchMedicines = async () => {
      try {
        const res = await fetch("/api/medicines")
        if (res.ok) {
          setMedicines(await res.json())
        }
      } catch (error) {
        console.error("Error fetching medicines:", error)
      } finally {
        setLoadingData(false)
      }
    }

    fetchMedicines()
  }, [])

  if (loading || loadingData) {
    return <div className="flex items-center justify-center h-screen">Loading...</div>
  }

  return (
    <div className="flex h-screen w-full">
      <Sidebar />
      <div className="ml-64 flex-1 flex flex-col overflow-hidden bg-[#f9fafb]">
        <div className="flex-1 overflow-y-auto p-8">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold mb-2">Stock Adjustments</h1>
            <p className="text-muted-foreground mb-8">Track inventory adjustments and maintain accurate stock levels</p>

            <Tabs defaultValue="adjust" className="space-y-4">
              <TabsList>
                <TabsTrigger value="adjust">Make Adjustment</TabsTrigger>
                <TabsTrigger value="history">Adjustment History</TabsTrigger>
              </TabsList>

              <TabsContent value="adjust">
                <Card>
                  <CardHeader>
                    <CardTitle>Record Stock Adjustment</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <StockAdjustmentForm medicines={medicines} />
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="history">
                <AdjustmentHistory />
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  )
}
