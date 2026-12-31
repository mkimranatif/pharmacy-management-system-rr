"use client"

import { useAuth } from "@/components/auth-provider"
import { usePathname } from "next/navigation"
import Link from "next/link"
import {
  Home,
  Package,
  ShoppingCart,
  LogOut,
  Users,
  TrendingUp,
  Settings,
  Truck,
  Building2,
  ShoppingBag,
  Globe,
  DollarSign,
  AlertCircle,
  RotateCcw,
  Pill,
  UserCog,
} from "lucide-react"

export function Sidebar() {
  const { user, logout } = useAuth()
  const pathname = usePathname()

  const isActive = (path: string) => pathname === path

  const adminLinks = [
    // Core Operations
    { href: "/dashboard", label: "Dashboard", icon: Home },
    { href: "/online-orders", label: "Online Orders", icon: Globe },
    { href: "/pos", label: "POS / Dispensing", icon: ShoppingCart },
    { href: "/sales", label: "Sales History", icon: TrendingUp },

    // Customers & Loyalty
    { section: "Customers" },
    { href: "/customers", label: "Customer List", icon: Users },
    { href: "/loyalty", label: "Membership/Loyalty", icon: AlertCircle },

    // Inventory
    { section: "Medicine Stock" },
    { href: "/inventory", label: "Stock List", icon: Package },
    { href: "/medicine-stock", label: "Expiry & Low Stock", icon: Package },
    { href: "/inventory/stock-adjustments", label: "Stock Adjustments", icon: ShoppingBag },

    // Purchasing
    { section: "Purchasing" },
    { href: "/purchases", label: "Purchase Orders", icon: ShoppingBag },
    { href: "/returns", label: "Purchase Returns", icon: RotateCcw },

    // Financials
    { section: "Financials" },
    { href: "/expenses", label: "Expenses", icon: DollarSign },
    { href: "/financials", label: "Profit/Loss Report", icon: TrendingUp },

    // Masters
    { section: "Masters" },
    { href: "/manufacturers", label: "Manufacturers", icon: Building2 },
    { href: "/vendors", label: "Vendors", icon: Truck },
    { href: "/drugs", label: "Drug Interactions", icon: Pill },
    { href: "/narcotics", label: "Narcotics Log", icon: AlertCircle },

    // Admin
    { section: "Admin" },
    { href: "/admin/staff", label: "Staff Accounts", icon: UserCog },
    { href: "/staff", label: "Staff / HR", icon: Users },
    { href: "/systems", label: "Settings", icon: Settings },
  ]

  const pharmacistLinks = [
    { href: "/dashboard", label: "Dashboard", icon: Home },
    { href: "/pos", label: "Point of Sale", icon: ShoppingCart },
    { href: "/medicines", label: "Medicine Search", icon: Package },
    { href: "/drugs", label: "Drug Interactions", icon: Pill },
  ]

  const links = user?.role === "ADMIN" ? adminLinks : pharmacistLinks

  return (
    <div className="fixed left-0 top-0 z-40 flex h-screen w-64 flex-col border-r border-[#2a3f5f] bg-[#1a2332]">
      {/* Logo */}
      <div className="p-6 border-b border-[#2a3f5f]">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[#22c55e] rounded-lg flex items-center justify-center text-white font-bold text-sm">
            Rx
          </div>
          <div>
            <h1 className="font-bold text-base text-white">A-Pharma</h1>
            <p className="text-xs text-[#a0aec0]">{user?.role === "ADMIN" ? "Admin" : "Pharmacist"}</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
        {links.map((link, idx) => {
          if ("section" in link) {
            return (
              <div key={idx} className="px-3 py-2 mt-2 text-xs font-semibold text-[#a0aec0] uppercase tracking-wider">
                {link.section}
              </div>
            )
          }

          const Icon = link.icon
          const active = isActive(link.href)
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors block ${
                active ? "bg-[#22c55e] text-white" : "text-[#cbd5e1] hover:text-white hover:bg-[#2a3f5f]"
              }`}
            >
              <Icon className="w-4 h-4" />
              {link.label}
            </Link>
          )
        })}
      </nav>

      {/* User & Logout */}
      <div className="p-4 border-t border-[#2a3f5f] space-y-3">
        <div>
          <p className="text-xs font-medium text-[#a0aec0]">Logged in as</p>
          <p className="text-sm font-medium text-white truncate">{user?.full_name || user?.email || "User"}</p>
        </div>
        <button
          onClick={logout}
          className="w-full flex items-center justify-start gap-2 px-3 py-2 rounded-lg text-sm text-[#cbd5e1] hover:text-white hover:bg-[#2a3f5f] transition-colors"
        >
          <LogOut className="w-4 h-4" />
          Logout
        </button>
      </div>
    </div>
  )
}

export default Sidebar
