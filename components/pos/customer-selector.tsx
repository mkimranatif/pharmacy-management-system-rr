"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { User, Plus } from "lucide-react"

interface Customer {
  id: string
  full_name: string
  phone_number?: string
  email?: string
  total_purchases: number
}

interface Props {
  onSelectCustomer: (customer: Customer) => void
}

export function CustomerSelector({ onSelectCustomer }: Props) {
  const [open, setOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [customers, setCustomers] = useState<Customer[]>([])
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null)
  const [newCustomerMode, setNewCustomerMode] = useState(false)
  const [newCustomerName, setNewCustomerName] = useState("")
  const [newCustomerPhone, setNewCustomerPhone] = useState("")

  const handleSearch = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value
    setSearchQuery(query)

    if (query) {
      try {
        const res = await fetch(`/api/customers?phone=${query}`)
        if (res.ok) {
          const data = await res.json()
          setCustomers(data)
        }
      } catch (error) {
        console.error("Error searching customers:", error)
      }
    } else {
      setCustomers([])
    }
  }

  const handleCreateCustomer = async () => {
    if (!newCustomerName) return

    try {
      const res = await fetch("/api/customers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          full_name: newCustomerName,
          phone_number: newCustomerPhone,
        }),
      })

      if (res.ok) {
        const customer = await res.json()
        onSelectCustomer(customer)
        setOpen(false)
        setNewCustomerMode(false)
        setNewCustomerName("")
        setNewCustomerPhone("")
      }
    } catch (error) {
      console.error("Error creating customer:", error)
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" className="gap-2 bg-transparent">
          <User className="w-4 h-4" />
          {selectedCustomer ? selectedCustomer.full_name : "Add Customer"}
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Customer Information</DialogTitle>
          <DialogDescription>Select or create a customer (optional)</DialogDescription>
        </DialogHeader>

        {!newCustomerMode ? (
          <div className="space-y-4">
            <Input placeholder="Search by phone number..." value={searchQuery} onChange={handleSearch} type="tel" />

            {customers.length > 0 && (
              <div className="space-y-2 max-h-48 overflow-y-auto">
                {customers.map((customer) => (
                  <button
                    key={customer.id}
                    onClick={() => {
                      onSelectCustomer(customer)
                      setOpen(false)
                    }}
                    className="w-full text-left p-3 border rounded hover:bg-muted transition-colors"
                  >
                    <p className="font-semibold">{customer.full_name}</p>
                    <p className="text-xs text-muted-foreground">{customer.phone_number}</p>
                    <p className="text-xs text-muted-foreground">Total purchases: ${customer.total_purchases}</p>
                  </button>
                ))}
              </div>
            )}

            <Button
              type="button"
              variant="outline"
              className="w-full gap-2 bg-transparent"
              onClick={() => setNewCustomerMode(true)}
            >
              <Plus className="w-4 h-4" />
              Create New Customer
            </Button>

            <Button
              type="button"
              variant="ghost"
              className="w-full"
              onClick={() => {
                setOpen(false)
              }}
            >
              Skip (Guest)
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            <Input
              placeholder="Customer name"
              value={newCustomerName}
              onChange={(e) => setNewCustomerName(e.target.value)}
            />
            <Input
              placeholder="Phone number (optional)"
              value={newCustomerPhone}
              onChange={(e) => setNewCustomerPhone(e.target.value)}
              type="tel"
            />

            <div className="flex gap-2">
              <Button onClick={handleCreateCustomer} disabled={!newCustomerName} className="flex-1">
                Create
              </Button>
              <Button type="button" variant="outline" onClick={() => setNewCustomerMode(false)} className="flex-1">
                Back
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
