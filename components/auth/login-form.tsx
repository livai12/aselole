"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import FormInput from "./form-input"
import FormButton from "./form-button"
import ErrorMessage from "./error-message"
import SuccessMessage from "./success-message"

interface LoginFormProps {
  onSwitchToRegister: () => void
}

export default function LoginForm({ onSwitchToRegister }: LoginFormProps) {
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [validationErrors, setValidationErrors] = useState<{ [key: string]: string }>({})

  const validateForm = () => {
    const errors: { [key: string]: string } = {}

    if (!email.trim()) {
      errors.email = "Email is required"
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errors.email = "Please enter a valid email"
    }

    if (!password) {
      errors.password = "Password is required"
    } else if (password.length < 6) {
      errors.password = "Password must be at least 6 characters"
    }

    setValidationErrors(errors)
    return Object.keys(errors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setSuccess("")

    if (!validateForm()) return

    setIsLoading(true)

    try {
      const response = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || "Login failed")
      }

      // Store token
      localStorage.setItem("token", data.token)
      localStorage.setItem("email", email)

      setSuccess("Login successful! Redirecting...")

      setTimeout(() => {
        router.push("/dashboard")
      }, 1500)
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <h2 className="text-2xl font-bold text-white mb-2">Welcome Back</h2>
        <p className="text-gray-400 text-sm">Sign in to access your library</p>
      </div>

      {error && <ErrorMessage message={error} />}
      {success && <SuccessMessage message={success} />}

      <FormInput
        label="Email Address"
        type="email"
        placeholder="you@example.com"
        value={email}
        onChange={(e) => {
          setEmail(e.target.value)
          if (validationErrors.email) {
            setValidationErrors({ ...validationErrors, email: "" })
          }
        }}
        error={validationErrors.email}
        icon="✉️"
      />

      <FormInput
        label="Password"
        type="password"
        placeholder="••••••••"
        value={password}
        onChange={(e) => {
          setPassword(e.target.value)
          if (validationErrors.password) {
            setValidationErrors({ ...validationErrors, password: "" })
          }
        }}
        error={validationErrors.password}
        icon="🔒"
      />

      <div className="flex items-center justify-between text-sm">
        <label className="flex items-center gap-2 cursor-pointer">
          <input type="checkbox" className="w-4 h-4 rounded bg-slate-700 border border-slate-600 cursor-pointer" />
          <span className="text-gray-400">Remember me</span>
        </label>
        <a href="#" className="text-blue-400 hover:text-blue-300 transition-colors">
          Forgot password?
        </a>
      </div>

      <FormButton isLoading={isLoading} text="Sign In" />

      <div className="relative mt-6">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-gray-600"></div>
        </div>
        <div className="relative flex justify-center text-sm">
          <span className="px-2 bg-slate-800/80 text-gray-400">Or continue with</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 mt-4">
        <button
          type="button"
          className="py-2 px-4 rounded-lg border border-gray-600 hover:border-gray-500 text-gray-300 hover:text-white transition-all flex items-center justify-center gap-2"
        >
          <span>🔵</span> Google
        </button>
        <button
          type="button"
          className="py-2 px-4 rounded-lg border border-gray-600 hover:border-gray-500 text-gray-300 hover:text-white transition-all flex items-center justify-center gap-2"
        >
          <span>⚫</span> GitHub
        </button>
      </div>
    </form>
  )
}
