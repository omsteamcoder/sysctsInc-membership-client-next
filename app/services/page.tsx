"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

export default function ServicesPage() {
  const services = [
    {
      id: "tour-packages",
      title: "Tour Packages",
      icon: "✈️",
      description: "Organized travel experiences to meaningful destinations for our member community",
      details: [
        "Curated destination selection based on member interests",
        "Professional travel coordination and logistics support",
        "Group travel arrangements for members",
        "Transparent pricing and complete itinerary details",
      ],
      packages: [
        { name: "Gold Package", price: "₹25,000", duration: "5 days", focus: "Regional destinations" },
        { name: "Platinum Package", price: "₹50,000", duration: "10 days", focus: "Extended experiences" },
        { name: "Diamond Package", price: "₹100,000", duration: "15 days", focus: "Premium destinations" },
      ],
    },
    {
      id: "membership",
      title: "Membership Services",
      icon: "👥",
      description: "Professional membership model providing access to exclusive services and community benefits",
      details: [
        "One-time membership fee structure (₹1,000)",
        "Access to all platform services and opportunities",
        "Member-only community and networking",
        "Priority support and dedicated assistance",
      ],
      tiers: [
        { name: "Standard Member", price: "₹1,000", annual: false, benefits: "Basic access to all services" },
        { name: "Premium Member", price: "₹5,000", annual: true, benefits: "Enhanced support and priority access" },
        { name: "Elite Member", price: "₹10,000", annual: true, benefits: "Dedicated support and exclusive events" },
      ],
    },
    {
      id: "crypto-training",
      title: "Crypto Training Service (CTS)",
      icon: "📚",
      description: "Professional education program in cryptocurrency and blockchain technology for members",
      details: [
        "Structured curriculum from beginner to advanced levels",
        "Live webinars and interactive learning sessions",
        "One-on-one mentoring with experienced trainers",
        "Practical wallet and exchange guidance",
      ],
      modules: [
        { name: "Fundamentals", level: "Beginner", duration: "2 weeks", focus: "Blockchain basics and crypto intro" },
        {
          name: "Intermediate Trading",
          level: "Intermediate",
          duration: "4 weeks",
          focus: "Trading strategies and analysis",
        },
        {
          name: "Advanced Strategies",
          level: "Advanced",
          duration: "6 weeks",
          focus: "Portfolio management and risk control",
        },
      ],
    },
    {
      id: "crypto-trading",
      title: "Crypto Trading (BSC)",
      icon: "📈",
      description: "Trading support and resources on the Binance Smart Chain ecosystem for member traders",
      details: [
        "Real-time market analysis and insights",
        "Trading signal recommendations and analysis",
        "Risk management guidance and tools",
        "Portfolio tracking and performance analytics",
      ],
      tools: [
        { name: "Market Analysis", access: "24/7 access to live data" },
        { name: "Trading Signals", frequency: "Daily recommendations" },
        { name: "Support Team", availability: "Business hours assistance" },
      ],
    },
  ]

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-background/80 backdrop-blur-md border-b border-border z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link href="/" className="font-bold text-lg text-primary">
            Subha Yathra
          </Link>
          <div className="hidden md:flex items-center gap-8">
            <Link href="/services" className="text-sm hover:text-primary transition-colors">
              Services
            </Link>
            <Link href="/about" className="text-sm hover:text-primary transition-colors">
              About
            </Link>
            <Link href="/blogs" className="text-sm hover:text-primary transition-colors">
              Insights
            </Link>
            <Link href="/contact" className="text-sm hover:text-primary transition-colors">
              Contact
            </Link>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/login">
              <Button variant="outline" size="sm">
                Login
              </Button>
            </Link>
            <Link href="/register">
              <Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90">
                Register
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Header */}
      <section className="pt-32 pb-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-black to-black/50">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-4 gradient-heading">Our Services</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Professional services in travel coordination, membership benefits, cryptocurrency education, and trading
            support
          </p>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
        <div className="max-w-7xl mx-auto space-y-24">
          {services.map((service, index) => (
            <div
              key={service.id}
              className={`flex flex-col ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"} gap-12 items-center`}
            >
              {/* Content */}
              <div className="flex-1">
                <div className="text-5xl mb-4">{service.icon}</div>
                <h2 className="text-4xl font-bold mb-4 text-primary">{service.title}</h2>
                <p className="text-lg text-muted-foreground mb-6">{service.description}</p>

                <div className="mb-8">
                  <h3 className="text-lg font-semibold text-secondary mb-4">What's Included:</h3>
                  <ul className="space-y-2">
                    {service.details.map((detail, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <span className="text-primary font-bold mt-1">▸</span>
                        <span className="text-muted-foreground">{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link href="/register">
                  <Button className="bg-primary text-primary-foreground hover:bg-primary/90">Learn More</Button>
                </Link>
              </div>

              {/* Pricing/Info Box */}
              <div className="flex-1">
                <Card className="card-premium p-8">
                  {service.packages && (
                    <div className="space-y-4">
                      <h3 className="text-xl font-bold text-primary mb-6">Available Packages</h3>
                      {service.packages.map((pkg, i) => (
                        <div key={i} className="border-b border-border last:border-0 pb-4 last:pb-0">
                          <div className="flex justify-between items-start mb-2">
                            <div>
                              <span className="font-semibold block">{pkg.name}</span>
                              <span className="text-xs text-muted-foreground">{pkg.focus}</span>
                            </div>
                            <span className="text-primary font-bold">{pkg.price}</span>
                          </div>
                          <p className="text-sm text-muted-foreground">{pkg.duration}</p>
                        </div>
                      ))}
                    </div>
                  )}

                  {service.tiers && (
                    <div className="space-y-4">
                      <h3 className="text-xl font-bold text-primary mb-6">Membership Tiers</h3>
                      {service.tiers.map((tier, i) => (
                        <div key={i} className="border-b border-border last:border-0 pb-4 last:pb-0">
                          <div className="flex justify-between items-start mb-2">
                            <div>
                              <span className="font-semibold block">{tier.name}</span>
                              <span className="text-xs text-muted-foreground">{tier.benefits}</span>
                            </div>
                            <span className="text-secondary font-bold">{tier.price}</span>
                          </div>
                          <p className="text-sm text-muted-foreground">{tier.annual ? "Annual" : "One-time"}</p>
                        </div>
                      ))}
                    </div>
                  )}

                  {service.modules && (
                    <div className="space-y-4">
                      <h3 className="text-xl font-bold text-primary mb-6">Training Programs</h3>
                      {service.modules.map((module, i) => (
                        <div key={i} className="border-b border-border last:border-0 pb-4 last:pb-0">
                          <div className="flex justify-between items-start mb-2">
                            <div>
                              <span className="font-semibold block">{module.name}</span>
                              <span className="text-xs text-muted-foreground">{module.focus}</span>
                            </div>
                            <span className="text-accent text-sm font-bold">{module.level}</span>
                          </div>
                          <p className="text-sm text-muted-foreground">{module.duration}</p>
                        </div>
                      ))}
                    </div>
                  )}

                  {service.tools && (
                    <div className="space-y-4">
                      <h3 className="text-xl font-bold text-primary mb-6">Available Tools</h3>
                      {service.tools.map((tool, i) => (
                        <div key={i} className="border-b border-border last:border-0 pb-4 last:pb-0">
                          <div className="flex justify-between items-start">
                            <span className="font-semibold">{tool.name}</span>
                            <span className="text-accent text-sm font-bold">
                              {tool.access || tool.frequency || tool.availability}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </Card>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Important Disclosure */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-accent/20 to-accent/10 border-y border-accent/20">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-primary mb-6">Member Responsibility</h2>
          <div className="space-y-4 text-muted-foreground">
            <p>
              Subha Yathra Services provides educational resources and trading tools as part of our membership services.
              Members are responsible for:
            </p>
            <ul className="list-disc list-inside space-y-2 text-sm">
              <li>Understanding the risks associated with cryptocurrency and trading</li>
              <li>Making independent investment decisions based on their risk tolerance</li>
              <li>Securing their own wallets and exchange accounts</li>
              <li>Verifying all trading information independently</li>
            </ul>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-accent to-accent/80 text-accent-foreground">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Access Our Services?</h2>
          <p className="text-lg mb-8 text-accent-foreground/90">
            Register as a member to unlock travel packages, crypto education, and trading support
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/register">
              <Button
                size="lg"
                variant="outline"
                className="border-accent-foreground text-accent-foreground hover:bg-accent-foreground/10 bg-transparent"
              >
                Become a Member
              </Button>
            </Link>
            <Link href="/contact">
              <Button
                size="lg"
                variant="outline"
                className="border-accent-foreground text-accent-foreground hover:bg-accent-foreground/10 bg-transparent"
              >
                Ask Questions
              </Button>
            </Link>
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
                    Insights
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
