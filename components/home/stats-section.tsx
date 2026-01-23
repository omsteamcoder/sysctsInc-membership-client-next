"use client";

import { useState, useEffect } from "react";
import { Users, MapPin, Car, Trophy, Star } from "lucide-react";

export default function StatsSection() {
  const [stats, setStats] = useState([
    { icon: <MapPin />, value: "50+", label: "Tour Destinations", color: "text-primary" },
    { icon: <Car />, value: "24/7", label: "Transport Service", color: "text-secondary" },
    { icon: <Users />, value: "1000+", label: "Happy Travelers", color: "text-accent" },
    { icon: <Trophy />, value: "4.9", label: "Customer Rating", color: "text-success" },
    { icon: <Star />, value: "15+", label: "Years Experience", color: "text-warning" },
  ]);

  return (
    <section className="py-12 bg-gradient-to-r from-card to-background border-y border-border">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="text-center p-6 rounded-xl bg-card/50 backdrop-blur-sm border border-border hover:border-primary/30 transition-colors"
            >
              <div className={`${stat.color} mb-3 flex justify-center`}>
                <div className="size-12 bg-primary/10 rounded-full flex items-center justify-center">
                  {stat.icon}
                </div>
              </div>
              <div className="text-2xl md:text-3xl font-bold mb-1">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}