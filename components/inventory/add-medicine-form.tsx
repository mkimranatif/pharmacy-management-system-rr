"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { AlertCircle } from "lucide-react"

interface Props {
  onSuccess: () => void
}

export function AddMedicineForm({ onSuccess }: Props) {
  const [formData, setFormData] = useState({
    sku: "",
    name: "",
    category: "",
    description: "",
    cost_price: "",
    selling_price: "",
    reorder_level: "10",
  })
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setLoading(true)

    try {
      // Validation
      if (!formData.sku || !formData.name || !formData.selling_price) {
        throw new Error("SKU, Name, and Selling Price are required")
      }

      const res = await fetch("/api/medicines", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          cost_price: formData.cost_price ? Number.parseFloat(formData.cost_price) : 0,
          selling_price: Number.parseFloat(formData.selling_price),
          reorder_level: Number.parseInt(formData.reorder_level),
        }),
      })

      if (!res.ok) {
        const error = await res.json()
        throw new Error(error.error || "Failed to add medicine")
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
        <Label htmlFor="sku">SKU *</Label>
        <Input
          id="sku"
          name="sku"
          placeholder="e.g., AMOX-500"
          value={formData.sku}
          onChange={handleChange}
          disabled={loading}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="name">Medicine Name *</Label>
        <Input
          id="name"
          name="name"
          placeholder="e.g., Amoxicillin 500mg"
          value={formData.name}
          onChange={handleChange}
          disabled={loading}
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="category">Category</Label>
          <Input
            id="category"
            name="category"
            placeholder="e.g., Antibiotics"
            value={formData.category}
            onChange={handleChange}
            disabled={loading}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="reorder_level">Reorder Level</Label>
          <Input
            id="reorder_level"
            name="reorder_level"
            type="number"
            value={formData.reorder_level}
            onChange={handleChange}
            disabled={loading}
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="cost_price">Cost Price ($)</Label>
          <Input
            id="cost_price"
            name="cost_price"
            type="number"
            step="0.01"
            placeholder="0.00"
            value={formData.cost_price}
            onChange={handleChange}
            disabled={loading}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="selling_price">Selling Price ($) *</Label>
          <Input
            id="selling_price"
            name="selling_price"
            type="number"
            step="0.01"
            placeholder="0.00"
            value={formData.selling_price}
            onChange={handleChange}
            disabled={loading}
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Description</Label>
        <Input
          id="description"
          name="description"
          placeholder="Optional description"
          value={formData.description}
          onChange={handleChange}
          disabled={loading}
        />
      </div>

      <Button type="submit" className="w-full" disabled={loading}>
        {loading ? "Adding..." : "Add Medicine"}
      </Button>
    </form>
  )
}
