// app/components/profile/DangerZoneCard.tsx
import { AlertCircle, Trash2 } from "lucide-react";
import React from "react";

interface DangerZoneCardProps {
  onDeactivateAccount: () => void;
}

export const DangerZoneCard: React.FC<DangerZoneCardProps> = ({
  onDeactivateAccount,
}) => {
  return (
    <div className="bg-gradient-to-br from-red-50 to-pink-50 dark:from-red-900/10 dark:to-pink-900/10 rounded-2xl shadow-lg p-6 border border-red-200 dark:border-red-800">
      <h2 className="text-xl font-bold text-red-600 dark:text-red-400 mb-4 flex items-center">
        <AlertCircle className="w-5 h-5 mr-2" />
        Danger Zone
      </h2>
      <p className="text-red-600 dark:text-red-400 text-sm mb-6">
        Deactivating your account cannot be undone. Please be certain before
        proceeding.
      </p>
      <button
        onClick={onDeactivateAccount}
        className="w-full flex items-center justify-center px-4 py-3 border border-red-300 dark:border-red-700 text-red-600 dark:text-red-400 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/30 transition-colors"
      >
        <Trash2 className="w-5 h-5 mr-2" />
        Deactivate Account
      </button>
    </div>
  );
};