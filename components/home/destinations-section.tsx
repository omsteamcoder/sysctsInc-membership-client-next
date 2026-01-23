"use client";

import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Star } from "lucide-react";

// This would ideally come from your API
const defaultDestinations = [
  { name: "Palani", type: "Spiritual", rating: 4.9 },
  { name: "Thanjavur", type: "Cultural", rating: 4.8 },
  { name: "Sabarimala", type: "Pilgrimage", rating: 4.7 },
  { name: "Tirupati", type: "Spiritual", rating: 4.9 },
  { name: "Kanyakumari", type: "Scenic", rating: 4.6 },
  { name: "Kodaikanal", type: "Hill Station", rating: 4.8 },
  { name: "Kutralam", type: "Waterfalls", rating: 4.5 },
  { name: "Hogenakkal", type: "Nature", rating: 4.4 },
];

export default function DestinationsSection() {
  const [destinations, setDestinations] = useState(defaultDestinations);

  // You can fetch dynamic destinations from your API here
  // useEffect(() => {
  //   // Fetch destinations from API
  // }, []);

  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Popular Tour Destinations</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Explore our most sought-after spiritual and cultural destinations across South India
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {destinations.map((destination, index) => (
            <Card
              key={index}
              className="group border-border bg-card hover:border-primary/50 transition-all duration-300 hover:shadow-xl overflow-hidden"
            >
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <MapPin className="size-5 text-primary" />
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="size-4 text-warning fill-warning" />
                    <span className="text-sm font-medium">{destination.rating}</span>
                  </div>
                </div>
                <h3 className="text-lg font-bold mb-2 group-hover:text-primary transition-colors">
                  {destination.name}
                </h3>
                <div className="flex items-center justify-between">
                  <span className="text-xs px-2 py-1 bg-secondary/10 text-secondary rounded-full">
                    {destination.type}
                  </span>
                  <button className="text-xs text-primary hover:underline">
                    Explore →
                  </button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-muted-foreground">
            Plus many more destinations available. Contact us for custom tour packages.
          </p>
        </div>
      </div>
    </section>
  );
}