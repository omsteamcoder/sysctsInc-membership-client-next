"use client";

import { useState, useEffect } from "react";
import { Landmark, Car, Briefcase, DollarSign, CheckCircle2, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { api ,Package} from "@/lib/api";

export default function ServicesSection() {
  const [packages, setPackages] = useState<Package[]>([]);

  useEffect(() => {
    fetchPackages();
  }, []);

  const fetchPackages = async () => {
    try {
      const data = await api.packages.getAll(true);
      setPackages(data);
    } catch (error) {
      console.error("Error fetching packages:", error);
    }
  };

  const services = [
    {
      icon: <Landmark size={28} />,
      title: "Tour Packages",
      description: "Complete travel solutions including spiritual tours, honeymoon packages, and custom itineraries.",
      features: packages.length > 0 
        ? packages.slice(0, 4).map(pkg => pkg.name)
        : ["Spiritual Tours", "Cultural Packages", "Custom Itineraries", "Group Tours"],
      buttonText: packages.length > 0 ? "View All Packages" : "Coming Soon",
      color: "primary" as const,
      count: packages.length
    },
    {
      icon: <Car size={28} />,
      title: "Transport Services",
      description: "Professional taxi services and vehicle rentals with experienced drivers across India.",
      features: ["Car Rentals", "Caravan Services", "Driver Services", "Intercity Travel"],
      buttonText: "Book Transport",
      color: "secondary" as const
    },
    {
      icon: <Briefcase size={28} />,
      title: "Career & Business",
      description: "Structured career opportunities with income programs and business leadership roles.",
      features: ["RBA/RBL Programs", "Monthly Stipends", "Business Leadership", "Growth Support"],
      buttonText: "Explore Careers",
      color: "accent" as const
    },
    {
      icon: <DollarSign size={28} />,
      title: "Digital Platforms",
      description: "Access to BoosterAI business platform and upcoming crypto training services.",
      features: ["BoosterAI Platform", "Crypto Training", "Network Opportunities", "Digital Income"],
      buttonText: "Learn More",
      color: "primary" as const
    }
  ];

  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Our Complete Service Portfolio
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            From memorable travel experiences to sustainable business opportunities
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="border-border hover:border-primary/50 transition-all hover:shadow-xl">
              <CardContent className="p-8">
                <div className="flex items-center justify-between mb-6">
                  <div className={`w-14 h-14 ${getBgColor(service.color)} rounded-xl flex items-center justify-center`}>
                    <div className={`${getTextColor(service.color)}`}>
                      {service.icon}
                    </div>
                  </div>
                  {service.count !== undefined && (
                    <div className="text-sm text-muted-foreground">
                      {service.count} packages
                    </div>
                  )}
                </div>
                
                <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
                <p className="text-muted-foreground text-sm mb-6 leading-relaxed">
                  {service.description}
                </p>
                
                <ul className="space-y-3 mb-8">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-sm font-medium">
                      <CheckCircle2 size={16} className={getTextColor(service.color)} />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <Button className={`w-full ${getButtonColor(service.color)} text-white py-6 font-semibold`}>
                  {service.buttonText}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-16 bg-gradient-to-r from-card to-background p-8 rounded-2xl border border-border">
          <div className="flex items-start gap-4">
            <Users className="text-primary mt-1 flex-shrink-0" size={24} />
            <div>
              <h4 className="font-bold text-lg mb-2">Integrated Platform Benefits</h4>
              <p className="text-muted-foreground text-sm">
                We combine traditional travel services with modern business opportunities. 
                Whether you're looking for a spiritual journey or seeking sustainable income streams, 
                our integrated platform offers both. Register once to access all services.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function getBgColor(color: string) {
  const classes = {
    primary: "bg-primary/10",
    secondary: "bg-secondary/10",
    accent: "bg-accent/10"
  };
  return classes[color as keyof typeof classes] || classes.primary;
}

function getTextColor(color: string) {
  const classes = {
    primary: "text-primary",
    secondary: "text-secondary",
    accent: "text-accent"
  };
  return classes[color as keyof typeof classes] || classes.primary;
}

function getButtonColor(color: string) {
  const classes = {
    primary: "bg-primary hover:bg-primary/90",
    secondary: "bg-secondary hover:bg-secondary/90",
    accent: "bg-accent hover:bg-accent/90"
  };
  return classes[color as keyof typeof classes] || classes.primary;
}