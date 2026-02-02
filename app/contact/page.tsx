"use client";

import type React from "react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import {
  Mail,
  Phone,
  MapPin,
  MessageSquare,
  Clock,
  ExternalLink,
} from "lucide-react";

export default function ContactPage() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      toast({
        title: "Message Sent",
        description: "We've received your query and will respond shortly.",
      });
      setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to send message",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-300">
      {/* Hero Header - Uses dynamic gradient for theme compatibility */}
      <section className="relative pt-32 pb-24 px-4 text-center bg-muted/50 border-b border-border">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-5 dark:opacity-20 pointer-events-none"></div>
        <div className="relative max-w-7xl mx-auto z-10">
          <h1 className="text-5xl md:text-7xl font-extrabold mb-6 tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-emerald-600 dark:from-blue-400 dark:to-emerald-400">
            Let's Connect
          </h1>
          <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto">
            Have questions about SYS CTS or SYS ONF? Our dedicated support team
            is ready to assist you.
          </p>
        </div>
      </section>

      {/* Quick Contact Cards */}
      <section className="py-12 px-4 -mt-12 relative z-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Email Card */}
          <a
            href={`mailto:${process.env.NEXT_PUBLIC_SUPPORT_EMAIL}`}
            className="group block"
          >
            <Card className="flex flex-col items-center p-8 border-t-4 border-t-blue-500 shadow-lg bg-card hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 h-full">
              <Mail className="w-10 h-10 text-blue-500 mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="text-lg font-bold mb-2">Email Support</h3>
              Response within 24h
              <span className="flex items-center gap-2 text-xs font-semibold px-3 py-1 bg-blue-500/10 text-blue-600 dark:text-blue-400 rounded-full">
                {process.env.NEXT_PUBLIC_SUPPORT_EMAIL}
                <ExternalLink className="w-3 h-3" />
              </span>
            </Card>
          </a>

          {/* Phone Card */}
          <a
            href={`tel:${process.env.NEXT_PUBLIC_SUPPORT_PHONE}`}
            className="group block"
          >
            <Card className="flex flex-col items-center p-8 border-t-4 border-t-emerald-500 shadow-lg bg-card hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 h-full">
              <Phone className="w-10 h-10 text-emerald-500 mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="text-lg font-bold mb-2">Call Us</h3>9 AM - 6 PM
              (IST)
              <span className="flex items-center gap-2 text-xs font-semibold px-3 py-1 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 rounded-full">
                {process.env.NEXT_PUBLIC_SUPPORT_PHONE}
                <ExternalLink className="w-3 h-3" />
              </span>
            </Card>
          </a>

          {/* WhatsApp Card */}
          <a
            href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\s+/g, "")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="group block"
          >
            <Card className="flex flex-col items-center p-8 border-t-4 border-t-purple-500 shadow-lg bg-card hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 h-full">
              <MessageSquare className="w-10 h-10 text-purple-500 mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="text-lg font-bold mb-2">WhatsApp</h3>
              Quick Chat Support
              <span className="flex items-center gap-2 text-xs font-semibold px-3 py-1 bg-purple-500/10 text-purple-600 dark:text-purple-400 rounded-full">
                {process.env.NEXT_PUBLIC_WHATSAPP_NUMBER}
                <ExternalLink className="w-3 h-3" />
              </span>
            </Card>
          </a>
        </div>
      </section>

      {/* Address and Map Section */}
      <section className="py-20 px-4 bg-muted/30">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-start">
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
                <MapPin className="text-red-500" /> Visit Our Office
              </h2>
              <div className="space-y-4 text-lg">
                <p className="font-semibold text-primary">
                  SYS CTS & SYS ONF Main Support
                </p>
                <address className="text-muted-foreground leading-relaxed not-italic">
                  {process.env.NEXT_PUBLIC_ADDRESS_LINE_1}
                  <br />
                  {process.env.NEXT_PUBLIC_ADDRESS_LINE_2}
                  <br />
                  {process.env.NEXT_PUBLIC_ADDRESS_LINE_3} -{" "}
                  {process.env.NEXT_PUBLIC_PIN_CODE},{" "}
                  {process.env.NEXT_PUBLIC_STATE},{" "}
                  {process.env.NEXT_PUBLIC_COUNTRY}.
                </address>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="flex items-start gap-4 p-4 rounded-lg bg-card border border-border">
                <Clock className="text-blue-500 mt-1" />
                <div>
                  <h4 className="font-bold">Business Hours</h4>
                  <p className="text-sm text-muted-foreground">
                    Mon - Fri: 9:00 - 18:00
                    <br />
                    Sat: 10:00 - 14:00
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-2xl overflow-hidden shadow-2xl border-4 border-card h-[400px]  transition-all duration-500">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.750244463458!2d80.1360544!3d12.9237446!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a525f385a805367%3A0xe2f1839c8742b7a3!2sAgaram%20Main%20Rd%2C%20Selaiyur%2C%20Chennai%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1700000000000"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
            ></iframe>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <div className="max-w-3xl mx-auto px-4">
        <Card className="p-8 mt-16 mb-20 shadow-2xl border border-border bg-card relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-emerald-500"></div>
          <h2 className="text-2xl font-bold text-primary mb-8">
            Send Us a Message
          </h2>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium">Your Name</label>
                <Input
                  name="name"
                  placeholder="Full Name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Email Address</label>
                <Input
                  type="email"
                  name="email"
                  placeholder="your@email.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Phone Number</label>
              <Input
                type="tel"
                name="phone"
                placeholder="+91 XXXXX XXXXX"
                value={formData.phone}
                onChange={handleChange}
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Subject</label>
              <Input
                name="subject"
                placeholder="How can we help?"
                value={formData.subject}
                onChange={handleChange}
                required
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Message</label>
              <textarea
                name="message"
                placeholder="Your message here..."
                value={formData.message}
                onChange={handleChange}
                required
                rows={6}
                className="w-full px-3 py-2 bg-background border border-input rounded-md text-foreground placeholder-muted-foreground focus:ring-2 focus:ring-ring focus:outline-none transition-all"
              />
            </div>

            <Button
              type="submit"
              disabled={loading}
              className="w-full font-bold h-12 text-lg shadow-lg hover:shadow-primary/20 transition-all"
            >
              {loading ? "Sending..." : "Send Message"}
            </Button>
          </form>
        </Card>
      </div>
    </div>
  );
}
