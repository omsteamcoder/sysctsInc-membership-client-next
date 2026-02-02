import type React from "react";
import type { Metadata, Viewport } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/contexts/AuthContext";
import { Toaster } from "@/components/ui/sonner";
import Footer from "@/components/common/footer";
import Header from "@/components/common/header";
import FloatingActions from "@/components/common/floating-actions";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Subha Yathra Services - Premium Travel & Business Solutions",
  description:
    "Experience premium spiritual tours and professional business opportunities with Subha Yathra Services",
  keywords:
    "spiritual tours, travel packages, business opportunities, crypto training, career growth",
  authors: [{ name: "Subha Yathra Services" }],
  icons: {
    icon: [
      {
        url: "/sys-logo.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/sys-logo.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/sys-logo.png",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0f172a",
};

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.className} ${poppins.className} antialiased bg-background text-foreground`}
      >
        <AuthProvider>
          <Header />
          <main className="min-h-screen">{children}</main>
          <FloatingActions />
          <Footer />
        </AuthProvider>
        <Toaster position="top-right" richColors closeButton />
      </body>
    </html>
  );
}
