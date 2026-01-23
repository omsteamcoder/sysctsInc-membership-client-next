"use client";

import HeroSection from "@/components/home/hero-section";
import AboutSection from "@/components/home/about-section";
import ServicesSection from "@/components/home/services-section";
import DestinationsSection from "@/components/home/destinations-section";
import ValueProposition from "@/components/home/value-proposition";
import MembershipCTA from "@/components/home/membership-cta";
import BlogSection from "@/components/home/blog-section";
import StatsSection from "@/components/home/stats-section";

export default function Home() {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <StatsSection />
      <AboutSection />
      <ServicesSection />
      <DestinationsSection />
      <ValueProposition />
      <BlogSection />
      <MembershipCTA />
    </div>
  );
}