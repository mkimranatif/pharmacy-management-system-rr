"use client"

import type React from "react"
import { useAuth } from "@/components/auth-provider"
import { useRouter } from "next/navigation"
import { useEffect } from "react"

interface ProtectedLayoutProps {
  children: React.ReactNode
  requiredRole?: "ADMIN" | "PHARMACIST"
}

export default function ProtectedLayout({ children, requiredRole }: ProtectedLayoutProps) {
  const { user, loading, isAuthenticated } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      router.push("/auth/login")
    } else if (!loading && requiredRole && user?.role !== requiredRole) {
      router.push("/dashboard")
    }
  }, [loading, isAuthenticated, user?.role, requiredRole, router])

  if (loading) {
    return <div className="flex items-center justify-center h-screen">Loading...</div>
  }

  if (!isAuthenticated) {
    return null
  }

  if (requiredRole && user?.role !== requiredRole) {
    return null
  }

  return <>{children}</>
}
