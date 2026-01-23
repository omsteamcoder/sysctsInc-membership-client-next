"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
 
      {/* Header */}
      <section className="pt-32 pb-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background to-background/50">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-4 gradient-heading">About Subha Yathra Services</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A professional membership-based platform offering travel experiences, crypto education, and trading
            opportunities
          </p>
        </div>
      </section>

      {/* Company Overview */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-background">
        <div className="max-w-4xl mx-auto">
          <Card className="card-premium p-8 mb-8">
            <h2 className="text-3xl font-bold text-primary mb-6">Who We Are</h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-4">
              Subha Yathra Services is a professional membership platform designed to provide curated travel
              experiences, cryptocurrency education, and trading opportunities. We serve as a trusted intermediary
              connecting our members with verified service providers and educational resources.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed mb-4">
              While we embrace values of trust, transparency, and community support, Subha Yathra Services operates as a
              business platform focused on delivering practical services and opportunities to our membership base.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Our approach combines professional standards with a commitment to long-term member relationships and
              customer satisfaction.
            </p>
          </Card>

          {/* Vision and Mission */}
          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <Card className="card-premium p-8">
              <div className="w-12 h-12 bg-gradient-to-br from-primary to-primary/60 rounded-lg mb-4 flex items-center justify-center">
                <span className="text-xl font-bold text-white">🎯</span>
              </div>
              <h3 className="text-2xl font-bold text-primary mb-4">Our Mission</h3>
              <p className="text-muted-foreground">
                To provide transparent, professional services in travel coordination, cryptocurrency education, and
                trading support through a trustworthy membership model.
              </p>
            </Card>

            <Card className="card-premium p-8">
              <div className="w-12 h-12 bg-gradient-to-br from-secondary to-secondary/60 rounded-lg mb-4 flex items-center justify-center">
                <span className="text-xl font-bold text-white">🚀</span>
              </div>
              <h3 className="text-2xl font-bold text-secondary mb-4">Our Vision</h3>
              <p className="text-muted-foreground">
                To become the leading membership platform connecting individuals with verified travel experiences,
                professional crypto education, and emerging financial opportunities.
              </p>
            </Card>
          </div>

          {/* Core Values */}
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-primary mb-8 text-center">Our Operating Principles</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  title: "Trust & Transparency",
                  description: "Complete honesty about services, pricing, and member responsibilities",
                },
                {
                  title: "Professional Standards",
                  description: "Verified credentials, clear processes, and accountability in all operations",
                },
                {
                  title: "Member Focus",
                  description: "Consistent delivery of promised services and responsive support",
                },
                {
                  title: "Financial Clarity",
                  description: "Clear communication about fees, returns, and financial opportunities",
                },
                {
                  title: "Risk Awareness",
                  description: "Transparent disclosure of risks associated with crypto and trading services",
                },
                {
                  title: "Community Support",
                  description: "A collaborative environment where members can learn and grow together",
                },
              ].map((value, index) => (
                <Card key={index} className="card-premium p-6">
                  <h4 className="text-lg font-bold text-primary mb-2">{value.title}</h4>
                  <p className="text-sm text-muted-foreground">{value.description}</p>
                </Card>
              ))}
            </div>
          </div>

          {/* Tagline */}
          <Card className="card-premium p-8 bg-gradient-to-r from-primary/10 to-secondary/10 border-primary/20">
            <p className="text-2xl font-bold text-center text-primary mb-2">Together & Alongwith</p>
            <p className="text-center text-muted-foreground">
              Our guiding principle represents our commitment to member community—a collaborative platform where
              individuals access services together and support each other's growth.
            </p>
          </Card>
        </div>
      </section>

      {/* What We Offer */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-primary/10 to-secondary/10 border-y border-border">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-primary mb-12">Our Service Portfolio</h2>
          <div className="grid md:grid-cols-4 gap-6">
            <Card className="card-premium p-6 border-t-4 border-primary">
              <h3 className="font-bold text-primary mb-2">Travel Packages</h3>
              <p className="text-sm text-muted-foreground">Organized tour experiences for members</p>
            </Card>
            <Card className="card-premium p-6 border-t-4 border-secondary">
              <h3 className="font-bold text-secondary mb-2">Membership Access</h3>
              <p className="text-sm text-muted-foreground">Exclusive member benefits and services</p>
            </Card>
            <Card className="card-premium p-6 border-t-4 border-accent">
              <h3 className="font-bold text-accent mb-2">Crypto Education</h3>
              <p className="text-sm text-muted-foreground">Professional training programs</p>
            </Card>
            <Card className="card-premium p-6 border-t-4 border-primary">
              <h3 className="font-bold text-primary mb-2">Trading Support</h3>
              <p className="text-sm text-muted-foreground">BSC ecosystem resources</p>
            </Card>
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-accent/10 to-secondary/10 border-y border-border">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-primary mb-12">Our Impact</h2>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { number: "10K+", label: "Active Members" },
              { number: "50+", label: "Successful Tours" },
              { number: "1000+", label: "Trained Traders" },
              { number: "24/7", label: "Community Support" },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <p className="text-4xl font-bold text-primary mb-2">{stat.number}</p>
                <p className="text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-accent to-accent/80 text-accent-foreground">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Interested in Our Services?</h2>
          <p className="text-lg mb-8 text-accent-foreground/90">
            Join our community of members accessing professional services and opportunities
          </p>
          <Link href="/register">
            <Button
              size="lg"
              variant="outline"
              className="border-accent-foreground text-accent-foreground hover:bg-accent-foreground/10 bg-transparent"
            >
              Become a Member
            </Button>
          </Link>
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
