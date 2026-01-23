// /components/common/header-safe.tsx
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Suspense } from "react";
import UserMenu from "@/components/common/user-menu";
import { Skeleton } from "@/components/ui/skeleton";

export default function HeaderSafe() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-r from-primary to-secondary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold">SY</span>
            </div>
            <span className="font-bold">Subha Yathra</span>
          </Link>
          
          <nav className="hidden md:flex items-center gap-6">
            <Link href="/" className="text-sm hover:text-primary transition-colors">
              Home
            </Link>
            <Link href="/services" className="text-sm hover:text-primary transition-colors">
              Services
            </Link>
            <Link href="/blogs" className="text-sm hover:text-primary transition-colors">
              Blogs
            </Link>
            <Link href="/about" className="text-sm hover:text-primary transition-colors">
              About
            </Link>
            <Link href="/contact" className="text-sm hover:text-primary transition-colors">
              Contact
            </Link>
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <Suspense fallback={
            <div className="flex gap-2">
              <Skeleton className="w-16 h-8" />
              <Skeleton className="w-16 h-8" />
            </div>
          }>
            <UserMenu />
          </Suspense>
        </div>
      </div>
    </header>
  );
}