import Link from "next/link";
import {
  Mail,
  Phone,
  MapPin,
  Shield,
  ExternalLink,
  ArrowUpRight,
  Globe,
} from "lucide-react";
import { Button } from "../ui/button";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0f172a] text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-6 pt-20 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-20">
          {/* Brand & Mission */}
          <div className="md:col-span-4 space-y-6">
            <div className="flex items-center gap-3">
              <div className="bg-white ">
                <img
                  src="/images/sys-logo.jpeg"
                  alt="SYS Logo"
                  className="w-20 h-20 object-contain"
                />
              </div>
                <div className="">
                  <div className="text-3xl font-extrabold tracking-tight text-gray-400 dark:text-white">
                    Subha
                    <span className="text-teal-600"> Yathra</span>
                  </div>
                  <div className="text-xs uppercase tracking-widest text-orange-500">
                    Services
                  </div>
                </div>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
              Empowering members through structured tour management,
              professional crypto literacy (CTS), and strategic trading support.
              A community-first registered service entity.
            </p>
            <div className="flex items-center gap-4 pt-2">
              <div className="flex items-center gap-2 bg-slate-800/50 px-3 py-1.5 rounded-full border border-slate-700">
                <Shield size={14} className="text-indigo-400" />
                <span className="text-xs font-medium text-slate-200">
                  Verified Platform
                </span>
              </div>
              <div className="flex items-center gap-2 bg-slate-800/50 px-3 py-1.5 rounded-full border border-slate-700">
                <Globe size={14} className="text-indigo-400" />
                <span className="text-xs font-medium text-slate-200">
                  Global Standards
                </span>
              </div>
            </div>
          </div>

          {/* Quick Links Grid */}
          <div className="md:col-span-5 grid grid-cols-2 gap-8">
            <div>
              <h4 className="text-white font-bold text-sm mb-6 uppercase tracking-wider">
                Expertise
              </h4>
              <ul className="space-y-4">
                {[
                  "Tour Management",
                  "Crypto Training",
                  "Trading Support",
                  "Membership",
                ].map((item) => (
                  <li key={item}>
                    <Link
                      href={`/services/${item.toLowerCase().replace(" ", "-")}`}
                      className="group flex items-center gap-1 text-sm hover:text-white transition-colors"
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
              <h4 className="text-white font-bold text-sm mb-6 uppercase tracking-wider">
                Company
              </h4>
              <ul className="space-y-4 text-sm">
                <li>
                  <Link
                    href="/about"
                    className="hover:text-white transition-colors"
                  >
                    About Services
                  </Link>
                </li>
                <li>
                  <Link
                    href="/values"
                    className="hover:text-white transition-colors"
                  >
                    Business Values
                  </Link>
                </li>
                <li>
                  <Link
                    href="/transparency"
                    className="hover:text-white transition-colors"
                  >
                    Service Transparency
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contact"
                    className="hover:text-white transition-colors"
                  >
                    Contact Support
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Contact & Support */}
          <div className="md:col-span-3">
            <h4 className="text-white font-bold text-sm mb-6 uppercase tracking-wider">
              Get in Touch
            </h4>
            <div className="space-y-4">
              <a
                href="mailto:support@subhayathraservices.com"
                className="flex items-start gap-3 group"
              >
                <div className="bg-slate-800 p-2 rounded-lg group-hover:bg-indigo-600 transition-colors">
                  <Mail size={16} className="text-white" />
                </div>
                <div>
                  <p className="text-[10px] uppercase font-bold text-slate-500">
                    Email Us
                  </p>
                  <p className="text-sm text-slate-200">
                    support@subhayathraservices.com
                  </p>
                </div>
              </a>
              <div className="flex items-start gap-3 group">
                <div className="bg-slate-800 p-2 rounded-lg group-hover:bg-indigo-600 transition-colors">
                  <Phone size={16} className="text-white" />
                </div>
                <div>
                  <p className="text-[10px] uppercase font-bold text-slate-500">
                    Helpline
                  </p>
                  <p className="text-sm text-slate-200">
                    Active Service Support
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Disclaimer Box */}
        <div className="bg-gradient-to-r from-slate-900 to-slate-800 border border-slate-700/50 rounded-2xl p-8 mb-12">
          <div className="flex flex-col md:flex-row gap-6 items-center">
            <div className="bg-indigo-500/10 p-4 rounded-full">
              <Shield className="text-indigo-400 w-8 h-8" />
            </div>
            <div className="flex-1 text-center md:text-left">
              <h5 className="text-white font-bold mb-2">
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
            <Link href="/legal/disclaimer">
              <Button
                variant="outline"
                className="border-slate-600 hover:bg-slate-700 text-white whitespace-nowrap"
              >
                Read Full Risk Disclosure
              </Button>
            </Link>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-800 pt-10 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <p className="text-xs text-slate-500 font-medium">
              © {currentYear} Subha Yathra Services. All rights reserved.
            </p>
            <div className="flex gap-4 mt-2 text-[11px] text-slate-500 uppercase tracking-tighter">
              <Link href="/legal/privacy" className="hover:text-indigo-400">
                Privacy
              </Link>
              <span>•</span>
              <Link href="/legal/terms" className="hover:text-indigo-400">
                Terms
              </Link>
              <span>•</span>
              <Link href="/legal/refund" className="hover:text-indigo-400">
                Refunds
              </Link>
            </div>
          </div>

          <div className="flex flex-col items-center md:items-end">
            <p className="text-indigo-300 text-xs font-bold italic">
              "Together & Alongwith"
            </p>
            <p className="text-[10px] text-slate-500 mt-1 max-w-[200px] text-center md:text-right">
              Developed by{" "}
              <a
                href="https://orangemegasoftware.com"
                className="text-slate-300 hover:text-white underline decoration-indigo-500/50"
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
