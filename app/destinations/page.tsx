"use client";

import { motion } from "framer-motion";
import { MapPin, ArrowRight, Compass } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const destinations = [
  {
    title: "Thanjavur",
    category: "Heritage",
    image: "/images/thanjavur-big-temple.jpg",
    description:
      "Home to the Brihadisvara Temple, a thousand-year-old engineering marvel built without a foundation.",
    tags: ["Chola Empire", "Architecture", "History"],
  },
  {
    title: "Madurai",
    category: "Spiritual",
    image: "/images/meenakshi-temple.jpg",
    description:
      "The city that never sleeps, centered around the stunning Meenakshi Amman temple complex.",
    tags: ["Culture", "Gopurams", "Tradition"],
  },
  {
    title: "Mahabalipuram",
    category: "Coastal",
    image: "/images/shore-temple.jpg",
    description:
      "Ancient monolithic structures and rock carvings situated against the backdrop of the Bay of Bengal.",
    tags: ["UNESCO", "Rock-Cut", "Beach"],
  },
];
export default function DestinationsPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black/60 z-10" />
          <img
            src="/api/placeholder/1920/1080"
            className="w-full h-full object-cover"
            alt="Hero"
          />
        </div>

        <div className="relative z-20 text-center px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Badge
              variant="outline"
              className="mb-4 border-primary text-primary bg-primary/10"
            >
              <Compass className="w-4 h-4 mr-2" />
              EXPLORE THE WORLD
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Sacred <span className="gradient-heading">Destinations</span>
            </h1>
            <p className="text-gray-300 max-w-2xl mx-auto text-lg">
              Hand-picked locations designed for spiritual growth and
              unforgettable experiences.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Grid */}
      <section className="py-20 px-4 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {destinations.map((loc, idx) => (
            <motion.div
              key={loc.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="group overflow-hidden border-border bg-card hover:border-primary/50 transition-all duration-500">
                <div className="relative aspect-[4/5] overflow-hidden">
                  <img
                    src={loc.image}
                    alt={loc.title}
                    className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-90" />

                  <div className="absolute bottom-0 left-0 p-6 w-full">
                    <Badge className="mb-3 bg-primary text-primary-foreground">
                      {loc.category}
                    </Badge>
                    <h3 className="text-2xl font-bold text-white mb-2 flex items-center">
                      <MapPin className="w-5 h-5 mr-2 text-primary" />
                      {loc.title}
                    </h3>
                    <p className="text-gray-300 text-sm mb-4 line-clamp-2">
                      {loc.description}
                    </p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {loc.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[10px] uppercase tracking-widest text-muted-foreground bg-muted px-2 py-1 rounded"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <Button
                      variant="outline"
                      className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors"
                    >
                      Explore Details <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
