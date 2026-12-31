"use client"

import { useAuth } from "@/components/auth-provider"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { Sidebar } from "@/components/sidebar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Users, Plus, Trash2, Edit2, Phone, Mail } from "lucide-react"

interface Customer {
  id: string
  name: string
  phone: string
  email: string
  address: string
  created_at: string
}

export default function CustomersPage() {
  const { user, loading, isAuthenticated } = useAuth()
  const router = useRouter()
  const [customers, setCustomers] = useState<Customer[]>([])
  const [loadingData, setLoadingData] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [editingId, setEditingId] = useState<string | null>(null)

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

  const handleEdit = (customerId: string) => {
    router.push(`/customers/${customerId}/edit`)
  }

  const handleDelete = async (customerId: string) => {
    if (confirm("Are you sure you want to delete this customer?")) {
      try {
        const res = await fetch(`/api/customers/${customerId}`, {
          method: "DELETE",
        })
        if (res.ok) {
          setCustomers(customers.filter((c) => c.id !== customerId))
        }
      } catch (error) {
        console.error("[v0] Error deleting customer:", error)
      }
    }
  }

  const handleAddCustomer = () => {
    router.push("/customers/new")
  }

  const filteredCustomers = customers.filter(
    (c) =>
      c.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.phone?.includes(searchTerm) ||
      c.email?.toLowerCase().includes(searchTerm.toLowerCase()),
  )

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
                <Button onClick={handleAddCustomer} className="gap-2 bg-[#22c55e] hover:bg-[#16a34a] text-white">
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
                        <p className="text-sm font-semibold text-amber-600 mt-1">
                          Due: ₹{(Math.random() * 5000).toFixed(0)}
                        </p>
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
                            onClick={() => handleEdit(customer.id)}
                            className="flex-1 gap-2 bg-transparent hover:bg-slate-100"
                          >
                            <Edit2 className="w-4 h-4" />
                            Edit
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            className="flex-1 gap-2 bg-green-100 text-green-700 hover:bg-green-200 border-green-300"
                          >
                            💰 Collect
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleDelete(customer.id)}
                            className="flex-1 gap-2 text-red-600 hover:text-red-700 hover:bg-red-50 bg-transparent"
                          >
                            <Trash2 className="w-4 h-4" />
                            Delete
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
    </div>
  )
}
