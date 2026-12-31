"use client"

import type React from "react"
import { useState, useCallback, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { AlertCircle, Loader2, Eye, EyeOff, CheckCircle2 } from "lucide-react"
import Link from "next/link"
import { useAuth } from "@/components/auth-provider"

export default function LoginPage() {
  const { login } = useAuth()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [emailError, setEmailError] = useState("")
  const [passwordError, setPasswordError] = useState("")
  const [attemptCount, setAttemptCount] = useState(0)
  const [isLocked, setIsLocked] = useState(false)
  const router = useRouter()

  // Check if user is already logged in
  useEffect(() => {
    const storedUser = localStorage.getItem("user")
    if (storedUser) {
      try {
        const user = JSON.parse(storedUser)
        if (user?.email && user?.role) {
          console.log("[v0] User already logged in, redirecting to dashboard")
          router.replace("/dashboard")
        }
      } catch (error) {
        console.error("[v0] Error checking stored user:", error)
      }
    }
  }, [router])

  // Validate email format
  const validateEmail = useCallback((value: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(value)
  }, [])

  // Validate form inputs
  const validateForm = useCallback((): boolean => {
    let isValid = true
    setEmailError("")
    setPasswordError("")

    if (!email.trim()) {
      setEmailError("Email is required")
      isValid = false
    } else if (!validateEmail(email)) {
      setEmailError("Please enter a valid email address")
      isValid = false
    }

    if (!password) {
      setPasswordError("Password is required")
      isValid = false
    }

    return isValid
  }, [email, password, validateEmail])

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setSuccess("")

    // Check if account is temporarily locked due to too many attempts
    if (isLocked) {
      setError("Too many failed login attempts. Please try again in a few moments.")
      return
    }

    if (!validateForm()) {
      return
    }

    setLoading(true)

    try {
      console.log("[v0] Login attempt with email:", email)

      // Demo accounts for testing
      const demoAccounts: Array<{
        id: number
        email: string
        password: string
        full_name: string
        role: "ADMIN" | "PHARMACIST"
      }> = [
        { id: 1, email: "admin@pharmacy.local", password: "password", full_name: "Admin User", role: "ADMIN" },
        { id: 2, email: "pharmacist@pharmacy.local", password: "password", full_name: "Pharmacist User", role: "PHARMACIST" },
      ]

      const account = demoAccounts.find((acc) => acc.email === email && acc.password === password)

      if (account) {
        console.log("[v0] Demo account found, logging in:", email)
        const userData = { id: account.id, email, full_name: account.full_name, role: account.role }
        login(userData)
        setSuccess("Login successful! Redirecting...")
        setAttemptCount(0)
        
        // Give user visual feedback before redirect
        await new Promise((resolve) => setTimeout(resolve, 500))
        router.push("/dashboard")
        return
      }

      // Check custom users
      const usersData = localStorage.getItem("users")
      let customUser = null
      
      if (usersData) {
        try {
          const users = JSON.parse(usersData)
          customUser = users.find((u: any) => u.email === email && u.password === password)
        } catch (parseError) {
          console.error("[v0] Error parsing users data:", parseError)
        }
      }

      if (customUser) {
        console.log("[v0] Custom user account found, logging in:", email)
        const userData = {
          id: Number(customUser.id) || Date.now(),
          email,
          full_name: customUser.fullName || customUser.full_name || email.split("@")[0],
          role: customUser.role,
        }
        login(userData)
        setSuccess("Login successful! Redirecting...")
        setAttemptCount(0)
        
        // Give user visual feedback before redirect
        await new Promise((resolve) => setTimeout(resolve, 500))
        router.push("/dashboard")
        return
      }

      // Login failed
      const newAttemptCount = attemptCount + 1
      setAttemptCount(newAttemptCount)
      
      console.log("[v0] Login failed - invalid credentials. Attempt:", newAttemptCount)

      if (newAttemptCount >= 5) {
        setIsLocked(true)
        setError("Account temporarily locked due to too many failed attempts. Please try again in 5 minutes.")
        
        // Auto-unlock after 5 minutes
        setTimeout(() => {
          setIsLocked(false)
          setAttemptCount(0)
        }, 5 * 60 * 1000)
      } else {
        setError(`Invalid email or password. (${newAttemptCount}/5 attempts)`)
      }
    } catch (err) {
      console.error("[v0] Login error:", err)
      setError("An unexpected error occurred during login. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-primary/10 to-accent/10 p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-1">
          <div className="flex items-center justify-center mb-4">
            <div className="w-12 h-12 bg-[#22c55e] rounded-lg flex items-center justify-center text-white font-bold text-xl">
              A
            </div>
          </div>
          <CardTitle className="text-2xl text-center">A-Pharma</CardTitle>
          <CardDescription className="text-center">Pharmacy Management System</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <form onSubmit={handleLogin} className="space-y-4" noValidate>
            {error && (
              <div className="flex items-start gap-2 p-3 bg-destructive/10 border border-destructive/20 rounded-lg animate-in fade-in" role="alert">
                <AlertCircle className="w-4 h-4 text-destructive flex-shrink-0 mt-0.5" aria-hidden="true" />
                <p className="text-sm text-destructive">{error}</p>
              </div>
            )}

            {success && (
              <div className="flex items-start gap-2 p-3 bg-green-50 border border-green-200 rounded-lg animate-in fade-in" role="status">
                <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" aria-hidden="true" />
                <p className="text-sm text-green-700">{success}</p>
              </div>
            )}

            <div className="space-y-2">
              <label htmlFor="email" className="text-sm font-medium">
                Email Address
              </label>
              <Input
                id="email"
                type="email"
                placeholder="admin@pharmacy.local"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value)
                  setEmailError("")
                }}
                disabled={loading || isLocked}
                aria-invalid={!!emailError}
                aria-describedby={emailError ? "email-error" : undefined}
                autoComplete="email"
                required
                spellCheck="false"
              />
              {emailError && (
                <p id="email-error" className="text-xs text-destructive" role="alert">
                  {emailError}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <label htmlFor="password" className="text-sm font-medium">
                Password
              </label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value)
                    setPasswordError("")
                  }}
                  disabled={loading || isLocked}
                  aria-invalid={!!passwordError}
                  aria-describedby={passwordError ? "password-error" : undefined}
                  autoComplete="current-password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  disabled={loading || isLocked}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 disabled:opacity-50 transition-colors"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  tabIndex={0}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {passwordError && (
                <p id="password-error" className="text-xs text-destructive" role="alert">
                  {passwordError}
                </p>
              )}
            </div>

            <Button 
              type="submit" 
              className="w-full bg-[#22c55e] hover:bg-[#16a34a] transition-colors" 
              disabled={loading || isLocked}
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" aria-hidden="true" />
                  <span>Signing in...</span>
                </>
              ) : isLocked ? (
                <span>Account Locked</span>
              ) : (
                <span>Sign In</span>
              )}
            </Button>
          </form>

          <div className="text-center text-sm">
            <p className="text-gray-600">
              Don't have an account?{" "}
              <Link 
                href="/auth/signup" 
                className="text-[#22c55e] font-semibold hover:underline focus:outline-none focus:ring-2 focus:ring-[#22c55e] rounded px-1"
              >
                Sign up
              </Link>
            </p>
          </div>

          <div className="pt-4 border-t space-y-2 text-xs">
            <p className="font-semibold">Demo Credentials:</p>
            <div className="bg-gray-50 rounded p-2 space-y-1">
              <p><span className="font-medium">Admin:</span> admin@pharmacy.local</p>
              <p><span className="font-medium">Pharmacist:</span> pharmacist@pharmacy.local</p>
              <p><span className="font-medium">Password:</span> password</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
