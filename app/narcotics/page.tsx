"use client"

import { useAuth } from "@/components/auth-provider"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { Sidebar } from "@/components/sidebar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Lock } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function NarcoticsLogPage() {
  const { user, loading, isAuthenticated } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      router.push("/auth/login")
    }
  }, [loading, isAuthenticated, router])

  const [entries] = useState([
    {
      id: "1",
      medicineName: "Morphine 10mg",
      classification: "Schedule II",
      quantityDispensed: 30,
      dispensedBy: "Dr. Sarah Johnson",
      patientName: "John Smith",
      prescriptionNumber: "RX-2024-001",
      dispensedAt: "2024-01-15 10:30 AM",
    },
    {
      id: "2",
      medicineName: "Diazepam 5mg",
      classification: "Schedule IV",
      quantityDispensed: 60,
      dispensedBy: "Pharmacist Mike",
      patientName: "Jane Doe",
      prescriptionNumber: "RX-2024-002",
      dispensedAt: "2024-01-15 11:45 AM",
    },
    {
      id: "3",
      medicineName: "Codeine 30mg",
      classification: "Schedule II",
      quantityDispensed: 20,
      dispensedBy: "Dr. Sarah Johnson",
      patientName: "Bob Wilson",
      prescriptionNumber: "RX-2024-003",
      dispensedAt: "2024-01-15 02:15 PM",
    },
  ])

  if (loading) {
    return <div className="flex items-center justify-center h-screen">Loading...</div>
  }

  return (
    <div className="flex h-screen bg-slate-50">
      <div className="w-64 fixed left-0 top-0 h-screen overflow-y-auto">
        <Sidebar />
      </div>

      <div className="flex-1 ml-64 flex flex-col overflow-hidden">
        <div className="flex-1 overflow-auto p-8">
          <div className="mb-6">
            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Narcotics Log</h1>
                <p className="text-gray-600 mt-1">Legal compliance log for controlled substances</p>
              </div>
              <Button className="bg-red-600 hover:bg-red-700">
                <Lock className="w-4 h-4 mr-2" />
                Log Dispensing
              </Button>
            </div>
          </div>

          <div className="bg-red-50 border border-red-200 p-4 rounded-lg mb-6">
            <div className="flex gap-3">
              <Lock className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-red-900">Secure Audit Trail</p>
                <p className="text-sm text-red-800">
                  All narcotic dispensing is logged and requires verification for legal compliance
                </p>
              </div>
            </div>
          </div>

          <div className="grid gap-4">
            {entries.map((entry) => (
              <Card key={entry.id} className="border-l-4 border-l-red-600">
                <CardHeader className="pb-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-lg flex items-center gap-2">
                        <Lock className="w-4 h-4" />
                        {entry.medicineName}
                      </CardTitle>
                      <p className="text-sm text-gray-600 mt-1">{entry.dispensedAt}</p>
                    </div>
                    <Badge className="bg-red-100 text-red-800">{entry.classification}</Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-gray-600">Patient Name</p>
                      <p className="font-medium">{entry.patientName}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Prescription #</p>
                      <p className="font-medium">{entry.prescriptionNumber}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Quantity Dispensed</p>
                      <p className="font-medium">{entry.quantityDispensed} units</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Dispensed By</p>
                      <p className="font-medium">{entry.dispensedBy}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
