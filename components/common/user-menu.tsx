// /components/common/user-menu.tsx
"use client";

import { useAuth } from "@/contexts/AuthContext";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function UserMenu() {
  const { user } = useAuth();

  return user ? (
    <><div className="flex flex-row gap-2">
      <Link
        href="/dashboard"
        className="text-sm hover:text-primary transition-colors"
      >
        Dashboard
      </Link>
      <Link
        href="/profile"
        className="flex items-center gap-2 text-sm hover:text-primary transition-colors"
      >
        <div className="w-8 h-8 bg-gradient-to-r from-primary to-secondary rounded-full flex items-center justify-center">
          <span className="text-white text-xs font-bold">
            {user.name?.charAt(0)?.toUpperCase() || "U"}
          </span>
        </div>
      </Link>
      </div>
    </>
  ) : (
    <>
      <Link href="/login">
        <Button variant="ghost" size="sm">
          Login
        </Button>
      </Link>
      <Link href="/register">
        <Button size="sm" className="bg-primary hover:bg-primary/90">
          Register
        </Button>
      </Link>
    </>
  );
}