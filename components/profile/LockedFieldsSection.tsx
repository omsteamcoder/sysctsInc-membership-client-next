"use client";

import React from "react";
import {
  User,
  Mail,
  Phone,
  Shield,
  CheckCircle2,
  CreditCard,
} from "lucide-react";

interface LockedFieldsSectionProps {
  fullName: string;
  email: string;
  mobileNumber?: string | null;
  panCard?: string | null;
  editableProfile: Record<string, any>;
  errors: Record<string, string>;
  onInputChange: (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => void;
}

export const LockedFieldsSection: React.FC<LockedFieldsSectionProps> = ({
  fullName,
  email,
  mobileNumber,
  panCard,
  editableProfile,
  errors,
  onInputChange,
}) => {
  return (
    <div className="mb-8 p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center">
          <Shield className="w-5 h-5 mr-2 text-primary" />
          Identity & Verification
        </h3>
        <Badge
          variant="outline"
          className="text-[10px] uppercase tracking-wider opacity-60"
        >
          Secured Data
        </Badge>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Full Name (Always Locked) */}
        <div className="space-y-2">
          <label className="text-xs font-black uppercase tracking-widest text-slate-500 dark:text-slate-400">
            Full Name
          </label>
          <div className="relative">
            <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={fullName}
              disabled
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 text-slate-600 dark:text-slate-400 cursor-not-allowed font-medium"
            />
          </div>
          <p className="text-[10px] text-slate-400 flex items-center italic">
            <Shield className="w-3 h-3 mr-1" />
            Locked for membership security
          </p>
        </div>

        {/* Email (Always Locked) */}
        <div className="space-y-2">
          <label className="text-xs font-black uppercase tracking-widest text-slate-500 dark:text-slate-400">
            Email Address
          </label>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="email"
              value={email}
              disabled
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 text-slate-600 dark:text-slate-400 cursor-not-allowed font-medium"
            />
          </div>
        </div>

        {/* Mobile Number - Conditional (Locked vs Editable) */}
        <div className="space-y-2">
          <label className="text-xs font-black uppercase tracking-widest text-slate-500 dark:text-slate-400">
            Mobile Number
          </label>
          {mobileNumber ? (
            /* Locked View */
            <div className="relative">
              <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="tel"
                value={mobileNumber}
                disabled
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 text-slate-600 dark:text-slate-400 cursor-not-allowed font-medium"
              />
              <div className="absolute right-3 top-1/2 -translate-y-1/2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              </div>
            </div>
          ) : (
            /* Editable View */
            <div className="relative">
              <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="tel"
                name="mobile"
                value={editableProfile.mobile || ""}
                onChange={onInputChange}
                placeholder="Enter mobile"
                className={`w-full pl-10 pr-4 py-3 rounded-xl border transition-all ${
                  errors.mobile
                    ? "border-red-500 ring-1 ring-red-500"
                    : "border-slate-200 dark:border-slate-700 focus:border-primary focus:ring-1 focus:ring-primary outline-none dark:bg-slate-900"
                }`}
              />
            </div>
          )}
          {errors.mobile && !mobileNumber && (
            <p className="text-xs text-red-500 font-medium">{errors.mobile}</p>
          )}
        </div>

        {/* PAN Card - Conditional (Locked vs Editable) */}
        <div className="space-y-2">
          <label className="text-xs font-black uppercase tracking-widest text-slate-500 dark:text-slate-400">
            PAN Number
          </label>
          {panCard ? (
            /* Locked View */
            <div className="relative">
              <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={panCard}
                disabled
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 text-slate-600 dark:text-slate-400 cursor-not-allowed font-medium uppercase"
              />
              <div className="absolute right-3 top-1/2 -translate-y-1/2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              </div>
            </div>
          ) : (
            /* Editable View */
            <div className="relative">
              <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                name="pan_number"
                value={editableProfile.pan_number || ""}
                onChange={onInputChange}
                maxLength={10}
                placeholder="ABCDE1234F"
                className={`w-full pl-10 pr-4 py-3 rounded-xl border transition-all uppercase ${
                  errors.pan_number
                    ? "border-red-500 ring-1 ring-red-500"
                    : "border-slate-200 dark:border-slate-700 focus:border-primary focus:ring-1 focus:ring-primary outline-none dark:bg-slate-900"
                }`}
              />
            </div>
          )}
          {errors.pan_number && !panCard && (
            <p className="text-xs text-red-500 font-medium">
              {errors.pan_number}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

// Helper component for Badge if you don't have it globally
const Badge = ({ children, variant, className }: any) => (
  <span
    className={`px-2 py-1 rounded text-[10px] font-bold border ${className}`}
  >
    {children}
  </span>
);
