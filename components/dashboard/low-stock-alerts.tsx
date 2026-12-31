"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { AlertTriangle } from "lucide-react"

interface LowStockAlert {
  id: number
  name: string
  sku: string
  current_stock: number
  reorder_level: number
  stock_status: "critical" | "low" | "adequate"
}

export function LowStockAlerts() {
  const [alerts, setAlerts] = useState<LowStockAlert[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchAlerts = async () => {
      try {
        // Mock data - replace with real API call
        const mockAlerts: LowStockAlert[] = [
          {
            id: 1,
            name: "Ibuprofen 400mg",
            sku: "IBUPROFEN-400",
            current_stock: 5,
            reorder_level: 30,
            stock_status: "critical",
          },
          {
            id: 2,
            name: "Aspirin 500mg",
            sku: "ASPIRIN-500",
            current_stock: 15,
            reorder_level: 50,
            stock_status: "low",
          },
        ]
        setAlerts(mockAlerts)
      } catch (error) {
        console.error("Error fetching low stock alerts:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchAlerts()
  }, [])

  const criticalAlerts = alerts.filter((a) => a.stock_status === "critical")
  const lowAlerts = alerts.filter((a) => a.stock_status === "low")

  if (loading) {
    return <div className="text-sm text-muted-foreground">Loading stock status...</div>
  }

  if (alerts.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-green-600" />
            Stock Status
          </CardTitle>
          <CardDescription>All items are adequately stocked</CardDescription>
        </CardHeader>
      </Card>
    )
  }

  return (
    <div className="space-y-4">
      {criticalAlerts.length > 0 && (
        <Card className="border-destructive/50 bg-destructive/5">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-destructive" />
              Critical: Out of Stock Soon
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {criticalAlerts.map((alert) => (
                <div key={alert.id} className="flex items-center justify-between p-3 bg-background rounded border">
                  <div>
                    <p className="font-semibold">{alert.name}</p>
                    <p className="text-xs text-muted-foreground">
                      SKU: {alert.sku} • Reorder: {alert.reorder_level}
                    </p>
                  </div>
                  <Badge variant="destructive">{alert.current_stock} units</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {lowAlerts.length > 0 && (
        <Card className="border-amber-200 bg-amber-50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-amber-600" />
              Low Stock Items
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {lowAlerts.map((alert) => (
                <div key={alert.id} className="flex items-center justify-between p-3 bg-background rounded border">
                  <div>
                    <p className="font-semibold">{alert.name}</p>
                    <p className="text-xs text-muted-foreground">
                      SKU: {alert.sku} • Reorder: {alert.reorder_level}
                    </p>
                  </div>
                  <Badge variant="secondary">{alert.current_stock} units</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
