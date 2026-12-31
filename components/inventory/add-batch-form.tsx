"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { AlertCircle } from "lucide-react"

interface Medicine {
  id: number
  name: string
  sku: string
}

interface Props {
  medicines: Medicine[]
  onSuccess: () => void
}

export function AddBatchForm({ medicines, onSuccess }: Props) {
  const [formData, setFormData] = useState({
    medicine_id: "",
    batch_number: "",
    quantity_in_stock: "",
    expiry_date: "",
    date_received: new Date().toISOString().split("T")[0],
    supplier_name: "",
  })
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSelectChange = (value: string) => {
    setFormData((prev) => ({ ...prev, medicine_id: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setLoading(true)

    try {
      if (!formData.medicine_id || !formData.batch_number || !formData.quantity_in_stock || !formData.expiry_date) {
        throw new Error("All required fields must be filled")
      }

      const res = await fetch("/api/batches", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          medicine_id: Number.parseInt(formData.medicine_id),
          quantity_in_stock: Number.parseInt(formData.quantity_in_stock),
        }),
      })

      if (!res.ok) {
        const error = await res.json()
        throw new Error(error.error || "Failed to add batch")
      }

      onSuccess()
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred")
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <div className="flex items-center gap-2 p-3 bg-destructive/10 border border-destructive/20 rounded-lg">
          <AlertCircle className="w-4 h-4 text-destructive" />
          <p className="text-sm text-destructive">{error}</p>
        </div>
      )}

      <div className="space-y-2">
        <Label htmlFor="medicine_id">Medicine *</Label>
        <Select value={formData.medicine_id} onValueChange={handleSelectChange} disabled={loading}>
          <SelectTrigger>
            <SelectValue placeholder="Select a medicine" />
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

      <div className="space-y-2">
        <Label htmlFor="batch_number">Batch Number *</Label>
        <Input
          id="batch_number"
          name="batch_number"
          placeholder="e.g., BATCH-2025-001"
          value={formData.batch_number}
          onChange={handleChange}
          disabled={loading}
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="quantity_in_stock">Quantity *</Label>
          <Input
            id="quantity_in_stock"
            name="quantity_in_stock"
            type="number"
            placeholder="0"
            value={formData.quantity_in_stock}
            onChange={handleChange}
            disabled={loading}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="expiry_date">Expiry Date *</Label>
          <Input
            id="expiry_date"
            name="expiry_date"
            type="date"
            value={formData.expiry_date}
            onChange={handleChange}
            disabled={loading}
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="date_received">Date Received</Label>
          <Input
            id="date_received"
            name="date_received"
            type="date"
            value={formData.date_received}
            onChange={handleChange}
            disabled={loading}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="supplier_name">Supplier Name</Label>
          <Input
            id="supplier_name"
            name="supplier_name"
            placeholder="e.g., PharmaCorp Supplies"
            value={formData.supplier_name}
            onChange={handleChange}
            disabled={loading}
          />
        </div>
      </div>

      <Button type="submit" className="w-full" disabled={loading}>
        {loading ? "Adding..." : "Add Batch"}
      </Button>
    </form>
  )
}
