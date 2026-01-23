"use client";

import React, { useState, useRef } from "react";
import { User, Mail, Phone, Shield, CheckCircle2, Loader2, Eye, EyeOff, Eye as EyeIcon } from "lucide-react";
import { toast } from "react-hot-toast";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const otpInputs = useRef<(HTMLInputElement | null)[]>([]);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    password: "",
    panNumber: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    // Auto-uppercase PAN number for visibility
    const finalValue = name === "panNumber" ? value.toUpperCase() : value;
    setFormData({ ...formData, [name]: finalValue });
  };

  const handleRegister = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          mobile: formData.mobile,
          password: formData.password,
        }),
      });

      const data = await res.json();
      if (res.ok) {
        toast.success("OTP sent to your email!");
        setStep(2);
      } else {
        toast.error(data.message?.[0] || data.message || "Registration failed");
      }
    } catch (err) {
      toast.error("Network error");
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async () => {
    setLoading(true);
    const token = otp.join("");
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/auth/verify-email?email=${formData.email}&token=${token}`
      );
      if (res.ok) {
        toast.success("Email verified!");
        setStep(3);
      } else {
        toast.error("Invalid or expired OTP");
      }
    } catch (err) {
      toast.error("Verification failed");
    } finally {
      setLoading(false);
    }
  };

  const handleCompleteProfile = async () => {
    if (!/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(formData.panNumber)) {
      return toast.error("Invalid PAN format (e.g. ABCDE1234F)");
    }

    setLoading(true);
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/complete-profile`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: formData.email,
          panNumber: formData.panNumber,
        }),
      });

      if (res.ok) {
        toast.success("Profile completed! Please login.");
        router.push("/login");
      } else {
        const data = await res.json();
        toast.error(data.message || "Failed to update PAN");
      }
    } catch (err) {
      toast.error("Network error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-gray-950 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white dark:bg-gray-900 rounded-3xl shadow-xl overflow-hidden border border-gray-100 dark:border-gray-800">
        
        {/* Progress Bar */}
        <div className="flex p-6 bg-gray-50 dark:bg-gray-800/50 border-b dark:border-gray-800 gap-4 justify-center">
          {[1, 2, 3].map((s) => (
            <div key={s} className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-colors ${
              step >= s ? "bg-teal-600 text-white" : "bg-gray-200 dark:bg-gray-700 text-gray-500"
            }`}>
              {step > s ? <CheckCircle2 size={20} /> : s}
            </div>
          ))}
        </div>

        <div className="p-8">
          {step === 1 && (
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-gray-800 dark:text-white">Create Account</h2>
              <Input label="Name" name="name" icon={<User size={18}/>} value={formData.name} onChange={handleChange} placeholder="John Doe" />
              <Input label="Email" name="email" type="email" icon={<Mail size={18}/>} value={formData.email} onChange={handleChange} placeholder="john@example.com" />
              <Input label="Mobile" name="mobile" icon={<Phone size={18}/>} value={formData.mobile} onChange={handleChange} placeholder="9876543210" />
              <div className="relative">
                <Input label="Password" name="password" type={showPassword ? "text" : "password"} value={formData.password} onChange={handleChange} placeholder="••••••••" />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)} 
                  className="absolute right-3 top-9 text-gray-400 hover:text-teal-600 transition-colors"
                >
                  {showPassword ? <EyeOff size={18}/> : <EyeIcon size={18}/>}
                </button>
              </div>
              <button onClick={handleRegister} disabled={loading} className="w-full bg-teal-600 text-white py-3 rounded-xl font-semibold hover:bg-teal-700 transition-all active:scale-95 disabled:opacity-70">
                {loading ? <Loader2 className="animate-spin mx-auto" /> : "Next Step"}
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6 text-center animate-in fade-in zoom-in duration-300">
              <div className="mx-auto w-16 h-16 bg-teal-50 dark:bg-teal-900/20 text-teal-600 rounded-full flex items-center justify-center">
                <Mail size={32} />
              </div>
              <h2 className="text-2xl font-bold dark:text-white">Verify Email</h2>
              <p className="text-gray-500 dark:text-gray-400">Enter the 6-digit code sent to <span className="font-semibold text-gray-700 dark:text-gray-200">{formData.email}</span></p>
              <div className="flex justify-center gap-2">
                {otp.map((digit, i) => (
                  <input
                    key={i}
                    ref={(el) => { otpInputs.current[i] = el; }}
                    className="w-12 h-14 border-2 rounded-xl text-center text-xl font-bold border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:border-teal-600 outline-none transition-all"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => {
                      const val = e.target.value;
                      if (!/^\d*$/.test(val)) return;
                      const newOtp = [...otp];
                      newOtp[i] = val.slice(-1);
                      setOtp(newOtp);
                      if (val && i < 5) otpInputs.current[i + 1]?.focus();
                    }}
                  />
                ))}
              </div>
              <button onClick={handleVerifyOtp} disabled={loading} className="w-full bg-teal-600 text-white py-3 rounded-xl font-semibold hover:bg-teal-700">
                {loading ? <Loader2 className="animate-spin mx-auto" /> : "Verify OTP"}
              </button>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4 animate-in slide-in-from-bottom-4 duration-300">
              <div className="mx-auto w-16 h-16 bg-teal-50 dark:bg-teal-900/20 text-teal-600 rounded-full flex items-center justify-center">
                <Shield size={32} />
              </div>
              <h2 className="text-2xl font-bold text-center dark:text-white">Identity Proof</h2>
              <p className="text-center text-gray-500 dark:text-gray-400">Almost there! We need your PAN card for verification.</p>
              <Input 
                label="PAN Card Number" 
                name="panNumber" 
                placeholder="ABCDE1234F" 
                icon={<Shield size={18}/>} 
                value={formData.panNumber} 
                onChange={handleChange} 
              />
              <button onClick={handleCompleteProfile} disabled={loading} className="w-full bg-teal-600 text-white py-3 rounded-xl font-semibold hover:bg-teal-700">
                {loading ? <Loader2 className="animate-spin mx-auto" /> : "Complete Registration"}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function Input({ label, icon, ...props }: any) {
  return (
    <div className="space-y-1 text-left">
      <label className="text-sm font-semibold text-gray-600 dark:text-gray-400">{label}</label>
      <div className="relative">
        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500">
          {icon}
        </div>
        <input 
          {...props} 
          className="w-full pl-10 pr-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder:text-gray-300 dark:placeholder:text-gray-600 focus:ring-2 focus:ring-teal-500/20 focus:border-teal-600 outline-none transition-all" 
        />
      </div>
    </div>
  );
}