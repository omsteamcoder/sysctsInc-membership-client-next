"use client";

import { useState, useEffect } from "react";
import { Phone, MessageCircle, ChevronUp } from "lucide-react";
import { cn } from "@/lib/utils"; // Standard shadcn utility

export default function FloatingActions() {
  const [isVisible, setIsVisible] = useState(false);

  // Show scroll button when page is scrolled down
  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const phoneNumber = process.env.NEXT_PUBLIC_SUPPORT_PHONE || "919840269769";

  return (
    <div className="fixed bottom-6 right-6 z-[99] flex flex-col gap-4 items-end">
      {/* Scroll to Top Button */}
      <button
        onClick={scrollToTop}
        className={cn(
          "bg-slate-200 dark:bg-white text-black dark:text-slate-900 p-4 rounded-xl shadow-2xl transition-all duration-500 hover:bg-slate-800 dark:hover:bg-slate-100",
          isVisible
            ? "translate-y-0 opacity-100"
            : "translate-y-10 opacity-0 pointer-events-none",
        )}
        aria-label="Scroll to top"
      >
        <ChevronUp size={24} strokeWidth={3} />
      </button>
      {/* WhatsApp Button */}
      <a
        href={`https://wa.me/${phoneNumber.replace(/\D/g, "")}`}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-center gap-3"
      >
        <span className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white text-xs font-bold px-3 py-1.5 rounded-lg shadow-xl border border-border opacity-0 group-hover:opacity-100 transition-opacity duration-300 hidden sm:block">
          Chat with us
        </span>
        <div className="bg-[#25D366] hover:bg-[#20ba5a] p-3 rounded-full shadow-2xl transition-all duration-300 hover:scale-110 active:scale-95 animate-bounce-slow flex items-center justify-center">
          {/* Official WhatsApp SVG */}
          <svg
            viewBox="0 0 24 24"
            width="32"
            height="32"
            fill="currentColor"
            className="text-white"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.414 0 .004 5.412.001 12.049a11.82 11.82 0 001.592 5.918L0 24l6.135-1.61a11.787 11.787 0 005.912 1.583h.005c6.637 0 12.046-5.412 12.049-12.05a11.805 11.805 0 00-3.541-8.414z" />
          </svg>
        </div>
      </a>

      {/* Direct Call Button (Mobile Only visible typically) */}
      <a href={`tel:${phoneNumber}`} className="group flex items-center gap-3">
        <span className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white text-xs font-bold px-3 py-1.5 rounded-lg shadow-xl border border-border opacity-0 group-hover:opacity-100 transition-opacity duration-300 hidden sm:block">
          Call Support
        </span>
        <div className="bg-blue-600 hover:bg-blue-700 text-white p-3.5 rounded-full shadow-2xl transition-all duration-300 hover:scale-110 active:scale-95">
          <Phone size={28} fill="currentColor" />
        </div>
      </a>
    </div>
  );
}
