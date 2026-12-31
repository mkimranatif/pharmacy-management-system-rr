"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Package, Truck, CheckCircle, Clock } from "lucide-react"
import { useRouter } from "next/navigation"
import { Sidebar } from "@/components/sidebar"

interface Order {
  id: string
  orderNumber: string
  customerEmail: string
  customerPhone: string
  orderDate: string
  status: "PENDING" | "PACKED" | "SHIPPED" | "DELIVERED"
  shippingAddress: string
  totalAmount: number
  items: number
}

export default function OnlineOrdersPage() {
  const router = useRouter()
  const [orders, setOrders] = useState<Order[]>([
    {
      id: "1",
      orderNumber: "ORD-001",
      customerEmail: "john@example.com",
      customerPhone: "+1-555-0101",
      orderDate: "2024-01-15",
      status: "PENDING",
      shippingAddress: "123 Main St, City, State 12345",
      totalAmount: 1250.0,
      items: 3,
    },
    {
      id: "2",
      orderNumber: "ORD-002",
      customerEmail: "jane@example.com",
      customerPhone: "+1-555-0102",
      orderDate: "2024-01-14",
      status: "PACKED",
      shippingAddress: "456 Oak Ave, City, State 67890",
      totalAmount: 890.5,
      items: 2,
    },
    {
      id: "3",
      orderNumber: "ORD-003",
      customerEmail: "bob@example.com",
      customerPhone: "+1-555-0103",
      orderDate: "2024-01-13",
      status: "SHIPPED",
      shippingAddress: "789 Pine Rd, City, State 54321",
      totalAmount: 2150.0,
      items: 5,
    },
  ])

  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null)
  const [showDetailsModal, setShowDetailsModal] = useState(false)

  const statusConfig = {
    PENDING: { color: "bg-yellow-100 text-yellow-800", icon: Clock },
    PACKED: { color: "bg-blue-100 text-blue-800", icon: Package },
    SHIPPED: { color: "bg-purple-100 text-purple-800", icon: Truck },
    DELIVERED: { color: "bg-green-100 text-green-800", icon: CheckCircle },
  }

  const updateStatus = (orderId: string) => {
    const statusOrder = ["PENDING", "PACKED", "SHIPPED", "DELIVERED"]
    setOrders(
      orders.map((order) => {
        if (order.id === orderId) {
          const currentIndex = statusOrder.indexOf(order.status)
          const nextStatus = statusOrder[currentIndex + 1] || "DELIVERED"
          return { ...order, status: nextStatus as Order["status"] }
        }
        return order
      }),
    )
  }

  const handleViewDetails = (order: Order) => {
    setSelectedOrder(order)
    setShowDetailsModal(true)
  }

  return (
    <>
      <Sidebar />
      <div className="ml-64 min-h-screen bg-[#f9fafb]">
        <div className="p-8 max-w-6xl">
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-gray-900">Online Orders</h1>
            <p className="text-gray-600 mt-1">Manage customer orders from your website</p>
          </div>

          <div className="grid gap-4">
            {orders.map((order) => {
              const StatusIcon = statusConfig[order.status].icon
              return (
                <Card key={order.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader className="pb-3">
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-lg">{order.orderNumber}</CardTitle>
                        <p className="text-sm text-gray-600 mt-1">{order.orderDate}</p>
                      </div>
                      <Badge className={statusConfig[order.status].color}>
                        <StatusIcon className="w-3 h-3 mr-1 inline" />
                        {order.status}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-gray-600">Customer Email</p>
                        <p className="font-medium">{order.customerEmail}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Phone</p>
                        <p className="font-medium">{order.customerPhone}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Items</p>
                        <p className="font-medium">{order.items} items</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Total Amount</p>
                        <p className="font-medium text-[#22c55e]">${order.totalAmount.toFixed(2)}</p>
                      </div>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 mb-2">Shipping Address</p>
                      <p className="text-sm">{order.shippingAddress}</p>
                    </div>
                    <div className="flex gap-2 pt-4">
                      {order.status !== "DELIVERED" && (
                        <Button
                          size="sm"
                          className="bg-[#22c55e] hover:bg-[#16a34a] text-white"
                          onClick={() => updateStatus(order.id)}
                        >
                          Update Status
                        </Button>
                      )}
                      <Button variant="outline" size="sm" onClick={() => handleViewDetails(order)}>
                        View Details
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>

        {showDetailsModal && selectedOrder && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <Card className="w-full max-w-md">
              <CardHeader>
                <CardTitle>{selectedOrder.orderNumber} - Full Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Order Date:</span>
                    <span className="font-semibold">{selectedOrder.orderDate}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Status:</span>
                    <Badge className={statusConfig[selectedOrder.status].color}>{selectedOrder.status}</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Customer Email:</span>
                    <span className="font-semibold">{selectedOrder.customerEmail}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Phone:</span>
                    <span className="font-semibold">{selectedOrder.customerPhone}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Items:</span>
                    <span className="font-semibold">{selectedOrder.items}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Total Amount:</span>
                    <span className="font-semibold text-[#22c55e]">${selectedOrder.totalAmount.toFixed(2)}</span>
                  </div>
                  <div>
                    <span className="text-gray-600 block mb-1">Shipping Address:</span>
                    <span className="font-semibold text-sm">{selectedOrder.shippingAddress}</span>
                  </div>
                </div>
                <Button
                  onClick={() => setShowDetailsModal(false)}
                  className="w-full bg-[#22c55e] hover:bg-[#16a34a] text-white"
                >
                  Close
                </Button>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </>
  )
}
