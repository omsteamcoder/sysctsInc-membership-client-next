import Link from "next/link"
import { Button } from "@/components/ui/button"
import { CheckCircle2, Plane, Briefcase, Globe, Users } from "lucide-react"
import { Card } from "@/components/ui/card"

export default function MembershipCTA() {
  const benefits = [
    { icon: <Plane size={20} />, text: "Access to all tour packages" },
    { icon: <Briefcase size={20} />, text: "Career opportunity access" },
    { icon: <Globe size={20} />, text: "Digital platform benefits" },
    { icon: <Users size={20} />, text: "Community support network" },
  ]

  const serviceAccess = [
    "Tour Package Bookings",
    "Transport Service Access",
    "Career Portal Entry",
    "Business Platform Access",
  ]

  return (
    <section className="py-24 px-6 bg-gradient-to-b from-white to-slate-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-6">
            Start Your Journey With Us
          </h2>
          <p className="text-slate-600 text-lg max-w-3xl mx-auto">
            Register once to access all our services - from travel bookings to business opportunities
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Benefits & Features */}
          <Card className="p-8 border-slate-200 shadow-lg rounded-3xl bg-white">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center">
                <Users className="text-indigo-600" size={24} />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-slate-900">Platform Registration Benefits</h3>
                <p className="text-slate-500 text-sm">Access our complete service ecosystem</p>
              </div>
            </div>

            <div className="space-y-4 mb-8">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <CheckCircle2 size={16} className="text-green-600" />
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-indigo-600">{benefit.icon}</span>
                    <span className="text-slate-700 font-medium">{benefit.text}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-slate-50 p-6 rounded-xl mb-8">
              <h4 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                <Plane size={18} /> Service Access Includes:
              </h4>
              <div className="grid grid-cols-2 gap-3">
                {serviceAccess.map((service, index) => (
                  <div key={index} className="flex items-center gap-2 text-sm">
                    <div className="w-2 h-2 bg-indigo-500 rounded-full"></div>
                    <span className="text-slate-600">{service}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-blue-50 border border-blue-100 p-6 rounded-xl">
              <h4 className="font-bold text-blue-900 mb-2 text-sm uppercase tracking-wider">
                Quick Registration Process
              </h4>
              <p className="text-blue-700 text-sm leading-relaxed">
                Complete our simple registration form to get started. Once registered, you'll have immediate 
                access to browse tours, explore career opportunities, and join our community.
              </p>
            </div>
          </Card>

          {/* Registration CTA */}
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-r from-indigo-500/10 to-blue-500/10 blur-3xl rounded-full" />
            <Card className="relative p-8 border-none shadow-2xl bg-gradient-to-br from-slate-900 to-indigo-900 text-white rounded-3xl overflow-hidden">
              {/* Decorative Elements */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -translate-y-16 translate-x-16" />
              <div className="absolute bottom-0 left-0 w-40 h-40 bg-indigo-500/10 rounded-full -translate-x-20 translate-y-20" />
              
              <div className="relative z-10">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full text-sm font-semibold mb-6">
                  <Plane size={14} /> IMMEDIATE ACCESS
                </div>

                <div className="mb-8">
                  <h3 className="text-2xl font-bold mb-4">Ready to Begin?</h3>
                  <p className="text-slate-300 text-sm mb-6">
                    Join thousands who have combined their love for travel with smart business opportunities
                  </p>
                </div>

                <div className="space-y-4 mb-10">
                  <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                    <span className="font-medium">Tour Services</span>
                    <span className="text-green-400 font-bold">✓ Available</span>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                    <span className="font-medium">Career Portal</span>
                    <span className="text-green-400 font-bold">✓ Available</span>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                    <span className="font-medium">Digital Platforms</span>
                    <span className="text-green-400 font-bold">✓ Available</span>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                    <span className="font-medium">Community Access</span>
                    <span className="text-green-400 font-bold">✓ Available</span>
                  </div>
                </div>

                <div className="space-y-4">
                  <Link href="/register">
                    <Button 
                      size="lg" 
                      className="w-full bg-white hover:bg-slate-100 text-slate-900 rounded-xl py-6 font-bold text-lg shadow-xl"
                    >
                      REGISTER NOW
                    </Button>
                  </Link>
                  
                  <Link href="/login">
                    <Button 
                      variant="outline" 
                      className="w-full border-white/30 text-white hover:bg-white/10 rounded-xl py-6"
                    >
                      Already Registered? Login
                    </Button>
                  </Link>
                </div>

                <div className="mt-8 pt-8 border-t border-white/10">
                  <p className="text-slate-300 text-xs text-center">
                    Registration is free. Some services may have separate fees. Tour packages and 
                    business programs have individual pricing.
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="mt-16 grid md:grid-cols-4 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 text-center">
            <div className="text-2xl font-bold text-slate-900 mb-2">50+</div>
            <p className="text-slate-600 text-sm">Tour Destinations</p>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-slate-200 text-center">
            <div className="text-2xl font-bold text-slate-900 mb-2">24/7</div>
            <p className="text-slate-600 text-sm">Transport Service</p>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-slate-200 text-center">
            <div className="text-2xl font-bold text-slate-900 mb-2">1000+</div>
            <p className="text-slate-600 text-sm">Registered Members</p>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-slate-200 text-center">
            <div className="text-2xl font-bold text-slate-900 mb-2">4+</div>
            <p className="text-slate-600 text-sm">Service Categories</p>
          </div>
        </div>
      </div>
    </section>
  )
}