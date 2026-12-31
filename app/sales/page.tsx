"use client"

import { useAuth } from "@/components/auth-provider"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { Sidebar } from "@/components/sidebar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts"
import { TrendingUp, DollarSign, ShoppingCart, TrendingDown, FileDown, Printer } from "lucide-react"
import { Button } from "@/components/ui/button"

interface ReportData {
  period: string
  summary: {
    total_sales: number
    total_items_sold: number
    total_revenue: number
    total_cost: number
    total_profit: number
    profit_margin: number
  }
  top_selling: Array<{
    name: string
    quantity: number
    revenue: number
    profit: number
  }>
  sales: Array<any>
}

export default function SalesReportsPage() {
  const { user, loading, isAuthenticated } = useAuth()
  const router = useRouter()
  const [period, setPeriod] = useState("today")
  const [reportData, setReportData] = useState<ReportData | null>(null)
  const [loadingReport, setLoadingReport] = useState(true)

  useEffect(() => {
    if (!loading && (!isAuthenticated || user?.role !== "ADMIN")) {
      router.push("/auth/login")
    }
  }, [loading, isAuthenticated, user?.role, router])

  useEffect(() => {
    const fetchReport = async () => {
      setLoadingReport(true)
      try {
        const res = await fetch(`/api/reports/sales?period=${period}`)
        if (res.ok) {
          const data = await res.json()
          setReportData(data)
        }
      } catch (error) {
        console.error("Error fetching report:", error)
      } finally {
        setLoadingReport(false)
      }
    }

    fetchReport()
  }, [period])

  const handleExportCSV = async () => {
    try {
      const response = await fetch(`/api/sales/export?format=csv&period=${period}`)
      if (!response.ok) throw new Error("Export failed")

      const csv = await response.text()
      const blob = new Blob([csv], { type: "text/csv" })
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement("a")
      a.href = url
      a.download = `sales_${period}_${new Date().toISOString().split("T")[0]}.csv`
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      window.URL.revokeObjectURL(url)
    } catch (error) {
      console.error("CSV export error:", error)
    }
  }

  const handleExportJSON = async () => {
    try {
      const response = await fetch(`/api/sales/export?format=json&period=${period}`)
      if (!response.ok) throw new Error("Export failed")

      const json = await response.json()
      const blob = new Blob([JSON.stringify(json, null, 2)], { type: "application/json" })
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement("a")
      a.href = url
      a.download = `sales_${period}_${new Date().toISOString().split("T")[0]}.json`
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      window.URL.revokeObjectURL(url)
    } catch (error) {
      console.error("JSON export error:", error)
    }
  }

  const handlePrint = () => {
    window.print()
  }

  if (loading || loadingReport) {
    return <div className="flex items-center justify-center h-screen">Loading...</div>
  }

  if (!reportData) {
    return <div className="flex items-center justify-center h-screen">No data available</div>
  }

  const { summary, top_selling } = reportData

  // Chart data for top selling medicines
  const chartData = top_selling.map((med) => ({
    name: med.name,
    Quantity: med.quantity,
    Revenue: Number.parseFloat(med.revenue.toFixed(2)),
    Profit: Number.parseFloat(med.profit.toFixed(2)),
  }))

  return (
    <div className="flex h-screen">
      <Sidebar />
      <div className="ml-64 flex-1 flex flex-col overflow-hidden bg-[#f9fafb]">
        <div className="flex-1 overflow-y-auto">
          <div className="p-6 md:p-8">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
              <div>
                <h1 className="text-3xl font-bold">Sales History & Reports</h1>
                <p className="text-muted-foreground mt-1">Financial performance and insights</p>
              </div>

              <div className="flex gap-2">
                <Select value={period} onValueChange={setPeriod}>
                  <SelectTrigger className="w-48">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="today">Today</SelectItem>
                    <SelectItem value="week">Last 7 Days</SelectItem>
                    <SelectItem value="month">Last 30 Days</SelectItem>
                  </SelectContent>
                </Select>

                <Button
                  onClick={handlePrint}
                  variant="outline"
                  className="gap-2 bg-transparent"
                  title="Print sales report"
                >
                  <Printer className="w-4 h-4" />
                  Print
                </Button>
                <Button
                  onClick={handleExportCSV}
                  variant="outline"
                  className="gap-2 bg-transparent"
                  title="Export as CSV"
                >
                  <FileDown className="w-4 h-4" />
                  CSV
                </Button>
                <Button
                  onClick={handleExportJSON}
                  variant="outline"
                  className="gap-2 bg-transparent"
                  title="Export as JSON"
                >
                  <FileDown className="w-4 h-4" />
                  JSON
                </Button>
              </div>
            </div>

            {/* Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              <Card>
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-sm font-medium text-muted-foreground">Total Sales</CardTitle>
                    <ShoppingCart className="w-4 h-4 text-primary" />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{summary.total_sales}</div>
                  <p className="text-xs text-muted-foreground">{summary.total_items_sold} items sold</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-sm font-medium text-muted-foreground">Revenue</CardTitle>
                    <DollarSign className="w-4 h-4 text-green-600" />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">${summary.total_revenue.toFixed(2)}</div>
                  <p className="text-xs text-muted-foreground">Total sales value</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-sm font-medium text-muted-foreground">Profit</CardTitle>
                    <TrendingUp className="w-4 h-4 text-green-600" />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">${summary.total_profit.toFixed(2)}</div>
                  <p className="text-xs text-muted-foreground">{summary.profit_margin}% margin</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-sm font-medium text-muted-foreground">Cost</CardTitle>
                    <TrendingDown className="w-4 h-4 text-amber-600" />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">${summary.total_cost.toFixed(2)}</div>
                  <p className="text-xs text-muted-foreground">Cost of goods sold</p>
                </CardContent>
              </Card>
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
              {/* Top Selling Medicines - Bar Chart */}
              <Card>
                <CardHeader>
                  <CardTitle>Top 10 Selling Medicines</CardTitle>
                </CardHeader>
                <CardContent>
                  {chartData.length > 0 ? (
                    <ResponsiveContainer width="100%" height={300}>
                      <BarChart data={chartData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" angle={-45} textAnchor="end" height={80} fontSize={12} />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Bar dataKey="Quantity" fill="hsl(var(--chart-1))" />
                      </BarChart>
                    </ResponsiveContainer>
                  ) : (
                    <p className="text-center text-muted-foreground py-8">No data available</p>
                  )}
                </CardContent>
              </Card>

              {/* Revenue vs Cost */}
              <Card>
                <CardHeader>
                  <CardTitle>Revenue vs Cost</CardTitle>
                </CardHeader>
                <CardContent>
                  {chartData.length > 0 ? (
                    <ResponsiveContainer width="100%" height={300}>
                      <BarChart data={chartData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" angle={-45} textAnchor="end" height={80} fontSize={12} />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Bar dataKey="Revenue" fill="hsl(var(--chart-2))" />
                        <Bar dataKey="Profit" fill="hsl(var(--chart-4))" />
                      </BarChart>
                    </ResponsiveContainer>
                  ) : (
                    <p className="text-center text-muted-foreground py-8">No sales data available</p>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Top Selling Detail Table */}
            <Card>
              <CardHeader>
                <CardTitle>Detailed Sales by Medicine</CardTitle>
              </CardHeader>
              <CardContent>
                {top_selling.length > 0 ? (
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b border-border">
                          <th className="text-left py-3 px-4 font-semibold text-muted-foreground">Medicine Name</th>
                          <th className="text-right py-3 px-4 font-semibold text-muted-foreground">Quantity Sold</th>
                          <th className="text-right py-3 px-4 font-semibold text-muted-foreground">Revenue</th>
                          <th className="text-right py-3 px-4 font-semibold text-muted-foreground">Profit</th>
                        </tr>
                      </thead>
                      <tbody>
                        {top_selling.map((med, idx) => (
                          <tr key={idx} className="border-b border-border hover:bg-muted/50">
                            <td className="py-3 px-4 font-medium">{med.name}</td>
                            <td className="py-3 px-4 text-right">{med.quantity}</td>
                            <td className="py-3 px-4 text-right font-semibold">${med.revenue.toFixed(2)}</td>
                            <td className="py-3 px-4 text-right font-semibold text-green-600">
                              ${med.profit.toFixed(2)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <p className="text-center text-muted-foreground py-8">No sales data available</p>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
