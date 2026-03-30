"use client";

import { CreditCard, History, Crown } from "lucide-react";
import React from "react";

interface MembershipCardProps {
  planInfo: {
    id?: number;
    name: string;
    price: number;
  } | null;
  planExpiry?: string | null;
  isMembershipActive: boolean;

  // ✅ NEW (IMPORTANT)
  isRbaMember?: boolean;
  membershipType?: string;

  onViewHistory?: () => void;
  onUpgrade?: () => void;
}

export const MembershipCard: React.FC<MembershipCardProps> = ({
  planInfo,
  planExpiry,
  isMembershipActive,
  isRbaMember,
  membershipType,
  onViewHistory,
  onUpgrade,
}) => {
  const hasNoPlan = !planInfo || planInfo.id === 0 || planInfo.name === "No plan";
  const hasAnyMembership = isRbaMember || membershipType;

  // ✅ ONLY show "No Membership" when truly nothing exists
  if (hasNoPlan && !hasAnyMembership) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 text-center">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
          No Membership
        </h2>

        <p className="text-gray-600 dark:text-gray-300 mb-6">
          You have not subscribed to any membership yet.
        </p>

        <button
          onClick={onUpgrade}
          className="px-6 py-3 bg-gradient-to-r from-teal-500 to-emerald-500 text-white rounded-lg font-semibold hover:from-teal-600 hover:to-emerald-600 transition-all"
        >
          Get Membership
        </button>
      </div>
    );
  }

  // ✅ SAFE DAYS CALCULATION
  const daysRemaining =
    isMembershipActive && planExpiry
      ? Math.max(
          0,
          Math.ceil(
            (new Date(planExpiry).getTime() - Date.now()) /
              (1000 * 60 * 60 * 24),
          ),
        )
      : 0;

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6">
      {/* HEADER */}
      <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6 flex items-center">
        <CreditCard className="w-5 h-5 mr-2" />
        Membership Details
      </h2>

      {/* CARD */}
      <div className="bg-gradient-to-r from-teal-50 to-emerald-50 dark:from-teal-900/20 dark:to-emerald-900/20 rounded-xl p-6 mb-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
              {membershipType
                ? `${membershipType.toUpperCase()} Plan`
                : planInfo?.name + " Plan"}

              {/* ✅ RBA Badge */}
              {isRbaMember && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 text-xs bg-purple-100 text-purple-700 rounded-full">
                  <Crown className="w-3 h-3" />
                  RBA
                </span>
              )}
            </h3>

            <p className="text-gray-600 dark:text-gray-300 mb-1">
              Valid until:{" "}
              {planExpiry
                ? new Date(planExpiry).toLocaleDateString()
                : "N/A"}
            </p>

            <p className="text-sm text-gray-500 dark:text-gray-400">
              ₹{planInfo?.price || 0} / year
            </p>
          </div>

          <div className="mt-4 md:mt-0">
            <span
              className={`px-4 py-2 rounded-lg text-sm font-semibold ${
                isMembershipActive
                  ? "bg-emerald-100 dark:bg-emerald-900/30 text-emerald-800 dark:text-emerald-300"
                  : "bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300"
              }`}
            >
              {isMembershipActive ? "Active" : "Inactive"}
            </span>
          </div>
        </div>

        {/* ✅ DAYS REMAINING */}
        {isMembershipActive && planExpiry && (
          <div className="mt-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Days Remaining
              </span>
              <span className="text-sm font-semibold text-teal-600 dark:text-teal-400">
                {daysRemaining} days
              </span>
            </div>

            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
              <div
                className="bg-gradient-to-r from-teal-500 to-emerald-500 h-2 rounded-full transition-all duration-500"
                style={{
                  width: `${Math.min(
                    100,
                    Math.ceil((daysRemaining / 365) * 100),
                  )}%`,
                }}
              ></div>
            </div>
          </div>
        )}
      </div>

      {/* ACTIONS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <button
          onClick={onViewHistory}
          className="flex items-center justify-center px-4 py-3 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
        >
          <History className="w-5 h-5 mr-2" />
          View Payment History
        </button>

        <button
          onClick={onUpgrade}
          className="flex items-center justify-center px-4 py-3 border border-teal-300 dark:border-teal-700 text-teal-600 dark:text-teal-400 rounded-lg hover:bg-teal-50 dark:hover:bg-teal-900/30 transition-colors"
        >
          <CreditCard className="w-5 h-5 mr-2" />
          Upgrade Membership
        </button>
      </div>
    </div>
  );
};