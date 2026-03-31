"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Lock, Eye, EyeOff, CheckCircle, ShieldCheck, AlertCircle } from "lucide-react";
import { toast } from "sonner";

interface ResetPasswordProps {
  token?: string;
}

export default function ResetPasswordPage({ token  }: ResetPasswordProps) {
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

  // ✅ Only check token (NO userId)
  useEffect(() => {
    if (!token) {
      toast.error("Invalid or expired link. Redirecting...", {
        icon: "⚠️",
        style: { borderRadius: "10px", background: "#1e293b", color: "#fff" },
      });
      router.push("/forgot-password");
    }
  }, [token, router]);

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
      // ✅ CALL RESET PASSWORD API
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/auth/reset-password`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            token,
            password: formData.password,
          }),
        }
      );

      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Failed to reset password");

      toast.success("Password reset successfully!", {
        style: {
          background: "#0f172a",
          color: "#22c55e",
          border: "1px solid #22c55e",
        },
      });

      // ✅ redirect to login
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
        <div className="absolute -top-10 -left-10 w-32 h-32 bg-primary/10 rounded-full blur-3xl" />

        <div className="card-premium p-8 border border-white/5 relative z-10 shadow-2xl">
          <div className="text-center mb-10">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-primary/10 border border-primary/20 rounded-full mb-6">
              <ShieldCheck className="w-10 h-10 text-primary" />
            </div>

            <h1 className="text-3xl font-bold text-foreground mb-3">
              Reset <span className="gradient-heading">Password</span>
            </h1>

            <p className="text-muted-foreground">
              Enter your new password below
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">

            {/* Password */}
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-widest font-semibold text-muted-foreground ml-1">
                New Password
              </label>

              <div className="relative group">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />

                <input
                  type={showPassword ? "text" : "password"}
                  value={formData.password}
                  onChange={(e) =>
                    setFormData({ ...formData, password: e.target.value })
                  }
                  className="w-full pl-11 pr-12 py-4 rounded-xl border border-border bg-background/50"
                  placeholder="Minimum 8 characters"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2"
                >
                  {showPassword ? <EyeOff /> : <Eye />}
                </button>
              </div>

              {errors.password && <p className="text-red-400 text-xs">{errors.password}</p>}
            </div>

            {/* Confirm */}
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-widest font-semibold text-muted-foreground ml-1">
                Confirm Password
              </label>

              <input
                type="password"
                value={formData.confirmPassword}
                onChange={(e) =>
                  setFormData({ ...formData, confirmPassword: e.target.value })
                }
                className="w-full py-4 px-4 rounded-xl border border-border bg-background/50"
                placeholder="Repeat password"
              />

              {errors.confirmPassword && (
                <p className="text-red-400 text-xs">{errors.confirmPassword}</p>
              )}
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-primary text-white py-4 rounded-xl"
            >
              {loading ? "Processing..." : "Reset Password"}
            </button>

          </form>
        </div>
      </div>
    </div>
  );
}