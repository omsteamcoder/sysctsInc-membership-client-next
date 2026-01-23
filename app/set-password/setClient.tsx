"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Lock, Eye, EyeOff, CheckCircle, ShieldCheck, AlertCircle } from "lucide-react";
import { toast } from "react-hot-toast";

interface SetPasswordProps {
  token?: string;
  userId?: string;
}

export default function SetPasswordPage({ token, userId }: SetPasswordProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState<{
    password?: string;
    confirmPassword?: string;
  }>({});

  useEffect(() => {
    if (!token || !userId) {
      toast.error("Invalid session. Redirecting...", {
        icon: '⚠️',
        style: { borderRadius: '10px', background: '#1e293b', color: '#fff' }
      });
      router.push("/forgot-password");
    }
  }, [token, userId, router]);

  const validateForm = () => {
    const newErrors: typeof errors = {};
    if (!formData.password) {
      newErrors.password = "A secure password is required";
    } else if (formData.password.length < 8) {
      newErrors.password = "Security requires at least 8 characters";
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/set-password`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId,
          token,
          password: formData.password,
        }),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Failed to secure account");

      toast.success("Security updated successfully!", {
        style: { background: '#0f172a', color: '#fbbf24', border: '1px solid #fbbf24' }
      });
      
      setTimeout(() => router.push("/login"), 2000);
    } catch (error: any) {
      toast.error(error.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <div className="max-w-md w-full relative">
        {/* Subtle Background Glow */}
        <div className="absolute -top-10 -left-10 w-32 h-32 bg-primary/10 rounded-full blur-3xl" />
        
        <div className="card-premium p-8 border border-white/5 relative z-10 shadow-2xl">
          <div className="text-center mb-10">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-primary/10 border border-primary/20 rounded-full mb-6 shadow-[0_0_20px_rgba(245,158,11,0.1)]">
              <ShieldCheck className="w-10 h-10 text-primary" />
            </div>
            <h1 className="text-3xl font-bold text-foreground mb-3 tracking-tight">
              Finalize <span className="gradient-heading">Security</span>
            </h1>
            <p className="text-muted-foreground">
              Establish a sanctuary for your digital identity
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-widest font-semibold text-muted-foreground ml-1">
                New Password
              </label>
              <div className="relative group">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                <input
                  type={showPassword ? "text" : "password"}
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className="w-full pl-11 pr-12 py-4 rounded-xl border border-border bg-background/50 text-foreground focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all placeholder:text-muted-foreground/30"
                  placeholder="Minimum 8 characters"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-primary transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
              {errors.password && (
                <p className="text-[10px] text-red-400 flex items-center gap-1 uppercase tracking-tighter ml-1">
                  <AlertCircle className="w-3 h-3" /> {errors.password}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <label className="text-xs uppercase tracking-widest font-semibold text-muted-foreground ml-1">
                Confirm Security Key
              </label>
              <div className="relative group">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                <input
                  type="password"
                  value={formData.confirmPassword}
                  onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                  className="w-full pl-11 pr-4 py-4 rounded-xl border border-border bg-background/50 text-foreground focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all placeholder:text-muted-foreground/30"
                  placeholder="Repeat password"
                />
              </div>
              {errors.confirmPassword && (
                <p className="text-[10px] text-red-400 flex items-center gap-1 uppercase tracking-tighter ml-1">
                  <AlertCircle className="w-3 h-3" /> {errors.confirmPassword}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold py-4 rounded-xl transition-all duration-500 shadow-lg shadow-primary/10 flex items-center justify-center disabled:opacity-50"
            >
              {loading ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-primary-foreground mr-3" />
                  Encrypting...
                </>
              ) : (
                <>
                  <CheckCircle className="w-5 h-5 mr-2" />
                  Secure Account
                </>
              )}
            </button>
          </form>

          <p className="mt-8 text-center text-[10px] text-muted-foreground uppercase tracking-[0.2em] leading-relaxed">
            Protected by Imperial Encryption protocols
          </p>
        </div>
      </div>
    </div>
  );
}