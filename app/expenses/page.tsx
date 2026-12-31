"use client"

import { Sidebar } from "@/components/sidebar"
import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { DollarSign, Plus } from "lucide-react"

export default function ExpensesPage() {
  const [expenses] = useState([
    { id: "1", category: "RENT", description: "Monthly rent - January", amount: 5000, date: "2024-01-01" },
    { id: "2", category: "ELECTRICITY", description: "Electric bill - January", amount: 800, date: "2024-01-05" },
    { id: "3", category: "SALARIES", description: "Staff salaries", amount: 15000, date: "2024-01-10" },
    { id: "4", category: "UTILITIES", description: "Water & Internet", amount: 600, date: "2024-01-12" },
    { id: "5", category: "MAINTENANCE", description: "Store maintenance", amount: 1200, date: "2024-01-15" },
  ])

  const categoryColors = {
    RENT: "bg-red-100 text-red-800",
    ELECTRICITY: "bg-yellow-100 text-yellow-800",
    SALARIES: "bg-purple-100 text-purple-800",
    UTILITIES: "bg-blue-100 text-blue-800",
    MAINTENANCE: "bg-orange-100 text-orange-800",
    MARKETING: "bg-pink-100 text-pink-800",
    OTHER: "bg-gray-100 text-gray-800",
  }

  const totalExpenses = expenses.reduce((sum, exp) => sum + exp.amount, 0)

  return (
    <>
      <Sidebar />
      <div className="ml-64 min-h-screen bg-[#f9fafb] p-8">
        <div className="mb-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Expenses</h1>
              <p className="text-gray-600 mt-1">Track operating expenses and costs</p>
            </div>
            <Button className="bg-[#22c55e] hover:bg-[#16a34a]">
              <Plus className="w-4 h-4 mr-2" />
              Add Expense
            </Button>
          </div>
        </div>

        <Card className="mb-6 bg-green-50 border-green-200">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-green-600 font-medium">Total Expenses (January)</p>
                <p className="text-4xl font-bold text-green-700 mt-2">${totalExpenses.toFixed(2)}</p>
              </div>
              <DollarSign className="w-16 h-16 text-green-200" />
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-4">
          {expenses.map((expense) => (
            <Card key={expense.id} className="hover:shadow-lg transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-lg">{expense.description}</CardTitle>
                    <p className="text-sm text-gray-600 mt-1">{expense.date}</p>
                  </div>
                  <div
                    className={`px-3 py-1 rounded-full text-sm font-medium ${categoryColors[expense.category as keyof typeof categoryColors]}`}
                  >
                    {expense.category}
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold text-red-600">${expense.amount.toFixed(2)}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </>
  )
}
