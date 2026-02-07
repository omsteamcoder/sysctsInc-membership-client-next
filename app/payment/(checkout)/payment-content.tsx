"use client"

import { useEffect, useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { useToast } from "@/hooks/use-toast"

export default function PaymentContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { toast } = useToast()
  const [loading, setLoading] = useState(false)
  const [orderId, setOrderId] = useState("")
  const service = searchParams.get("service") || "membership"
  const amount = service === "membership" ? 1000 : 2000

  const userId = typeof window !== "undefined" ? localStorage.getItem("userId") || "" : ""
  const token = typeof window !== "undefined" ? localStorage.getItem("auth_token") || "" : ""

  useEffect(() => {
    if (!token) {
      router.push("/login")
    }
  }, [token, router])

  const handleCreateOrder = async () => {
    setLoading(true)
    try {
      const response = await fetch("/api/payment/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, amount, service }),
      })

      const data = await response.json()

      if (!response.ok) {
        toast({
          title: "Error",
          description: data.error || "Failed to create order",
          variant: "destructive",
        })
        return
      }

      setOrderId(data.orderId)

      // In production: Initialize Razorpay checkout
      // For demo: mock payment verification
      setTimeout(() => handlePaymentSuccess(data.orderId), 1500)

      toast({
        title: "Order Created",
        description: "Initializing payment gateway...",
      })
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to create order",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  const handlePaymentSuccess = async (order: string) => {
    try {
      const response = await fetch("/api/payment/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId,
          orderId: order,
          paymentId: `pay_${Date.now()}`,
          service,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        toast({
          title: "Error",
          description: "Payment verification failed",
          variant: "destructive",
        })
        return
      }

      toast({
        title: "Success",
        description: "Payment completed successfully!",
      })

      setTimeout(() => router.push("/dashboard"), 1500)
    } catch (error) {
      toast({
        title: "Error",
        description: "Payment verification failed",
        variant: "destructive",
      })
    }
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="mb-8">
          <Link href="/" className="text-primary hover:text-primary/80 transition-colors text-sm">
            ← Back to Home
          </Link>
        </div>

        <Card className="card-premium p-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold gradient-heading mb-2">Complete Your Payment</h1>
            <p className="text-muted-foreground">Secure payment via Razorpay</p>
          </div>

          <div className="bg-card border border-primary/20 rounded-lg p-6 mb-8">
            <div className="flex justify-between items-center mb-4 pb-4 border-b border-border">
              <span className="text-muted-foreground">Service:</span>
              <span className="font-semibold capitalize text-primary">{service}</span>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">Amount:</span>
              <span className="text-4xl font-bold text-primary">₹{amount}</span>
            </div>
          </div>

          <div className="mb-6 p-4 bg-secondary/10 border border-secondary/30 rounded-lg">
            <p className="text-sm text-foreground">
              <span className="font-semibold">Accepted Payment Methods:</span>
            </p>
            <p className="text-sm text-muted-foreground mt-2">PhonePe, Google Pay, UPI, Credit/Debit Cards</p>
          </div>

          {!orderId ? (
            <Button
              onClick={handleCreateOrder}
              disabled={loading}
              className="w-full bg-primary text-primary-foreground hover:bg-primary/90 mb-4"
            >
              {loading ? "Processing..." : "Proceed to Payment"}
            </Button>
          ) : (
            <div className="text-center py-6">
              <div className="text-4xl mb-4">✓</div>
              <p className="text-foreground mb-2">Processing your payment...</p>
              <p className="text-sm text-muted-foreground">Order ID: {orderId}</p>
            </div>
          )}

          <Button variant="outline" className="w-full bg-transparent" onClick={() => router.push("/dashboard")}>
            Back to Dashboard
          </Button>
        </Card>

        <div className="mt-8 text-center text-sm text-muted-foreground">
          <p>Your payment is secured with Razorpay's encryption technology</p>
        </div>
      </div>
    </div>
  )
}
