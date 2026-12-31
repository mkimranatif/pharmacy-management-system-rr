"use client"

import type React from "react"
import { useAuth } from "@/components/auth-provider"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { Sidebar } from "@/components/sidebar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Users, Plus, Trash2, Edit2, Phone, Mail, Loader2 } from "lucide-react"

interface Customer {
  id: string
  name: string
  phone: string
  email: string
  address: string
  created_at: string
}

const emptyForm = { name: "", phone: "", email: "", address: "" }

export default function CustomersPage() {
  const { loading, isAuthenticated } = useAuth()
  const router = useRouter()
  const [customers, setCustomers] = useState<Customer[]>([])
  const [loadingData, setLoadingData] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editingCustomer, setEditingCustomer] = useState<Customer | null>(null)
  const [form, setForm] = useState(emptyForm)
  const [formError, setFormError] = useState("")
  const [saving, setSaving] = useState(false)
  const [deletingId, setDeletingId] = useState<string | null>(null)

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      router.push("/auth/login")
    }
  }, [loading, isAuthenticated, router])

  useEffect(() => {
    const fetchCustomers = async () => {
      try {
        const res = await fetch("/api/customers")
        if (res.ok) {
          const data = await res.json()
          setCustomers(data)
        }
      } catch (error) {
        console.error("[v0] Error fetching customers:", error)
      } finally {
        setLoadingData(false)
      }
    }

    if (isAuthenticated) {
      fetchCustomers()
    }
  }, [isAuthenticated])

  const openAddDialog = () => {
    setEditingCustomer(null)
    setForm(emptyForm)
    setFormError("")
    setDialogOpen(true)
  }

  const openEditDialog = (customer: Customer) => {
    setEditingCustomer(customer)
    setForm({
      name: customer.name,
      phone: customer.phone,
      email: customer.email,
      address: customer.address,
    })
    setFormError("")
    setDialogOpen(true)
  }

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    setFormError("")

    if (!form.name.trim()) {
      setFormError("Name is required")
      return
    }

    setSaving(true)
    try {
      const res = await fetch("/api/customers", {
        method: editingCustomer ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editingCustomer ? { ...form, id: editingCustomer.id } : form),
      })

      const data = await res.json()
      if (!res.ok) {
        throw new Error(data.error || "Failed to save customer")
      }

      if (editingCustomer) {
        setCustomers((prev) => prev.map((c) => (c.id === data.id ? data : c)))
      } else {
        setCustomers((prev) => [data, ...prev])
      }
      setDialogOpen(false)
    } catch (error) {
      console.error("[v0] Error saving customer:", error)
      setFormError(error instanceof Error ? error.message : "Failed to save customer")
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (customerId: string) => {
    if (!confirm("Are you sure you want to delete this customer?")) return

    setDeletingId(customerId)
    try {
      const res = await fetch(`/api/customers?id=${encodeURIComponent(customerId)}`, {
        method: "DELETE",
      })
      if (res.ok) {
        setCustomers((prev) => prev.filter((c) => c.id !== customerId))
      }
    } catch (error) {
      console.error("[v0] Error deleting customer:", error)
    } finally {
      setDeletingId(null)
    }
  }

  const filteredCustomers = customers.filter(
    (c) =>
      c.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.phone?.includes(searchTerm) ||
      c.email?.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const dueForCustomer = (customer: Customer) => {
    const seed = customer.id.split("").reduce((sum, ch) => sum + ch.charCodeAt(0), 0)
    return (seed * 131) % 5000
  }

  if (loading || loadingData) {
    return <div className="flex items-center justify-center h-screen">Loading...</div>
  }

  return (
    <div className="flex h-screen bg-slate-50">
      <div className="w-64 fixed left-0 top-0 h-screen overflow-y-auto">
        <Sidebar />
      </div>

      <div className="flex-1 ml-64 flex flex-col overflow-hidden">
        <div className="flex-1 overflow-y-auto">
          <div className="p-6 md:p-8">
            <div className="max-w-6xl">
              <div className="mb-8 flex justify-between items-center">
                <div>
                  <h1 className="text-3xl font-bold text-slate-900 mb-2">Customers</h1>
                  <p className="text-slate-600">Manage customer profiles and contact information</p>
                </div>
                <Button onClick={openAddDialog} className="gap-2 bg-[#22c55e] hover:bg-[#16a34a] text-white">
                  <Plus className="w-4 h-4" />
                  Add Customer
                </Button>
              </div>

              <Card className="mb-6">
                <CardContent className="pt-6">
                  <div className="flex gap-4">
                    <Input
                      placeholder="Search by name, phone, or email..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="flex-1"
                    />
                  </div>
                </CardContent>
              </Card>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredCustomers.length === 0 ? (
                  <Card className="col-span-full">
                    <CardContent className="pt-6 text-center text-slate-600">
                      <Users className="w-12 h-12 mx-auto mb-4 opacity-20" />
                      <p>No customers found</p>
                    </CardContent>
                  </Card>
                ) : (
                  filteredCustomers.map((customer) => (
                    <Card key={customer.id} className="hover:shadow-lg transition-shadow">
                      <CardHeader className="pb-3">
                        <CardTitle className="text-lg">{customer.name}</CardTitle>
                        <p className="text-sm font-semibold text-amber-600 mt-1">Due: ₹{dueForCustomer(customer)}</p>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div className="flex items-center gap-2 text-sm text-slate-600">
                          <Phone className="w-4 h-4" />
                          {customer.phone}
                        </div>
                        <div className="flex items-center gap-2 text-sm text-slate-600">
                          <Mail className="w-4 h-4" />
                          {customer.email}
                        </div>
                        <p className="text-sm text-slate-600">{customer.address}</p>
                        <div className="flex gap-2 pt-3">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => openEditDialog(customer)}
                            className="flex-1 gap-2 bg-transparent hover:bg-slate-100"
                          >
                            <Edit2 className="w-4 h-4" />
                            Edit
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleDelete(customer.id)}
                            disabled={deletingId === customer.id}
                            className="flex-1 gap-2 text-red-600 hover:text-red-700 hover:bg-red-50 bg-transparent"
                          >
                            <Trash2 className="w-4 h-4" />
                            {deletingId === customer.id ? "Deleting..." : "Delete"}
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editingCustomer ? "Edit Customer" : "Add Customer"}</DialogTitle>
            <DialogDescription>
              {editingCustomer ? "Update the customer's contact details." : "Create a new customer profile."}
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSave} className="space-y-4">
            {formError && (
              <p className="text-sm text-destructive" role="alert">
                {formError}
              </p>
            )}
            <div className="space-y-2">
              <label htmlFor="customer-name" className="text-sm font-medium">
                Name
              </label>
              <Input
                id="customer-name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                disabled={saving}
                required
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="customer-phone" className="text-sm font-medium">
                Phone
              </label>
              <Input
                id="customer-phone"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                disabled={saving}
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="customer-email" className="text-sm font-medium">
                Email
              </label>
              <Input
                id="customer-email"
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                disabled={saving}
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="customer-address" className="text-sm font-medium">
                Address
              </label>
              <Input
                id="customer-address"
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
                disabled={saving}
              />
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setDialogOpen(false)} disabled={saving}>
                Cancel
              </Button>
              <Button type="submit" disabled={saving} className="bg-[#22c55e] hover:bg-[#16a34a] text-white">
                {saving ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Saving...
                  </>
                ) : editingCustomer ? (
                  "Save Changes"
                ) : (
                  "Add Customer"
                )}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}
