"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { AlertTriangle } from "lucide-react"

interface ExpiryAlert {
  id: string
  medicine_name: string
  batch_number: string
  expiry_date: string
  days_until_expiry: number
  quantity_in_stock: number
}

export function ExpiryAlerts() {
  const [alerts, setAlerts] = useState<ExpiryAlert[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchAlerts = async () => {
      try {
        const res = await fetch("/api/medicines/expiry-alerts")
        if (res.ok) {
          const data = await res.json()
          setAlerts(data)
        }
      } catch (error) {
        console.error("Error fetching expiry alerts:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchAlerts()
  }, [])

  const criticalAlerts = alerts.filter((a) => a.days_until_expiry <= 7)
  const warningAlerts = alerts.filter((a) => a.days_until_expiry > 7 && a.days_until_expiry <= 30)

  if (loading) {
    return <div className="text-sm text-muted-foreground">Loading alerts...</div>
  }

  if (alerts.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-green-600" />
            Expiry Status
          </CardTitle>
          <CardDescription>No medicines expiring soon</CardDescription>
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
              Critical: Expiring Soon (≤7 days)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {criticalAlerts.map((alert) => (
                <div key={alert.id} className="flex items-center justify-between p-3 bg-background rounded border">
                  <div>
                    <p className="font-semibold">{alert.medicine_name}</p>
                    <p className="text-xs text-muted-foreground">
                      Batch: {alert.batch_number} • Stock: {alert.quantity_in_stock}
                    </p>
                  </div>
                  <Badge variant="destructive">{alert.days_until_expiry} days</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {warningAlerts.length > 0 && (
        <Card className="border-amber-200 bg-amber-50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-amber-600" />
              Warning: Expiring Soon (8-30 days)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {warningAlerts.map((alert) => (
                <div key={alert.id} className="flex items-center justify-between p-3 bg-background rounded border">
                  <div>
                    <p className="font-semibold">{alert.medicine_name}</p>
                    <p className="text-xs text-muted-foreground">
                      Batch: {alert.batch_number} • Stock: {alert.quantity_in_stock}
                    </p>
                  </div>
                  <Badge variant="secondary">{alert.days_until_expiry} days</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
