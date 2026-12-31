"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect, useCallback } from "react"
import { useRouter } from "next/navigation"

export interface User {
  email: string
  role: "ADMIN" | "PHARMACIST"
}

interface AuthContextType {
  user: User | null
  loading: boolean
  logout: () => void
  isAuthenticated: boolean
  hasRole: (role: "ADMIN" | "PHARMACIST") => boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    try {
      const storedUser = localStorage.getItem("user")
      if (storedUser) {
        const parsedUser = JSON.parse(storedUser)
        // Validate user object has required fields
        if (parsedUser?.email && parsedUser?.role) {
          setUser(parsedUser)
        } else {
          localStorage.removeItem("user")
        }
      }
    } catch (error) {
      console.error("[v0] Failed to parse user from localStorage:", error)
      localStorage.removeItem("user")
    } finally {
      setLoading(false)
    }
  }, [])

  const logout = useCallback(() => {
    localStorage.removeItem("user")
    setUser(null)
    router.push("/auth/login")
  }, [router])

  const hasRole = useCallback(
    (role: "ADMIN" | "PHARMACIST") => {
      return user?.role === role
    },
    [user],
  )

  const value: AuthContextType = {
    user,
    loading,
    logout,
    isAuthenticated: !!user,
    hasRole,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
