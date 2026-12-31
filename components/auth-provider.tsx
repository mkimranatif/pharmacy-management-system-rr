"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect, useCallback } from "react"
import { useRouter } from "next/navigation"

export interface User {
  id: number
  email: string
  full_name?: string
  role: "ADMIN" | "PHARMACIST"
}

interface AuthContextType {
  user: User | null
  loading: boolean
  login: (user: User) => void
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
        // Validate user object has required fields, backfilling id for older sessions
        if (parsedUser?.email && parsedUser?.role) {
          const restored: User = {
            id: Number(parsedUser.id) || (parsedUser.role === "ADMIN" ? 1 : 2),
            email: parsedUser.email,
            full_name: parsedUser.full_name || parsedUser.fullName || parsedUser.email.split("@")[0],
            role: parsedUser.role,
          }
          setUser(restored)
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

  const login = useCallback((nextUser: User) => {
    localStorage.setItem("user", JSON.stringify(nextUser))
    setUser(nextUser)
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
    login,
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
