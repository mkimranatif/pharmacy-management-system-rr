"use client"

import { useAuth } from "@/components/auth-provider"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { Sidebar } from "@/components/sidebar"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Truck, Plus, Trash2, Edit2, Phone, MapPin } from "lucide-react"

interface Vendor {
  id: string
  name: string
  contact_person: string
  phone: string
  email: string
  address: string
  city: string
  payment_terms: string
}

export default function VendorsPage() {
  const { user, loading, isAuthenticated } = useAuth()
  const router = useRouter()
  const [vendors, setVendors] = useState<Vendor[]>([])
  const [loadingData, setLoadingData] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      router.push("/auth/login")
    }
  }, [loading, isAuthenticated, router])

  useEffect(() => {
    setLoadingData(false)
    setVendors([
      {
        id: "1",
        name: "MediSupply Co.",
        contact_person: "Ahmed Hassan",
        phone: "+971-4-123-4567",
        email: "sales@medisupply.ae",
        address: "Downtown",
        city: "Dubai",
        payment_terms: "Net 30",
      },
      {
        id: "2",
        name: "PharmaDirect",
        contact_person: "Lina Mohammad",
        phone: "+966-11-456-7890",
        email: "orders@pharmadirect.sa",
        address: "Business District",
        city: "Riyadh",
        payment_terms: "Net 45",
      },
    ])
  }, [isAuthenticated])

  if (loading || loadingData) {
    return <div className="flex items-center justify-center h-screen">Loading...</div>
  }

  const filteredVendors = vendors.filter((v) => v.name.toLowerCase().includes(searchTerm.toLowerCase()))

  return (
    <div className="flex h-screen">
      <Sidebar />
      <div className="ml-64 flex-1 flex flex-col overflow-hidden">
        <div className="flex-1 overflow-auto p-8 bg-slate-50">
          <div className="max-w-6xl">
            <div className="mb-8 flex justify-between items-center">
              <div>
                <h1 className="text-3xl font-bold text-slate-900 mb-2">Vendors/Suppliers</h1>
                <p className="text-slate-600">Manage medicine suppliers and vendors</p>
              </div>
              <Button className="gap-2">
                <Plus className="w-4 h-4" />
                Add Vendor
              </Button>
            </div>

            <Card className="mb-6">
              <CardContent className="pt-6">
                <Input
                  placeholder="Search vendors..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredVendors.length === 0 ? (
                <Card className="col-span-full">
                  <CardContent className="pt-6 text-center text-slate-600">
                    <Truck className="w-12 h-12 mx-auto mb-4 opacity-20" />
                    <p>No vendors found</p>
                  </CardContent>
                </Card>
              ) : (
                filteredVendors.map((vendor) => (
                  <Card key={vendor.id} className="hover:shadow-lg transition-shadow">
                    <CardContent className="pt-6 space-y-3">
                      <h3 className="font-bold text-slate-900">{vendor.name}</h3>
                      <div className="space-y-2 text-sm text-slate-600">
                        <p>Contact: {vendor.contact_person}</p>
                        <div className="flex items-center gap-2">
                          <Phone className="w-4 h-4" />
                          {vendor.phone}
                        </div>
                        <p>Email: {vendor.email}</p>
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4" />
                          {vendor.address}, {vendor.city}
                        </div>
                        <p>Payment Terms: {vendor.payment_terms}</p>
                      </div>
                      <div className="flex gap-2 pt-3">
                        <Button variant="outline" size="sm" className="flex-1 gap-2 bg-transparent">
                          <Edit2 className="w-4 h-4" />
                          Edit
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          className="flex-1 gap-2 text-red-600 hover:text-red-700 bg-transparent"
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
  )
}
