"use client"

import { useAuth } from "@/components/auth-provider"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { Sidebar } from "@/components/sidebar"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Building2, Plus, Trash2, Edit2, Globe, Phone } from "lucide-react"

interface Manufacturer {
  id: string
  name: string
  contact_person: string
  phone: string
  email: string
  website: string
  address: string
}

export default function ManufacturersPage() {
  const { user, loading, isAuthenticated } = useAuth()
  const router = useRouter()
  const [manufacturers, setManufacturers] = useState<Manufacturer[]>([])
  const [loadingData, setLoadingData] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      router.push("/auth/login")
    }
  }, [loading, isAuthenticated, router])

  useEffect(() => {
    setLoadingData(false)
    setManufacturers([
      {
        id: "1",
        name: "Pfizer Inc.",
        contact_person: "John Smith",
        phone: "+1-234-567-8900",
        email: "contact@pfizer.com",
        website: "www.pfizer.com",
        address: "New York, USA",
      },
      {
        id: "2",
        name: "Novartis AG",
        contact_person: "Maria Garcia",
        phone: "+41-61-324-1111",
        email: "info@novartis.com",
        website: "www.novartis.com",
        address: "Basel, Switzerland",
      },
    ])
  }, [isAuthenticated])

  if (loading || loadingData) {
    return <div className="flex items-center justify-center h-screen">Loading...</div>
  }

  const filteredManufacturers = manufacturers.filter((m) => m.name.toLowerCase().includes(searchTerm.toLowerCase()))

  return (
    <div className="flex h-screen">
      <Sidebar />
      <div className="ml-64 flex-1 flex flex-col overflow-hidden">
        <div className="flex-1 overflow-auto p-8 bg-slate-50">
          <div className="max-w-6xl">
            <div className="mb-8 flex justify-between items-center">
              <div>
                <h1 className="text-3xl font-bold text-slate-900 mb-2">Manufacturers</h1>
                <p className="text-slate-600">Manage medicine manufacturers and suppliers</p>
              </div>
              <Button className="gap-2">
                <Plus className="w-4 h-4" />
                Add Manufacturer
              </Button>
            </div>

            <Card className="mb-6">
              <CardContent className="pt-6">
                <Input
                  placeholder="Search manufacturers..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredManufacturers.length === 0 ? (
                <Card className="col-span-full">
                  <CardContent className="pt-6 text-center text-slate-600">
                    <Building2 className="w-12 h-12 mx-auto mb-4 opacity-20" />
                    <p>No manufacturers found</p>
                  </CardContent>
                </Card>
              ) : (
                filteredManufacturers.map((manufacturer) => (
                  <Card key={manufacturer.id} className="hover:shadow-lg transition-shadow">
                    <CardContent className="pt-6 space-y-3">
                      <h3 className="font-bold text-slate-900">{manufacturer.name}</h3>
                      <div className="space-y-2 text-sm text-slate-600">
                        <p>Contact: {manufacturer.contact_person}</p>
                        <div className="flex items-center gap-2">
                          <Phone className="w-4 h-4" />
                          {manufacturer.phone}
                        </div>
                        <p>Email: {manufacturer.email}</p>
                        <div className="flex items-center gap-2">
                          <Globe className="w-4 h-4" />
                          {manufacturer.website}
                        </div>
                        <p>Address: {manufacturer.address}</p>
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
