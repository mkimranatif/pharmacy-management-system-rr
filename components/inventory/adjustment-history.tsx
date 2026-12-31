"use client"

import { useEffect, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

interface Adjustment {
  id: string
  medicine_name: string
  adjustment_type: string
  quantity_changed: number
  reason: string
  created_at: string
  user_name: string
}

export function AdjustmentHistory() {
  const [adjustments, setAdjustments] = useState<Adjustment[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const res = await fetch("/api/stock-adjustments")
        if (res.ok) {
          setAdjustments(await res.json())
        }
      } catch (error) {
        console.error("Error fetching history:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchHistory()
  }, [])

  const getAdjustmentColor = (type: string) => {
    switch (type) {
      case "DAMAGED":
        return "destructive"
      case "THEFT":
        return "destructive"
      case "EXPIRED":
        return "secondary"
      case "COUNT_VARIANCE":
        return "outline"
      default:
        return "secondary"
    }
  }

  if (loading) {
    return <div className="text-sm text-muted-foreground">Loading adjustment history...</div>
  }

  if (adjustments.length === 0) {
    return (
      <Card>
        <CardContent className="pt-6">
          <p className="text-center text-muted-foreground">No adjustments recorded yet</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-3">
      {adjustments.map((adj) => (
        <Card key={adj.id}>
          <CardContent className="pt-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <p className="text-xs font-medium text-muted-foreground uppercase">Medicine</p>
                <p className="font-semibold">{adj.medicine_name}</p>
              </div>
              <div>
                <p className="text-xs font-medium text-muted-foreground uppercase">Type</p>
                <Badge variant={getAdjustmentColor(adj.adjustment_type) as any}>{adj.adjustment_type}</Badge>
              </div>
              <div>
                <p className="text-xs font-medium text-muted-foreground uppercase">Quantity Changed</p>
                <p className="font-semibold text-red-600">{adj.quantity_changed}</p>
              </div>
              <div>
                <p className="text-xs font-medium text-muted-foreground uppercase">Date</p>
                <p className="text-sm">{new Date(adj.created_at).toLocaleDateString()}</p>
              </div>
            </div>
            <div className="mt-3 pt-3 border-t">
              <p className="text-sm">{adj.reason}</p>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
