"use client"

import { useState, useEffect } from "react"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Search, AlertTriangle } from "lucide-react"
import { useDebouncedValue } from "@/hooks/use-debounced-value"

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

interface CartItem {
  medicine_id: number
  medicine_name: string
  batch_id: number
  batch_number: string
  quantity: number
  unit_price: number
  max_quantity: number
  expiry_date: string
}

interface Props {
  onSelectMedicine: (item: CartItem) => void
}

export function POSSearch({ onSelectMedicine }: Props) {
  const [search, setSearch] = useState("")
  const [results, setResults] = useState<Medicine[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const debouncedSearch = useDebouncedValue(search, 300)

  useEffect(() => {
    if (!debouncedSearch) {
      setResults([])
      return
    }

    const fetchResults = async () => {
      setLoading(true)
      setError("")

      try {
        const res = await fetch(`/api/medicines/search?q=${encodeURIComponent(debouncedSearch)}`)
        if (!res.ok) throw new Error("Search failed")

        const data = await res.json()
        setResults(data)
      } catch (err) {
        console.error("Search error:", err)
        setError("Search failed")
      } finally {
        setLoading(false)
      }
    }

    fetchResults()
  }, [debouncedSearch])

  const handleSelectBatch = (medicine: Medicine, batch: Batch) => {
    // Check if medicine is expired
    const isExpired = new Date(batch.expiry_date) < new Date()
    if (isExpired) {
      setError("Cannot sell expired medicine")
      return
    }

    onSelectMedicine({
      medicine_id: medicine.id,
      medicine_name: medicine.name,
      batch_id: batch.id,
      batch_number: batch.batch_number,
      quantity: 1,
      unit_price: medicine.selling_price,
      max_quantity: batch.quantity_in_stock,
      expiry_date: batch.expiry_date,
    })

    setSearch("")
    setResults([])
  }

  return (
    <div className="space-y-4">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          placeholder="Search by medicine name or SKU..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-10"
          autoComplete="off"
        />
      </div>

      {error && (
        <div className="flex items-center gap-2 p-3 bg-destructive/10 border border-destructive/20 rounded-lg">
          <AlertTriangle className="w-4 h-4 text-destructive" />
          <p className="text-sm text-destructive">{error}</p>
        </div>
      )}

      {loading && <p className="text-sm text-muted-foreground text-center py-4">Searching...</p>}

      {search && !loading && results.length === 0 && (
        <p className="text-sm text-muted-foreground text-center py-4">No medicines found</p>
      )}

      <div className="space-y-3 max-h-96 overflow-y-auto">
        {results.map((medicine) => (
          <Card key={medicine.id} className="hover:border-primary transition-colors">
            <CardContent className="pt-4">
              <div className="mb-3">
                <h3 className="font-semibold">{medicine.name}</h3>
                <p className="text-xs text-muted-foreground">{medicine.sku}</p>
              </div>

              <div className="grid grid-cols-2 gap-2 mb-3 text-sm">
                <div>
                  <p className="text-xs text-muted-foreground">Price</p>
                  <p className="font-semibold">${medicine.selling_price.toFixed(2)}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Total Stock</p>
                  <p className="font-semibold">{medicine.total_stock}</p>
                </div>
              </div>

              {/* Batch Selection */}
              <div className="space-y-2">
                <p className="text-xs font-medium text-muted-foreground">Available Batches:</p>
                {medicine.batches.length === 0 ? (
                  <p className="text-xs text-destructive">No stock available</p>
                ) : (
                  medicine.batches.map((batch) => {
                    const isExpired = new Date(batch.expiry_date) < new Date()
                    const isExpiringSoon =
                      new Date(batch.expiry_date) <= new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)

                    return (
                      <Button
                        key={batch.id}
                        onClick={() => handleSelectBatch(medicine, batch)}
                        variant="outline"
                        className={`w-full justify-between text-xs h-auto py-2 ${
                          isExpired ? "opacity-50 cursor-not-allowed" : ""
                        } ${isExpiringSoon ? "border-amber-200 bg-amber-50" : ""}`}
                        disabled={isExpired || batch.quantity_in_stock === 0}
                      >
                        <div className="text-left">
                          <p className="font-medium">{batch.batch_number}</p>
                          <p className="text-xs text-muted-foreground">
                            Exp: {new Date(batch.expiry_date).toLocaleDateString()}
                          </p>
                        </div>
                        <p className="font-semibold">{batch.quantity_in_stock}</p>
                      </Button>
                    )
                  })
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
