"use client";

import { ShieldCheck, Plane, Briefcase, Users, Target, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function HeroSection() {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden bg-gradient-to-b from-background via-card/50 to-background">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-grid-white/10 [mask-image:linear-gradient(to_bottom,white,transparent)]" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-3xl" />
      
      <div className="relative max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
        <div className="z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary font-medium mb-6">
            <ShieldCheck size={16} /> TRUSTED SERVICE PROVIDER
          </div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6 leading-tight">
            Journey Through
            <br />
            <span className="text-primary">Spiritual & Professional</span>
            <br />
            Excellence
          </h1>
          <p className="text-lg text-muted-foreground mb-8 max-w-xl leading-relaxed">
            Subha Yathra Services offers premium spiritual tours, comprehensive career growth programs, 
            and innovative digital platforms. Experience meaningful journeys while building sustainable futures.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button size="lg" className="h-14 px-8 bg-primary hover:bg-primary/90 rounded-xl font-bold">
              Explore Tours <ArrowRight className="ml-2 size-4" />
            </Button>
            <Button size="lg" variant="outline" className="h-14 px-8 border-border text-foreground hover:bg-card">
              View Career Opportunities
            </Button>
          </div>
        </div>
        
        <div className="relative">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4 pt-12">
              <div className="bg-card p-6 rounded-2xl border border-border hover:border-primary/50 transition-all group">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <Plane className="text-primary size-6" />
                </div>
                <h4 className="font-bold mb-2">Tour Packages</h4>
                <p className="text-sm text-muted-foreground">Spiritual, Cultural & Custom tours</p>
              </div>
              <div className="bg-card p-6 rounded-2xl border border-border hover:border-primary/50 transition-all group">
                <div className="w-12 h-12 bg-secondary/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-secondary/20 transition-colors">
                  <Briefcase className="text-secondary size-6" />
                </div>
                <h4 className="font-bold mb-2">Career Portal</h4>
                <p className="text-sm text-muted-foreground">Income programs & business growth</p>
              </div>
            </div>
            <div className="space-y-4">
              <div className="bg-card p-6 rounded-2xl border border-border hover:border-primary/50 transition-all group">
                <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                  <Users className="text-accent size-6" />
                </div>
                <h4 className="font-bold mb-2">Transport</h4>
                <p className="text-sm text-muted-foreground">Taxi services & vehicle rentals</p>
              </div>
              <div className="bg-gradient-to-br from-primary to-secondary p-6 rounded-2xl text-white">
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mb-4">
                  <Target className="size-6" />
                </div>
                <h4 className="font-bold mb-2">Digital Platforms</h4>
                <p className="text-sm text-white/90">BoosterAI, Crypto Training & more</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}