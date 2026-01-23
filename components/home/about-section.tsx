import { Card } from "@/components/ui/card"

export default function AboutSection() {
  return (
    <section className="py-24 bg-white border-y border-slate-100">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-indigo-600 font-bold tracking-widest uppercase text-sm mb-4">
          Your Complete Travel & Business Partner
        </h2>
        <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-8">
          Travel Services Meets Business Opportunity
        </h3>
        
        <Card className="p-8 border-slate-200 shadow-sm text-left">
          <div className="space-y-6 text-lg text-slate-600 leading-relaxed">
            <p>
              <strong>Subha Yathra Services (SYS)</strong> is a comprehensive platform offering professional travel services combined with business growth opportunities. We provide structured services in tourism, career development, and digital business solutions.
            </p>
            
            <p>
              Our name "Subha Yathra" translates to "Good Journey" — representing our commitment to supporting your journeys in travel, career growth, and business development.
            </p>
            
            <div className="bg-slate-50 p-6 rounded-xl border-l-4 border-indigo-500 mt-8">
              <h4 className="font-bold text-slate-900 mb-3">Our Mission:</h4>
              <p className="text-sm">
                To provide exceptional travel experiences while creating sustainable income opportunities through our structured business models and digital platforms.
              </p>
            </div>
            
            <div className="mt-8 pt-8 border-t border-slate-200">
              <h4 className="font-bold text-slate-900 mb-4 text-center">Our Core Service Areas:</h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center p-4 bg-indigo-50 rounded-lg">
                  <div className="font-bold text-indigo-700 mb-2">Tour & Travel</div>
                  <p className="text-xs text-slate-600">Complete travel packages & transport</p>
                </div>
                <div className="text-center p-4 bg-indigo-50 rounded-lg">
                  <div className="font-bold text-indigo-700 mb-2">Career Portal</div>
                  <p className="text-xs text-slate-600">Business opportunities & income programs</p>
                </div>
                <div className="text-center p-4 bg-indigo-50 rounded-lg">
                  <div className="font-bold text-indigo-700 mb-2">Digital Services</div>
                  <p className="text-xs text-slate-600">Crypto training & business platforms</p>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </section>
  )
}