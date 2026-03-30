"use client"

import type React from "react"
import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { useToast } from "@/hooks/use-toast"
import { api } from "@/lib/api" // ✅ IMPORTANT

export default function ForgotPasswordPage() {
  const { toast } = useToast()
  const [loading, setLoading] = useState(false)
  const [email, setEmail] = useState("")
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      // ✅ REAL API CALL (no hardcoding, using your api client)
      await api.auth.forgotPassword(email)

      toast({
        title: "Success",
        description: "Password reset link has been sent to your email",
      })

      setSubmitted(true)
    } catch (error: any) {
      console.error("Forgot password error:", error)

      toast({
        title: "Error",
        description: error.message || "Failed to send reset link",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="mb-8">
          <Link
            href="/login"
            className="text-primary hover:text-primary/80 transition-colors text-sm"
          >
            ← Back to Login
          </Link>
        </div>

        <Card className="card-premium p-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold gradient-heading mb-2">
              Reset Password
            </h1>
            <p className="text-muted-foreground">
              Enter your email to receive a reset link
            </p>
          </div>

          {!submitted ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-sm font-medium text-foreground mb-1 block">
                  Email Address
                </label>
                <Input
                  type="email"
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="bg-input border-border"
                />
              </div>

              <Button
                type="submit"
                disabled={loading}
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
              >
                {loading ? "Sending..." : "Send Reset Link"}
              </Button>
            </form>
          ) : (
            <div className="text-center py-4">
              <div className="text-4xl mb-4">✓</div>
              <p className="text-foreground mb-4">
                Check your email for the password reset link
              </p>
              <Link href="/login">
                <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                  Back to Login
                </Button>
              </Link>
            </div>
          )}
        </Card>
      </div>
    </div>
  )
}