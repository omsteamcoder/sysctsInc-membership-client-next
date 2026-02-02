"use client";

import Link from "next/link";
import { Mail, Phone, MapPin, Shield, ArrowUpRight, Globe } from "lucide-react";
import { Button } from "../ui/button";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  // Construct Google Maps Link
  const fullAddress = `${process.env.NEXT_PUBLIC_ADDRESS_LINE_1}, ${process.env.NEXT_PUBLIC_ADDRESS_LINE_2}, ${process.env.NEXT_PUBLIC_ADDRESS_LINE_3}, ${process.env.NEXT_PUBLIC_STATE}, ${process.env.NEXT_PUBLIC_COUNTRY} - ${process.env.NEXT_PUBLIC_PIN_CODE}`;
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(fullAddress)}`;

  return (
    <footer className="bg-[#0f172a] text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-6 pt-16 pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 mb-16">
          {/* Brand & Mission - Full width on mobile */}
          <div className="lg:col-span-4 space-y-6">
            <div className="flex items-center gap-3">
              <div className="">
                <img
                  src="/images/sys-logo.jpeg"
                  alt="SYS Logo"
                  className="w-16 h-16 object-contain"
                />
              </div>
              <div>
                <div className="text-2xl font-extrabold tracking-tight text-white">
                  Subha <span className="text-teal-500">Yathra</span>
                </div>
                <div className="text-[10px] uppercase tracking-[0.2em] text-orange-500 font-bold">
                  Services
                </div>
              </div>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
              Empowering members through structured tour management,
              professional crypto literacy (CTS), and strategic trading support.
              A community-first registered service entity.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <div className="flex items-center gap-2 bg-slate-800/50 px-3 py-1.5 rounded-full border border-slate-700">
                <Shield size={14} className="text-indigo-400" />
                <span className="text-[11px] font-medium text-slate-200">
                  Verified Platform
                </span>
              </div>
              <div className="flex items-center gap-2 bg-slate-800/50 px-3 py-1.5 rounded-full border border-slate-700">
                <Globe size={14} className="text-indigo-400" />
                <span className="text-[11px] font-medium text-slate-200">
                  Global Standards
                </span>
              </div>
            </div>
          </div>

          {/* Quick Links - Two columns on mobile */}
          <div className="lg:col-span-4 grid grid-cols-2 gap-6">
            <div>
              <h4 className="text-white font-bold text-xs mb-5 uppercase tracking-widest">
                Expertise
              </h4>
              <ul className="space-y-3">
                {[
                  "Tour Management",
                  "Crypto Training",
                  "Trading Support",
                  "Membership",
                ].map((item) => (
                  <li key={item}>
                    <Link
                      href={`/services/${item.toLowerCase().replace(/\s+/g, "-")}`}
                      className="group flex items-center gap-1 text-sm hover:text-teal-400 transition-colors"
                    >
                      {item}
                      <ArrowUpRight
                        size={12}
                        className="opacity-0 group-hover:opacity-100 transition-all -translate-y-0.5"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold text-xs mb-5 uppercase tracking-widest">
                Company
              </h4>
              <ul className="space-y-3 text-sm">
                <li>
                  <Link
                    href="/about"
                    className="hover:text-teal-400 transition-colors"
                  >
                    About Us
                  </Link>
                </li>
                <li>
                  <Link
                    href="/values"
                    className="hover:text-teal-400 transition-colors"
                  >
                    Business Values
                  </Link>
                </li>
                <li>
                  <Link
                    href="/transparency"
                    className="hover:text-teal-400 transition-colors"
                  >
                    Transparency
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contact"
                    className="hover:text-teal-400 transition-colors"
                  >
                    Support
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Contact & Address - Full width on tablet/desktop */}
          <div className="lg:col-span-4 space-y-6">
            <h4 className="text-white font-bold text-xs mb-5 uppercase tracking-widest">
              Connect With Us
            </h4>

            <div className="space-y-4">
              {/* Dynamic Address Section */}
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 group"
              >
                <div className="bg-slate-800 p-2.5 rounded-lg group-hover:bg-teal-600 transition-colors shrink-0">
                  <MapPin size={18} className="text-white" />
                </div>
                <div className="text-sm">
                  <p className="text-[10px] uppercase font-bold text-slate-500 mb-1">
                    Our Office
                  </p>
                  <p className="text-slate-300 group-hover:text-white transition-colors leading-snug">
                    {process.env.NEXT_PUBLIC_ADDRESS_LINE_1},<br />
                    {process.env.NEXT_PUBLIC_ADDRESS_LINE_2},<br />
                    {process.env.NEXT_PUBLIC_ADDRESS_LINE_3},{" "}
                    {process.env.NEXT_PUBLIC_STATE},<br />
                    {process.env.NEXT_PUBLIC_COUNTRY} -{" "}
                    {process.env.NEXT_PUBLIC_PIN_CODE}
                  </p>
                </div>
              </a>

              <a
                href={`mailto:${process.env.NEXT_PUBLIC_SUPPORT_EMAIL}`}
                className="flex items-start gap-3 group"
              >
                <div className="bg-slate-800 p-2.5 rounded-lg group-hover:bg-indigo-600 transition-colors shrink-0">
                  <Mail size={18} className="text-white" />
                </div>
                <div className="text-sm">
                  <p className="text-[10px] uppercase font-bold text-slate-500 mb-1">
                    Email Us
                  </p>
                  <p className="text-slate-200">
                    {process.env.NEXT_PUBLIC_SUPPORT_EMAIL}
                  </p>
                </div>
              </a>

              <a
                href={`tel:${process.env.NEXT_PUBLIC_SUPPORT_PHONE}`}
                className="flex items-start gap-3 group"
              >
                <div className="bg-slate-800 p-2.5 rounded-lg group-hover:bg-indigo-600 transition-colors shrink-0">
                  <Phone size={18} className="text-white" />
                </div>
                <div className="text-sm">
                  <p className="text-[10px] uppercase font-bold text-slate-500 mb-1">
                    Call Us
                  </p>
                  <p className="text-slate-200">
                    {process.env.NEXT_PUBLIC_SUPPORT_PHONE}
                  </p>
                </div>
              </a>
            </div>
          </div>
        </div>

        {/* Disclaimer Box */}
        <div className="bg-gradient-to-br from-slate-900 to-slate-800/50 border border-slate-700/50 rounded-2xl p-6 md:p-8 mb-12">
          <div className="flex flex-col md:flex-row gap-6 items-center">
            <div className="bg-indigo-500/10 p-4 rounded-full hidden md:block">
              <Shield className="text-indigo-400 w-8 h-8" />
            </div>
            <div className="flex-1 text-center md:text-left">
              <h5 className="text-white font-bold mb-2 flex items-center justify-center md:justify-start gap-2">
                <Shield size={16} className="text-indigo-400 md:hidden" />
                Important Service Notice
              </h5>
              <p className="text-slate-400 text-sm leading-relaxed">
                Subha Yathra Services is a professional membership-based
                platform. We are not financial advisors or religious
                institutions. Trading involves significant risk. Services are
                exclusive to registered members adhering to our terms of
                service.
              </p>
            </div>
            <Link href="/legal/disclaimer" className="w-full md:w-auto">
              <Button
                variant="outline"
                className="w-full border-slate-600 hover:bg-slate-700 text-white whitespace-nowrap"
              >
                Read Risk Disclosure
              </Button>
            </Link>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-800/60 pt-10 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-center md:text-left order-2 md:order-1">
            <p className="text-[11px] text-slate-500 font-semibold tracking-wider uppercase mb-3">
              © {currentYear} Subha Yathra Services. All rights reserved.
            </p>
            <div className="flex flex-wrap justify-center md:justify-start gap-x-6 gap-y-2 text-[11px] text-slate-400 uppercase font-bold">
              <Link
                href="/legal/privacy"
                className="hover:text-teal-400 transition-colors"
              >
                Privacy
              </Link>
              <Link
                href="/legal/terms"
                className="hover:text-teal-400 transition-colors"
              >
                Terms
              </Link>
              <Link
                href="/legal/refund"
                className="hover:text-teal-400 transition-colors"
              >
                Refunds
              </Link>
            </div>
          </div>

          <div className="flex flex-col items-center md:items-end order-1 md:order-2">
            <p className="text-teal-400 text-xs font-black italic tracking-widest uppercase">
              "Together & Alongwith"
            </p>
            <p className="text-[10px] text-slate-500 mt-2 text-center md:text-right">
              Powered by{" "}
              <a
                href="https://orangemegasoftware.com"
                className="text-slate-300 hover:text-white underline underline-offset-4 decoration-teal-500/50"
              >
                Orange Mega Software
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
