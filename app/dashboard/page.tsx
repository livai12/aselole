"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { isAuthenticated, getToken, removeToken } from "@/lib/api"
import { Button } from "@/components/ui/button"
import { LogOut } from "lucide-react"

export default function Dashboard() {
  const router = useRouter()

  useEffect(() => {
    if (!isAuthenticated()) {
      router.push("/login")
    }
  }, [router])

  const handleLogout = () => {
    removeToken()
    router.push("/login")
  }

  const token = getToken()

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <nav className="bg-black/30 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold gradient-text">Library Catalog</h1>
          <Button onClick={handleLogout} variant="outline" className="flex items-center gap-2 bg-transparent">
            <LogOut className="w-4 h-4" />
            Logout
          </Button>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="glass border-white/10 rounded-lg p-8">
          <h2 className="text-xl font-semibold text-foreground mb-4">Welcome to Library Catalog</h2>
          <p className="text-text-secondary mb-4">You are successfully logged in!</p>

          <div className="bg-white/5 border border-white/10 rounded-lg p-4 mb-6">
            <p className="text-sm text-text-tertiary">Token (for debugging):</p>
            <p className="text-xs font-mono text-text-secondary break-all mt-2">{token}</p>
          </div>

          <p className="text-text-secondary text-sm">
            This is a placeholder dashboard. You can replace this with your book catalog, transactions, and other
            features.
          </p>
        </div>
      </main>
    </div>
  )
}
