"use client"

import { Sidebar } from "@/components/sidebar"
import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Star, Plus } from "lucide-react"

export default function LoyaltyPage() {
  const [members] = useState([
    {
      id: "1",
      customerName: "John Doe",
      email: "john@example.com",
      phone: "+1-555-0101",
      totalSpent: 5250,
      points: 525,
      tier: "GOLD",
      joinDate: "2023-01-15",
    },
    {
      id: "2",
      customerName: "Jane Smith",
      email: "jane@example.com",
      phone: "+1-555-0102",
      totalSpent: 3180,
      points: 318,
      tier: "SILVER",
      joinDate: "2023-06-20",
    },
    {
      id: "3",
      customerName: "Bob Wilson",
      email: "bob@example.com",
      phone: "+1-555-0103",
      totalSpent: 1250,
      points: 125,
      tier: "BRONZE",
      joinDate: "2023-12-01",
    },
  ])

  const tierColors = {
    BRONZE: "bg-amber-100 text-amber-800",
    SILVER: "bg-gray-200 text-gray-800",
    GOLD: "bg-yellow-100 text-yellow-800",
    PLATINUM: "bg-purple-100 text-purple-800",
  }

  return (
    <>
      <Sidebar />
      <div className="ml-64 min-h-screen bg-[#f9fafb] p-8">
        <div className="mb-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Loyalty Program</h1>
              <p className="text-gray-600 mt-1">Manage customer membership and rewards</p>
            </div>
            <Button className="bg-green-600 hover:bg-green-700">
              <Plus className="w-4 h-4 mr-2" />
              Add Member
            </Button>
          </div>
        </div>

        <div className="grid gap-4">
          {members.map((member) => (
            <Card key={member.id} className="hover:shadow-lg transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-lg">{member.customerName}</CardTitle>
                    <p className="text-sm text-gray-600 mt-1">
                      {member.email} • {member.phone}
                    </p>
                  </div>
                  <div
                    className={`px-3 py-1 rounded-full text-sm font-medium flex items-center gap-1 ${tierColors[member.tier as keyof typeof tierColors]}`}
                  >
                    <Star className="w-4 h-4" />
                    {member.tier}
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <p className="text-sm text-gray-600">Total Spent</p>
                    <p className="font-bold text-lg text-green-600">${member.totalSpent.toFixed(2)}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Loyalty Points</p>
                    <p className="font-bold text-lg text-blue-600">{member.points}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Member Since</p>
                    <p className="font-medium">{member.joinDate}</p>
                  </div>
                </div>
                <div className="flex gap-2 pt-4">
                  <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                    Award Points
                  </Button>
                  <Button variant="outline" size="sm">
                    View History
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
