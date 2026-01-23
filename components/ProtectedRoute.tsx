// /components/auth/ProtectedRoute.tsx
"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";
import { Loader2 } from "lucide-react";

export default function ProtectedRoute({
  children,
  requireProfileComplete = false,
}: {
  children: React.ReactNode;
  requireProfileComplete?: boolean;
}) {
  const router = useRouter();
  const { user, loading, profile } = useAuth();

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login");
    }
  }, [user, loading, router]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="animate-spin h-8 w-8 text-teal-600" />
      </div>
    );
  }

  if (!user) {
    return null;
  }

  // Check if profile needs to be completed
  if (requireProfileComplete && !user.legacy_user_flag) {
    router.push("/profile?setup=true");
    return null;
  }

  return <>{children}</>;
}
