"use client"

import { Sidebar } from "@/components/sidebar"
import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { RotateCcw, AlertCircle } from "lucide-react"

export default function ReturnsPage() {
  const [returns] = useState([
    {
      id: "1",
      returnNumber: "RET-001",
      saleDate: "2024-01-10",
      returnDate: "2024-01-12",
      reason: "Damaged packaging",
      medicines: "Paracetamol 500mg x 2 strips",
      quantity: 20,
      refundAmount: 450.0,
      status: "APPROVED",
    },
    {
      id: "2",
      returnNumber: "RET-002",
      saleDate: "2024-01-08",
      returnDate: "2024-01-15",
      reason: "Expired medicine received",
      medicines: "Ibuprofen 200mg x 1 strip",
      quantity: 10,
      refundAmount: 280.0,
      status: "PROCESSED",
    },
  ])

  return (
    <>
      <Sidebar />
      <div className="ml-64 min-h-screen bg-[#f9fafb] p-8">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900">Returns & Refunds</h1>
          <p className="text-gray-600 mt-1">Track and manage customer returns and vendor refunds</p>
        </div>

        <div className="grid gap-4">
          {returns.map((ret) => (
            <Card key={ret.id} className="hover:shadow-lg transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-lg">{ret.returnNumber}</CardTitle>
                    <p className="text-sm text-gray-600 mt-1">Returned on {ret.returnDate}</p>
                  </div>
                  <div className="bg-amber-100 text-amber-800 px-3 py-1 rounded-full text-sm font-medium">
                    {ret.status}
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="bg-blue-50 p-3 rounded-lg flex gap-2">
                  <AlertCircle className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-blue-900">Return Reason</p>
                    <p className="text-sm text-blue-800">{ret.reason}</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-600">Original Sale Date</p>
                    <p className="font-medium">{ret.saleDate}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Quantity Returned</p>
                    <p className="font-medium">{ret.quantity} units</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Medicine</p>
                    <p className="font-medium text-sm">{ret.medicines}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Refund Amount</p>
                    <p className="font-medium text-green-600">${ret.refundAmount.toFixed(2)}</p>
                  </div>
                </div>
                <div className="flex gap-2 pt-4">
                  <Button size="sm" className="bg-green-600 hover:bg-green-700">
                    <RotateCcw className="w-4 h-4 mr-2" />
                    Process Return
                  </Button>
                  <Button variant="outline" size="sm">
                    View Details
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </>
  )
}
