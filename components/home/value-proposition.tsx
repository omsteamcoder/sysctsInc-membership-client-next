import { Globe, ShieldCheck, Users, DollarSign, Car, Cpu } from "lucide-react"

export default function ValueProposition() {
  const values = [
    {
      icon: <Globe size={32} />,
      title: "Complete Travel Solutions",
      description: "From spiritual tours to honeymoon packages and local transport - all your travel needs in one place."
    },
    {
      icon: <DollarSign size={32} />,
      title: "Income Opportunities",
      description: "Structured business programs with earning potential through our career portal and digital platforms."
    },
    {
      icon: <Users size={32} />,
      title: "Community Growth",
      description: "Join a network of travelers and entrepreneurs growing together through our platform."
    },
    {
      icon: <Car size={32} />,
      title: "Reliable Transport",
      description: "Professional taxi services and vehicle rentals with experienced drivers across Coimbatore."
    },
    {
      icon: <Cpu size={32} />,
      title: "Digital Innovation",
      description: "Access to BoosterAI and upcoming crypto training platforms for modern business solutions."
    },
    {
      icon: <ShieldCheck size={32} />,
      title: "Trusted Platform",
      description: "Registered service entity with transparent operations and professional service delivery."
    }
  ]

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">
            Why Choose Subha Yathra Services ?
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            A unique platform combining traditional travel services with modern income opportunities
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {values.map((value, index) => (
            <div key={index} className="bg-slate-50 p-8 rounded-2xl border border-slate-200 hover:border-indigo-200 transition-colors">
              <div className="w-16 h-16 bg-white text-indigo-700 rounded-full flex items-center justify-center mb-6 border border-slate-200">
                {value.icon}
              </div>
              <h4 className="text-xl font-bold mb-3 text-slate-900">{value.title}</h4>
              <p className="text-slate-600 text-sm leading-relaxed">{value.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-50 text-indigo-700 rounded-full text-sm font-semibold">
            <ShieldCheck size={16} /> Dual Benefit Platform
          </div>
          <h3 className="text-2xl font-bold text-slate-900 mt-4 mb-6">
            Travel Experiences + Business Growth
          </h3>
          <div className="max-w-3xl mx-auto bg-white p-6 rounded-xl border border-slate-200">
            <p className="text-slate-600 leading-relaxed">
              <strong>Our Unique Proposition:</strong> We bridge the gap between traditional service industries and 
              modern digital opportunities. While we provide excellent travel and transport services, we also 
              offer structured business programs for those seeking additional income streams. This dual approach 
              allows our members to both enjoy life's journeys and build sustainable futures.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}