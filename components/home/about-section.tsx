import { Card, CardContent } from "@/components/ui/card";
import { Compass, BarChart3, Globe, ShieldCheck } from "lucide-react";

export default function AboutSection() {
  return (
    <section className="py-24 bg-background overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column: Story & Mission */}
          <div className="space-y-8">
            <div>
              <span className="text-primary font-bold tracking-[0.2em] uppercase text-xs">
                The Journey of SYS
              </span>
              <h2 className="text-4xl md:text-5xl font-bold mt-4 leading-tight">
                Where Heritage Meets <br />
                <span className="gradient-heading">Business Innovation</span>
              </h2>
            </div>

            <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
              <p>
                <strong className="text-foreground">
                  Subha Yathra Services (SYS)
                </strong>{" "}
                is more than a platform—it is a bridge between the physical
                world of travel and the digital world of opportunity.
              </p>
              <p>
                "Subha Yathra" translates to{" "}
                <span className="italic text-primary">"Good Journey"</span>.
                Whether you are seeking spiritual solace in a Tamil Nadu temple
                or building a digital empire, we ensure your path is clear and
                prosperous.
              </p>
            </div>

            {/* Mission "Box" - No longer a heavy border, but a subtle glow */}
            <div className="p-6 rounded-2xl bg-primary/5 border border-primary/10 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-2 opacity-10">
                <ShieldCheck className="w-16 h-16 text-primary" />
              </div>
              <h4 className="font-bold text-foreground mb-2 uppercase text-xs tracking-widest">
                Our Mission
              </h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                To provide exceptional travel experiences while creating
                sustainable income opportunities through structured business
                models and digital platforms.
              </p>
            </div>
          </div>

          {/* Right Column: Interactive Card Grid */}
          <div className="grid sm:grid-cols-2 gap-6 relative">
            {/* Background Decorative Element */}
            <div className="absolute inset-0 bg-primary/5 blur-3xl rounded-full -z-10" />

            <AboutCard
              icon={<Compass className="w-6 h-6" />}
              title="Tour & Travel"
              desc="Sacred packages to ancient temples and global sites."
            />
            <div className="mt-0 sm:mt-8">
              <AboutCard
                icon={<BarChart3 className="w-6 h-6" />}
                title="Career Portal"
                desc="Structured income programs and business growth."
              />
            </div>
            <AboutCard
              icon={<Globe className="w-6 h-6" />}
              title="Digital Solutions"
              desc="Crypto education and advanced business platforms."
            />
            <div className="mt-0 sm:mt-8">
              <AboutCard
                icon={<ShieldCheck className="w-6 h-6" />}
                title="Professionalism"
                desc="A commitment to excellence in every transaction."
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function AboutCard({
  icon,
  title,
  desc,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
}) {
  return (
    <Card className="card-premium border-white/5 hover:border-primary/30 transition-all duration-500 group">
      <CardContent className="p-8">
        <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform duration-300">
          {icon}
        </div>
        <h4 className="text-xl font-bold mb-3 text-foreground">{title}</h4>
        <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
      </CardContent>
    </Card>
  );
}
