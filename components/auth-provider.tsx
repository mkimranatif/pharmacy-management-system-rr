"use client"

import type React from "react"
import { createContext, useCallback, useContext } from "react"
import { useRouter } from "next/navigation"
import { signOut, useSession } from "@/lib/auth-client"

export interface User {
  id: string
  email: string
  full_name: string
  role: "ADMIN" | "PHARMACIST"
}

interface AuthContextType {
  user: User | null
  loading: boolean
  logout: () => Promise<void>
  isAuthenticated: boolean
  hasRole: (role: "ADMIN" | "PHARMACIST") => boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const { data: session, isPending } = useSession()
  const router = useRouter()

  const sessionUser = session?.user
  const user: User | null = sessionUser
    ? {
        id: sessionUser.id,
        email: sessionUser.email,
        full_name: sessionUser.name || sessionUser.email,
        role: (sessionUser as { role?: string }).role === "ADMIN" ? "ADMIN" : "PHARMACIST",
      }
    : null

  const logout = useCallback(async () => {
    try {
      await signOut()
    } catch (error) {
      console.error("[v0] Sign out failed:", error)
    }
    router.replace("/auth/login")
    router.refresh()
  }, [router])

  const hasRole = useCallback(
    (role: "ADMIN" | "PHARMACIST") => {
      return user?.role === role
    },
    [user],
  )

  const value: AuthContextType = {
    user,
    loading: isPending,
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
