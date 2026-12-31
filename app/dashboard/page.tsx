"use client"

import type React from "react"
import { Settings, Bell, Info, Package, AlertTriangle, Clock } from "lucide-react"
import { useAuth } from "@/components/auth-provider"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import Link from "next/link"
import { Sidebar } from "@/components/sidebar"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts"

interface KPICard {
  label: string
  value: string | number
  icon: React.ReactNode
  infoIcon: React.ReactNode
}

const mockDailyData = [
  { date: "2025-12-21", sales: 2400, purchases: 1200 },
  { date: "2025-12-22", sales: 3200, purchases: 1398 },
  { date: "2025-12-23", sales: 2800, purchases: 9800 },
  { date: "2025-12-24", sales: 3908, purchases: 3908 },
  { date: "2025-12-25", sales: 4800, purchases: 4800 },
]

const mockStockOutMedicines = [
  { name: "Aspirin 500mg", quantity: 0, lastStock: "2025-12-20" },
  { name: "Ibuprofen 200mg", quantity: 2, lastStock: "2025-12-24" },
]

export default function DashboardPage() {
  const { user, loading, isAuthenticated } = useAuth()
  const router = useRouter()
  const [stats, setStats] = useState({
    totalMedicines: 0,
    totalRevenue: 0,
    stockOutCount: 0,
    expiringCount: 0,
    todaysSales: 0,
    todaysPurchases: 0,
    purchaseAmount: 0,
    paidAmount: 0,
  })
  const [showSettings, setShowSettings] = useState(false)
  const [showNotifications, setShowNotifications] = useState(false)

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      router.push("/auth/login")
    } else if (!loading && user?.role !== "ADMIN") {
      router.push("/pos")
    }
  }, [loading, isAuthenticated, user?.role, router])

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await fetch("/api/metrics/daily")
        if (res.ok) {
          const data = await res.json()
          setStats(data)
        }
      } catch (error) {
        console.error("Error fetching stats:", error)
      }
    }
    fetchStats()
  }, [])

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#22c55e]"></div>
      </div>
    )
  }

  return (
    <div className="flex h-screen bg-white">
      <Sidebar />
      <div className="ml-64 flex-1 flex flex-col overflow-hidden">
        <div className="bg-white border-b border-[#e5e7eb] px-8 py-4 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-[#1a2332]">Reports</h2>
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={() => setShowSettings(!showSettings)}
              className="p-2 hover:bg-[#f3f4f6] rounded-lg transition-colors"
            >
              <Settings className="w-5 h-5 text-[#6b7280]" />
            </button>
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="p-2 hover:bg-[#f3f4f6] rounded-lg relative transition-colors"
            >
              <Bell className="w-5 h-5 text-[#6b7280]" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-[#22c55e] rounded-full"></span>
            </button>
            <div className="flex items-center gap-3 px-4 py-2 bg-[#f3f4f6] rounded-lg">
              <div className="text-right">
                <span className="text-xs font-medium text-[#6b7280]">(POS)</span>
                <p className="text-sm font-medium text-[#1a2332]">{user?.full_name || "Your Name"}</p>
              </div>
              <img
                src={`https://ui-avatars.com/api/?name=${user?.full_name || "User"}&background=22c55e&color=fff`}
                alt="User"
                className="w-8 h-8 rounded-full border-2 border-[#22c55e]"
              />
            </div>
          </div>

          {showSettings && (
            <div className="absolute top-16 right-8 bg-white border border-[#e5e7eb] rounded-lg shadow-lg p-6 w-80 z-50">
              <h3 className="text-lg font-bold text-[#1a2332] mb-4">Settings</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-[#6b7280] mb-2">Pharmacy Name</label>
                  <input
                    type="text"
                    defaultValue="A-Pharma"
                    className="w-full px-3 py-2 border border-[#e5e7eb] rounded-lg text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#6b7280] mb-2">Notification Settings</label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" defaultChecked className="w-4 h-4" />
                    <span className="text-sm text-[#6b7280]">Enable Low Stock Alerts</span>
                  </label>
                </div>
                <div>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" defaultChecked className="w-4 h-4" />
                    <span className="text-sm text-[#6b7280]">Enable Expiry Alerts</span>
                  </label>
                </div>
                <button className="w-full mt-4 bg-[#22c55e] text-white py-2 rounded-lg text-sm font-medium hover:bg-[#16a34a] transition-colors">
                  Save Settings
                </button>
              </div>
            </div>
          )}

          {showNotifications && (
            <div className="absolute top-16 right-24 bg-white border border-[#e5e7eb] rounded-lg shadow-lg p-6 w-96 z-50">
              <h3 className="text-lg font-bold text-[#1a2332] mb-4">Notifications</h3>
              <div className="space-y-3 max-h-96 overflow-y-auto">
                <div className="p-3 bg-amber-50 border-l-4 border-amber-400 rounded">
                  <p className="text-sm font-medium text-amber-900">Stock Low: Aspirin 500mg</p>
                  <p className="text-xs text-amber-700">Only 5 units remaining</p>
                </div>
                <div className="p-3 bg-red-50 border-l-4 border-red-400 rounded">
                  <p className="text-sm font-medium text-red-900">Expiring Soon: Ibuprofen 200mg</p>
                  <p className="text-xs text-red-700">Expires in 7 days</p>
                </div>
                <div className="p-3 bg-green-50 border-l-4 border-green-400 rounded">
                  <p className="text-sm font-medium text-green-900">Stock Updated</p>
                  <p className="text-xs text-green-700">New batch received: Paracetamol 500mg</p>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="flex-1 overflow-auto p-8 bg-[#f9fafb]">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h1 className="text-4xl font-bold text-[#1a2332]">
                  Welcome back, {user?.email?.split("@")[0] || "Boss"}!
                </h1>
                <p className="text-[#6b7280] mt-2">Here's what's happening at your pharmacy today.</p>
              </div>
              <Link
                href="/pos"
                className="bg-[#22c55e] hover:bg-[#16a34a] text-white font-bold py-3 px-8 rounded-lg shadow-lg transition-all hover:shadow-xl flex items-center gap-2"
              >
                <span>Point of Sale</span>
                <span>→</span>
              </Link>
            </div>

            <div className="grid grid-cols-4 gap-4 mb-8">
              {[
                {
                  icon: <Package className="w-6 h-6" />,
                  label: "Stock Medicine",
                  value: stats.totalMedicines,
                  infoIcon: <Info className="w-4 h-4" />,
                },
                {
                  icon: <Info className="w-6 h-6" />,
                  label: "Total Sales",
                  value: `$${(stats.totalRevenue || 0).toFixed(2)}`,
                  infoIcon: <Info className="w-4 h-4" />,
                },
                {
                  icon: <AlertTriangle className="w-6 h-6" />,
                  label: "Stock Out Medicines",
                  value: stats.stockOutCount,
                  infoIcon: <Info className="w-4 h-4" />,
                },
                {
                  icon: <Clock className="w-6 h-6" />,
                  label: "Expired Medicines",
                  value: stats.expiringCount,
                  infoIcon: <Info className="w-4 h-4" />,
                },
              ].map((card, idx) => (
                <div
                  key={idx}
                  className="bg-[#22c55e] rounded-lg p-5 text-white shadow-md hover:shadow-lg transition-shadow"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="p-2.5 bg-white/20 rounded-lg">{card.icon}</div>
                    <button className="p-1 hover:bg-white/20 rounded transition-colors">{card.infoIcon}</button>
                  </div>
                  <p className="text-3xl font-bold mb-1">{card.value}</p>
                  <p className="text-xs font-medium opacity-90">{card.label}</p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
              <div className="bg-white rounded-lg shadow-sm overflow-hidden border border-[#e5e7eb]">
                <div className="bg-[#22c55e] text-white px-6 py-3 flex items-center gap-2">
                  <Package className="w-4 h-4" />
                  <h3 className="font-semibold text-sm">Today's sell</h3>
                </div>
                <div className="p-4">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-[#e5e7eb]">
                        <th className="text-left py-2 px-2 text-[#6b7280] font-medium text-xs uppercase tracking-wider">
                          Title
                        </th>
                        <th className="text-right py-2 px-2 text-[#6b7280] font-medium text-xs uppercase tracking-wider">
                          Amount
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b border-[#f3f4f6] hover:bg-[#f9fafb] transition">
                        <td className="py-3 px-2 text-[#1a2332]">Today Invoice</td>
                        <td className="text-right py-3 px-2 text-[#1a2332] font-semibold">{stats.todaysSales}</td>
                      </tr>
                      <tr className="border-b border-[#f3f4f6] hover:bg-[#f9fafb] transition">
                        <td className="py-3 px-2 text-[#1a2332]">Sold Amount</td>
                        <td className="text-right py-3 px-2 font-semibold text-[#22c55e]">
                          ${(stats.totalRevenue || 0).toFixed(2)}
                        </td>
                      </tr>
                      <tr className="hover:bg-[#f9fafb] transition">
                        <td className="py-3 px-2 text-[#1a2332]">Received Cash</td>
                        <td className="text-right py-3 px-2 text-[#1a2332] font-semibold">
                          ${((stats.totalRevenue || 0) * 0.85).toFixed(2)}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-sm overflow-hidden border border-[#e5e7eb]">
                <div className="bg-[#22c55e] text-white px-6 py-3 flex items-center gap-2">
                  <Package className="w-4 h-4" />
                  <h3 className="font-semibold text-sm">Today's Purchase</h3>
                </div>
                <div className="p-4">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-[#e5e7eb]">
                        <th className="text-left py-2 px-2 text-[#6b7280] font-medium text-xs uppercase tracking-wider">
                          Title
                        </th>
                        <th className="text-right py-2 px-2 text-[#6b7280] font-medium text-xs uppercase tracking-wider">
                          Amount
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b border-[#f3f4f6] hover:bg-[#f9fafb] transition">
                        <td className="py-3 px-2 text-[#1a2332]">Today Purchase</td>
                        <td className="text-right py-3 px-2 text-[#1a2332] font-semibold">{stats.todaysPurchases}</td>
                      </tr>
                      <tr className="border-b border-[#f3f4f6] hover:bg-[#f9fafb] transition">
                        <td className="py-3 px-2 text-[#1a2332]">Purchase Amount</td>
                        <td className="text-right py-3 px-2 font-semibold text-[#22c55e]">
                          ${(stats.purchaseAmount || 0).toFixed(2)}
                        </td>
                      </tr>
                      <tr className="hover:bg-[#f9fafb] transition">
                        <td className="py-3 px-2 text-[#1a2332]">Paid Amount</td>
                        <td className="text-right py-3 px-2 text-[#1a2332] font-semibold">
                          ${(stats.paidAmount || 0).toFixed(2)}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-sm overflow-hidden border border-[#e5e7eb]">
                <div className="bg-[#22c55e] text-white px-6 py-3 flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4" />
                  <h3 className="font-semibold text-sm">Stock Out</h3>
                </div>
                <div className="p-4 min-h-[160px]">
                  {stats.stockOutCount === 0 ? (
                    <div className="h-full flex items-center justify-center">
                      <p className="text-[#6b7280] text-sm font-medium">All Medicines Are In Stock</p>
                    </div>
                  ) : (
                    <div className="space-y-3 w-full">
                      {mockStockOutMedicines.slice(0, 4).map((medicine, idx) => (
                        <div key={idx} className="pb-3 border-b border-[#f3f4f6] last:border-b-0">
                          <p className="font-medium text-[#1a2332] text-sm">{medicine.name}</p>
                          <p className="text-xs text-[#9ca3af]">Last stock: {medicine.lastStock}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 bg-white rounded-lg shadow-sm p-6 border border-[#e5e7eb]">
                <h3 className="text-base font-bold text-[#1a2332] mb-6">Purchases & Sales</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={mockDailyData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" vertical={false} />
                    <XAxis dataKey="date" fontSize={12} stroke="#6b7280" style={{ fontSize: "11px" }} />
                    <YAxis fontSize={12} stroke="#6b7280" style={{ fontSize: "11px" }} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#fff",
                        border: "1px solid #e5e7eb",
                        borderRadius: "6px",
                        fontSize: "12px",
                      }}
                    />
                    <Legend wrapperStyle={{ fontSize: "12px" }} />
                    <Line
                      type="monotone"
                      dataKey="sales"
                      stroke="#3b82f6"
                      dot={{ fill: "#3b82f6", r: 4 }}
                      strokeWidth={2}
                      name="Sales"
                    />
                    <Line
                      type="monotone"
                      dataKey="purchases"
                      stroke="#22c55e"
                      dot={{ fill: "#22c55e", r: 4 }}
                      strokeWidth={2}
                      name="Purchases"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              <div className="bg-white rounded-lg shadow-sm p-6 border border-[#e5e7eb]">
                <h3 className="text-base font-bold text-[#1a2332] mb-6">Purchases & Sales</h3>
                <div className="space-y-4 text-sm">
                  <div className="flex items-center gap-3 pb-3 border-b border-[#f3f4f6]">
                    <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                    <span className="text-[#6b7280]">0.75</span>
                    <span className="ml-auto text-[#9ca3af] text-xs">2023-07-26</span>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-[#6b7280]">Sales:</span>
                      <span className="font-semibold text-[#1a2332]">0</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#6b7280]">Purchase:</span>
                      <span className="font-semibold text-[#1a2332]">0</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
