// components/dashboard/MembershipStatus.tsx
"use client";

import React from "react";
import { Package, Calendar, CreditCard, CheckCircle, Clock, AlertCircle } from "lucide-react";
import { plan } from "@/lib/api";

interface MembershipStatusProps {
  currentPlan: plan | null;
  planExpiry: string | null;
  activePayments: number;
}

export function MembershipStatus({ currentPlan, planExpiry, activePayments }: MembershipStatusProps) {
  const isActive = planExpiry && new Date(planExpiry) > new Date();
  
  if (!currentPlan) {
    return (
      <div className="bg-gradient-to-r from-yellow-500 to-orange-500 rounded-2xl p-6 shadow-lg">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold text-white">No Active Plan</h3>
            <p className="text-white/80 mt-2 text-sm">
              Purchase a membership package to unlock features
            </p>
            <div className="mt-4">
              <a
                href="/plans"
                className="inline-flex items-center px-4 py-2 bg-white text-yellow-600 rounded-lg font-medium hover:bg-gray-100 transition-colors"
              >
                Browse Plans
              </a>
            </div>
          </div>
          <Package className="w-8 h-8 text-white/80" />
        </div>
      </div>
    );
  }

  return (
    <div className={`rounded-2xl p-6 shadow-lg ${
      isActive 
        ? "bg-gradient-to-r from-teal-500 to-emerald-500" 
        : "bg-gradient-to-r from-gray-500 to-gray-700"
    }`}>
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <h3 className="text-lg font-bold text-white">{currentPlan.name}</h3>
            <span className={`px-2 py-1 rounded-full text-xs font-bold ${
              isActive 
                ? "bg-emerald-800/30 text-emerald-100" 
                : "bg-gray-800/30 text-gray-100"
            }`}>
              {currentPlan.type}
            </span>
          </div>
          <p className="text-white/80 text-sm">
            ₹{currentPlan.price.toLocaleString()} • {currentPlan.validity_months} months
          </p>
          <div className="flex items-center gap-4 mt-4">
            <div className="flex items-center gap-2 text-sm text-white/90">
              <Calendar className="w-4 h-4" />
              <span>
                {isActive ? `Expires: ${new Date(planExpiry).toLocaleDateString()}` : "Expired"}
              </span>
            </div>
            <div className="flex items-center gap-2 text-sm text-white/90">
              <CheckCircle className="w-4 h-4" />
              <span>{activePayments} active payment(s)</span>
            </div>
          </div>
        </div>
        <div className="flex flex-col items-end">
          <div className={`p-3 rounded-lg mb-2 ${isActive ? 'bg-white/20' : 'bg-gray-800/30'}`}>
            <Package className="w-6 h-6 text-white" />
          </div>
          <span className={`text-xs px-2 py-1 rounded-full font-medium ${
            isActive 
              ? "bg-emerald-800/30 text-emerald-100" 
              : "bg-gray-800/30 text-gray-100"
          }`}>
            {isActive ? "Active" : "Inactive"}
          </span>
        </div>
      </div>
    </div>
  );
}