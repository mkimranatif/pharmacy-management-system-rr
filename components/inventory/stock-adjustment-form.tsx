"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { AlertCircle } from "lucide-react"

interface Medicine {
  id: number
  name: string
  sku: string
}

interface Props {
  medicines: Medicine[]
}

export function StockAdjustmentForm({ medicines }: Props) {
  const [medicineId, setMedicineId] = useState("")
  const [adjustmentType, setAdjustmentType] = useState("DAMAGED")
  const [quantity, setQuantity] = useState("")
  const [reason, setReason] = useState("")
  const [notes, setNotes] = useState("")
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!medicineId || !quantity || !reason) {
      setMessage({ type: "error", text: "Please fill in all required fields" })
      return
    }

    setLoading(true)
    try {
      const res = await fetch("/api/stock-adjustments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          medicine_id: medicineId,
          adjustment_type: adjustmentType,
          quantity_changed: -Math.abs(Number.parseInt(quantity)),
          reason,
          notes,
        }),
      })

      if (res.ok) {
        setMessage({ type: "success", text: "Adjustment recorded successfully" })
        setMedicineId("")
        setQuantity("")
        setReason("")
        setNotes("")
      } else {
        setMessage({ type: "error", text: "Failed to record adjustment" })
      }
    } catch (error) {
      console.error("Error:", error)
      setMessage({ type: "error", text: "An error occurred" })
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {message && (
        <div
          className={`flex items-center gap-2 p-4 rounded-lg ${
            message.type === "success"
              ? "bg-green-100 border border-green-300 text-green-700"
              : "bg-destructive/10 border border-destructive/20 text-destructive"
          }`}
        >
          <AlertCircle className="w-4 h-4" />
          <p className="text-sm font-medium">{message.text}</p>
        </div>
      )}

      <div className="space-y-2">
        <label className="text-sm font-medium">Medicine *</label>
        <Select value={medicineId} onValueChange={setMedicineId}>
          <SelectTrigger>
            <SelectValue placeholder="Select medicine" />
          </SelectTrigger>
          <SelectContent>
            {medicines.map((med) => (
              <SelectItem key={med.id} value={med.id.toString()}>
                {med.name} ({med.sku})
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="text-sm font-medium">Adjustment Type *</label>
          <Select value={adjustmentType} onValueChange={setAdjustmentType}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="DAMAGED">Damaged</SelectItem>
              <SelectItem value="THEFT">Theft</SelectItem>
              <SelectItem value="COUNT_VARIANCE">Count Variance</SelectItem>
              <SelectItem value="EXPIRED">Expired</SelectItem>
              <SelectItem value="RETURN">Return</SelectItem>
              <SelectItem value="MANUAL">Manual Adjustment</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">Quantity *</label>
          <Input
            type="number"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            placeholder="0"
            min="1"
            required
          />
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium">Reason *</label>
        <Input
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          placeholder="Why is this adjustment being made?"
          required
        />
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium">Additional Notes</label>
        <Textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Any additional details..."
          rows={3}
        />
      </div>

      <Button type="submit" disabled={loading} className="w-full">
        {loading ? "Recording..." : "Record Adjustment"}
      </Button>
    </form>
  )
}
