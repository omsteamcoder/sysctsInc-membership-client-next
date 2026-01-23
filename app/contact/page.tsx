"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { useToast } from "@/hooks/use-toast"

export default function ContactPage() {
  const { toast } = useToast()
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    setLoading(true)
    try {
      // Mock submission
      await new Promise((resolve) => setTimeout(resolve, 1000))

      toast({
        title: "Success",
        description: "Your message has been sent. We'll get back to you soon!",
      })

      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
      })
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to send message",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-background text-foreground">

      {/* Header */}
      <section className="pt-32 pb-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-black to-black/50">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-4 gradient-heading">Get In Touch</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We're here to help and answer any question you might have
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {/* Contact Info Cards */}
            <Card className="card-premium p-8">
              <div className="text-4xl mb-4 text-primary">📧</div>
              <h3 className="text-xl font-bold text-primary mb-4">Email</h3>
              <p className="text-muted-foreground">support@subhayathra.com</p>
              <p className="text-sm text-muted-foreground mt-2">We respond within 24 hours</p>
            </Card>

            <Card className="card-premium p-8">
              <div className="text-4xl mb-4 text-secondary">📱</div>
              <h3 className="text-xl font-bold text-secondary mb-4">Phone</h3>
              <p className="text-muted-foreground">+91 XXXX-XXXXX</p>
              <p className="text-sm text-muted-foreground mt-2">Monday - Friday, 9 AM - 6 PM</p>
            </Card>

            <Card className="card-premium p-8">
              <div className="text-4xl mb-4 text-accent">💬</div>
              <h3 className="text-xl font-bold text-accent mb-4">WhatsApp</h3>
              <p className="text-muted-foreground">+91 XXXX-XXXXX</p>
              <p className="text-sm text-muted-foreground mt-2">24/7 community support</p>
            </Card>
          </div>

          {/* Contact Form */}
          <div className="max-w-2xl mx-auto">
            <Card className="card-premium p-8">
              <h2 className="text-2xl font-bold text-primary mb-8">Send Us a Message</h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="text-sm font-medium text-foreground mb-2 block">Your Name</label>
                    <Input
                      type="text"
                      name="name"
                      placeholder="Full Name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="bg-input border-border"
                    />
                  </div>

                  <div>
                    <label className="text-sm font-medium text-foreground mb-2 block">Email Address</label>
                    <Input
                      type="email"
                      name="email"
                      placeholder="your@email.com"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="bg-input border-border"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">Phone Number</label>
                  <Input
                    type="tel"
                    name="phone"
                    placeholder="+91 XXXXX XXXXX"
                    value={formData.phone}
                    onChange={handleChange}
                    className="bg-input border-border"
                  />
                </div>

                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">Subject</label>
                  <Input
                    type="text"
                    name="subject"
                    placeholder="How can we help?"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="bg-input border-border"
                  />
                </div>

                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">Message</label>
                  <textarea
                    name="message"
                    placeholder="Your message here..."
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full px-3 py-2 bg-input border border-border rounded-md text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  {loading ? "Sending..." : "Send Message"}
                </Button>
              </form>
            </Card>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-accent/10 to-secondary/10 border-y border-border">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-primary mb-12">Frequently Asked Questions</h2>

          <div className="space-y-6">
            {[
              {
                q: "What is the membership fee?",
                a: "The mandatory membership fee is ₹1000, which grants you access to all premium services and community benefits.",
              },
              {
                q: "How do I verify my email during registration?",
                a: "During registration, an OTP will be sent to your email. Enter this OTP to verify your email and complete registration.",
              },
              {
                q: "What payment methods are accepted?",
                a: "We accept all major payment methods including PhonePe, Google Pay, UPI, and credit/debit cards through Razorpay.",
              },
              {
                q: "Can I cancel my membership?",
                a: "Membership policies are outlined in our terms of service. Please contact our support team for cancellation requests.",
              },
            ].map((faq, index) => (
              <Card key={index} className="card-premium p-6">
                <h3 className="font-bold text-primary mb-2">{faq.q}</h3>
                <p className="text-muted-foreground text-sm">{faq.a}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-accent text-accent-foreground py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="font-bold mb-4">Subha Yathra</h3>
              <p className="text-sm text-accent-foreground/80">Together & Alongwith</p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link href="/" className="text-accent-foreground/80 hover:text-accent-foreground">
                    Home
                  </Link>
                </li>
                <li>
                  <Link href="/services" className="text-accent-foreground/80 hover:text-accent-foreground">
                    Services
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="text-accent-foreground/80 hover:text-accent-foreground">
                    About
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Support</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link href="/contact" className="text-accent-foreground/80 hover:text-accent-foreground">
                    Contact
                  </Link>
                </li>
                <li>
                  <Link href="/blogs" className="text-accent-foreground/80 hover:text-accent-foreground">
                    Blog
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Contact</h4>
              <p className="text-sm text-accent-foreground/80">Email: support@subhayathra.com</p>
              <p className="text-sm text-accent-foreground/80">Phone: +91 XXXX-XXXXX</p>
            </div>
          </div>
          <div className="border-t border-accent-foreground/20 pt-8 text-center text-sm text-accent-foreground/80">
            <p>&copy; 2026 Subha Yathra Services. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
