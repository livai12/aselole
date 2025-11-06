"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { AlertCircle, CheckCircle, Loader2 } from "lucide-react"
import Link from "next/link"
import { validateRegisterForm } from "@/lib/validation"
import { register, saveToken, isAuthenticated } from "@/lib/api"

export function RegisterPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
    termsAccepted: false,
  })
  const [isLoading, setIsLoading] = useState(false)
  const [fieldErrors, setFieldErrors] = useState<{ [key: string]: string }>({})
  const [generalError, setGeneralError] = useState("")
  const [success, setSuccess] = useState(false)

  useEffect(() => {
    if (isAuthenticated()) {
      router.push("/dashboard")
    }
  }, [router])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, type, value, checked } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }))
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: "" }))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setFieldErrors({})
    setGeneralError("")
    setSuccess(false)

    const validation = validateRegisterForm(
      formData.username,
      formData.email,
      formData.password,
      formData.confirmPassword,
      formData.termsAccepted,
    )

    if (!validation.isValid) {
      const errorMap: { [key: string]: string } = {}
      validation.errors.forEach((err) => {
        errorMap[err.field] = err.message
      })
      setFieldErrors(errorMap)
      return
    }

    setIsLoading(true)

    try {
      const response = await register(formData.username, formData.email, formData.password)
      console.log("[v0] Registration successful:", response)

      // Save token to localStorage
      saveToken(response.token)

      setSuccess(true)
      setFormData({
        username: "",
        email: "",
        password: "",
        confirmPassword: "",
        termsAccepted: false,
      })

      // Redirect to dashboard after short delay
      setTimeout(() => {
        router.push("/dashboard")
      }, 1000)
    } catch (err) {
      console.log("[v0] Registration error:", err)
      const errorMessage = err instanceof Error ? err.message : "An error occurred during registration"
      setGeneralError(errorMessage)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold gradient-text mb-2">Library Catalog</h1>
          <p className="text-text-secondary">Create your account</p>
        </div>

        {/* Register Card */}
        <Card className="glass border-white/10">
          <CardHeader>
            <CardTitle>Sign Up</CardTitle>
            <CardDescription>Join our library community today</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Error Alert */}
              {generalError && (
                <div className="flex items-center gap-3 p-3 bg-destructive/10 border border-destructive/20 rounded-lg animate-slide-in">
                  <AlertCircle className="w-5 h-5 text-destructive flex-shrink-0" />
                  <p className="text-sm text-destructive">{generalError}</p>
                </div>
              )}

              {success && (
                <div className="flex items-center gap-3 p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-lg animate-slide-in">
                  <CheckCircle className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                  <p className="text-sm text-emerald-500">Account created! Redirecting to dashboard...</p>
                </div>
              )}

              {/* Full Name Input */}
              <div className="space-y-2">
                <label htmlFor="fullName" className="text-sm font-medium text-foreground">
                  Full Name
                </label>
                <Input
                  id="fullName"
                  name="fullName"
                  type="text"
                  placeholder="John Doe"
                  value={formData.username}
                  onChange={handleChange}
                  disabled={isLoading}
                  className={`bg-white/5 border-white/10 ${fieldErrors.fullName ? "border-destructive/50" : ""}`}
                />
                {fieldErrors.fullName && (
                  <p className="text-xs text-destructive flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" /> {fieldErrors.fullName}
                  </p>
                )}
              </div>

              {/* Email Input */}
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium text-foreground">
                  Email
                </label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="your@email.com"
                  value={formData.email}
                  onChange={handleChange}
                  disabled={isLoading}
                  className={`bg-white/5 border-white/10 ${fieldErrors.email ? "border-destructive/50" : ""}`}
                />
                {fieldErrors.email && (
                  <p className="text-xs text-destructive flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" /> {fieldErrors.email}
                  </p>
                )}
              </div>

              {/* Password Input */}
              <div className="space-y-2">
                <label htmlFor="password" className="text-sm font-medium text-foreground">
                  Password
                </label>
                <Input
                  id="password"
                  name="password"
                  type="password"
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={handleChange}
                  disabled={isLoading}
                  className={`bg-white/5 border-white/10 ${fieldErrors.password ? "border-destructive/50" : ""}`}
                />
                {fieldErrors.password ? (
                  <p className="text-xs text-destructive flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" /> {fieldErrors.password}
                  </p>
                ) : (
                  <p className="text-xs text-text-tertiary">At least 8 characters, 1 uppercase, 1 number</p>
                )}
              </div>

              {/* Confirm Password Input */}
              <div className="space-y-2">
                <label htmlFor="confirmPassword" className="text-sm font-medium text-foreground">
                  Confirm Password
                </label>
                <Input
                  id="confirmPassword"
                  name="confirmPassword"
                  type="password"
                  placeholder="••••••••"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  disabled={isLoading}
                  className={`bg-white/5 border-white/10 ${fieldErrors.confirmPassword ? "border-destructive/50" : ""}`}
                />
                {fieldErrors.confirmPassword && (
                  <p className="text-xs text-destructive flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" /> {fieldErrors.confirmPassword}
                  </p>
                )}
              </div>

              {/* Terms Checkbox */}
              <label className="flex items-start gap-2 cursor-pointer">
                <input
                  name="termsAccepted"
                  type="checkbox"
                  checked={formData.termsAccepted}
                  onChange={handleChange}
                  className="mt-1"
                  disabled={isLoading}
                />
                <span className="text-sm text-text-secondary">
                  I agree to the{" "}
                  <Link href="/terms" className="text-primary hover:underline">
                    Terms of Service
                  </Link>{" "}
                  and{" "}
                  <Link href="/privacy" className="text-primary hover:underline">
                    Privacy Policy
                  </Link>
                </span>
              </label>
              {fieldErrors.terms && (
                <p className="text-xs text-destructive flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" /> {fieldErrors.terms}
                </p>
              )}

              {/* Submit Button */}
              <Button type="submit" disabled={isLoading} className="w-full btn-primary text-white font-semibold">
                {isLoading ? (
                  <span className="flex items-center gap-2">
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Creating account...
                  </span>
                ) : (
                  "Sign Up"
                )}
              </Button>

              {/* Login Link */}
              <p className="text-center text-sm text-text-secondary">
                Already have an account?{" "}
                <Link href="/login" className="text-primary hover:underline">
                  Sign in
                </Link>
              </p>
            </form>
          </CardContent>
        </Card>

        {/* Footer */}
        <p className="text-center text-xs text-text-tertiary mt-6">We'll never share your data with anyone</p>
      </div>
    </div>
  )
}
