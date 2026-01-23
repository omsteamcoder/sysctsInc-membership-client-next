"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle, XCircle, Loader2, ShieldCheck } from "lucide-react";

export default function EmailVerifyPage({ token }: { token?: string }) {
  const router = useRouter();
  const hasRun = useRef(false);

  const [status, setStatus] = useState<"loading" | "success" | "error">("loading");
  const [message, setMessage] = useState("");

  useEffect(() => {
    // If no token exists in URL, handle as error immediately
    if (!token) {
      setStatus("error");
      setMessage("Invalid or missing verification token.");
      return;
    }

    if (hasRun.current) return;
    hasRun.current = true;

    const verify = async () => {
      try {
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/auth/verify-email?token=${token}`
        );
        const data = await res.json();

        if (!res.ok) {
          setStatus("error");
          setMessage(data.message || "Verification failed.");
          return;
        }

        setStatus("success");
        setMessage("Your spiritual journey begins here. Email verified.");

        if (data.nextStep === "set-password") {
          setTimeout(() => {
            router.push(`/set-password?token=${data.passwordToken}&userId=${data.userId}`);
          }, 1500);
        } else {
          setTimeout(() => router.replace("/login"), 2000);
        }
      } catch {
        setStatus("error");
        setMessage("Connection lost. Please check your internet.");
      }
    };

    verify();
  }, [token, router]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <div className="card-premium p-10 max-w-md w-full text-center border border-primary/20 shadow-2xl">
        {status === "loading" && (
          <div className="space-y-6">
            <div className="relative flex justify-center">
               <Loader2 className="w-16 h-16 text-primary animate-spin" />
               <ShieldCheck className="w-6 h-6 text-primary absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
            </div>
            <h2 className="text-2xl font-bold gradient-heading">Securing your soul...</h2>
            <p className="text-muted-foreground animate-pulse">Verifying your credentials</p>
          </div>
        )}

        {status === "success" && (
          <div className="space-y-4">
            <CheckCircle className="w-20 h-20 text-primary mx-auto drop-shadow-[0_0_15px_rgba(245,158,11,0.5)]" />
            <h1 className="text-3xl font-bold text-foreground">Welcome Home</h1>
            <p className="text-muted-foreground">{message}</p>
          </div>
        )}

        {status === "error" && (
          <div className="space-y-4">
            <XCircle className="w-20 h-20 text-destructive mx-auto" />
            <h1 className="text-2xl font-bold text-foreground">Path Blocked</h1>
            <p className="text-muted-foreground">{message}</p>
            <button 
              onClick={() => router.push('/support')}
              className="mt-4 text-primary text-sm font-semibold hover:underline"
            >
              Contact Support
            </button>
          </div>
        )}
      </div>
    </div>
  );
}