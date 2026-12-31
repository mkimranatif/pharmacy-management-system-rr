"use client"

import type React from "react"
import { useState, useCallback, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { AlertCircle, Loader2, CheckCircle2, Eye, EyeOff } from "lucide-react"
import Link from "next/link"
import { useAuth } from "@/components/auth-provider"
import { signUp } from "@/lib/auth-client"

function homeForRole(role: string | undefined) {
  return role === "PHARMACIST" ? "/pos" : "/dashboard"
}

export default function SignupPage() {
  const { user, loading: sessionLoading } = useAuth()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [fullName, setFullName] = useState("")
  const [pharmacy, setPharmacy] = useState("")
  const [error, setError] = useState("")
  const [success, setSuccess] = useState(false)
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const router = useRouter()

  useEffect(() => {
    if (!sessionLoading && user) {
      router.replace(homeForRole(user.role))
    }
  }, [sessionLoading, user, router])

  const validateEmail = useCallback((value: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(value)
  }, [])

  const validateForm = useCallback((): boolean => {
    const newErrors: Record<string, string> = {}

    if (!fullName.trim()) {
      newErrors.fullName = "Full name is required"
    }

    if (!pharmacy.trim()) {
      newErrors.pharmacy = "Pharmacy name is required"
    }

    if (!email.trim()) {
      newErrors.email = "Email is required"
    } else if (!validateEmail(email)) {
      newErrors.email = "Please enter a valid email address"
    }

    if (!password) {
      newErrors.password = "Password is required"
    } else if (password.length < 8) {
      newErrors.password = "Password must be at least 8 characters"
    }

    if (!confirmPassword) {
      newErrors.confirmPassword = "Please confirm your password"
    } else if (password !== confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }, [email, password, confirmPassword, fullName, pharmacy, validateEmail])

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    if (!validateForm()) {
      return
    }

    setLoading(true)

    try {
      const { data, error: signUpError } = await signUp.email({
        email: email.trim(),
        password,
        name: fullName.trim(),
        pharmacy: pharmacy.trim(),
      })

      if (signUpError) {
        setError(
          signUpError.status === 429
            ? "Too many sign-up attempts. Please wait a minute and try again."
            : "Unable to create your account. Check your details and try again, or sign in if you already have an account.",
        )
        return
      }

      setSuccess(true)
      router.replace(homeForRole((data?.user as { role?: string } | undefined)?.role))
      router.refresh()
    } catch (err) {
      setError("Unable to create your account. Please try again.")
      console.error("[v0] Signup error:", err)
    } finally {
      setLoading(false)
    }
  }

  const renderInput = (
    id: string,
    label: string,
    type: string,
    placeholder: string,
    value: string,
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void,
    showToggle?: boolean,
    toggleValue?: boolean,
    onToggle?: () => void,
  ) => (
    <div className="space-y-2">
      <label htmlFor={id} className="text-sm font-medium">
        {label}
      </label>
      <div className="relative">
        <Input
          id={id}
          type={showToggle && toggleValue ? "text" : type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          disabled={loading || success}
          aria-invalid={!!errors[id]}
          aria-describedby={errors[id] ? `${id}-error` : undefined}
          required
          autoComplete={type === "email" ? "email" : type === "password" ? "new-password" : "off"}
        />
        {showToggle && onToggle && (
          <button
            type="button"
            onClick={onToggle}
            disabled={loading || success}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 disabled:opacity-50"
            aria-label={toggleValue ? "Hide password" : "Show password"}
          >
            {toggleValue ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        )}
      </div>
      {errors[id] && (
        <p id={`${id}-error`} className="text-xs text-destructive">
          {errors[id]}
        </p>
      )}
    </div>
  )

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/10 to-accent/10 p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-1">
          <div className="flex items-center justify-center mb-4">
            <div className="w-12 h-12 bg-[#22c55e] rounded-lg flex items-center justify-center text-white font-bold text-xl">
              A
            </div>
          </div>
          <CardTitle className="text-2xl text-center">A-Pharma</CardTitle>
          <CardDescription className="text-center">Create your pharmacy account</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4 max-h-[calc(100vh-200px)] overflow-y-auto">
          {success && (
            <div className="flex items-start gap-2 p-3 bg-green-50 border border-green-200 rounded-lg animate-in fade-in" role="status">
              <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" aria-hidden="true" />
              <p className="text-sm text-green-700">Account created! Redirecting...</p>
            </div>
          )}

          <form onSubmit={handleSignup} className="space-y-3" noValidate>
            {error && (
              <div className="flex items-start gap-2 p-3 bg-destructive/10 border border-destructive/20 rounded-lg animate-in fade-in" role="alert">
                <AlertCircle className="w-4 h-4 text-destructive flex-shrink-0 mt-0.5" aria-hidden="true" />
                <p className="text-sm text-destructive">{error}</p>
              </div>
            )}

            {renderInput("fullName", "Full Name", "text", "Your name", fullName, (e) => {
              setFullName(e.target.value)
              delete errors.fullName
            })}

            {renderInput("pharmacy", "Pharmacy Name", "text", "Your pharmacy name", pharmacy, (e) => {
              setPharmacy(e.target.value)
              delete errors.pharmacy
            })}

            {renderInput("email", "Email", "email", "your-email@example.com", email, (e) => {
              setEmail(e.target.value)
              delete errors.email
            })}

            {renderInput(
              "password",
              "Password",
              "password",
              "At least 8 characters",
              password,
              (e) => {
                setPassword(e.target.value)
                delete errors.password
              },
              true,
              showPassword,
              () => setShowPassword(!showPassword),
            )}

            {renderInput(
              "confirmPassword",
              "Confirm Password",
              "password",
              "Confirm your password",
              confirmPassword,
              (e) => {
                setConfirmPassword(e.target.value)
                delete errors.confirmPassword
              },
              true,
              showConfirmPassword,
              () => setShowConfirmPassword(!showConfirmPassword),
            )}

            <Button type="submit" className="w-full bg-[#22c55e] hover:bg-[#16a34a]" disabled={loading || success}>
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" aria-hidden="true" />
                  Creating account...
                </>
              ) : (
                "Sign Up"
              )}
            </Button>
          </form>

          <div className="text-center text-sm">
            <p className="text-gray-600">
              Already have an account?{" "}
              <Link href="/auth/login" className="text-[#22c55e] font-semibold hover:underline focus:outline-none focus:ring-2 focus:ring-[#22c55e] rounded">
                Sign in
              </Link>
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
