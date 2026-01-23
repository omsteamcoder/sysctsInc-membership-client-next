// app/components/profile/AccountActionsCard.tsx
import { Users, FileText, Upload, Download } from "lucide-react";
import React from "react";

export const AccountActionsCard: React.FC = () => {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6">
      <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6 flex items-center">
        <Users className="w-5 h-5 mr-2" />
        Account Actions
      </h2>

      <div className="space-y-4">
        <button
          className="w-full flex items-center justify-center px-4 py-3 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
          onClick={() => toast.info("Download feature coming soon")}
        >
          <FileText className="w-5 h-5 mr-2" />
          Download Account Data
        </button>
        <button
          className="w-full flex items-center justify-center px-4 py-3 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
          onClick={() => toast.info("Upload feature coming soon")}
        >
          <Upload className="w-5 h-5 mr-2" />
          Upload Documents
        </button>
      </div>
    </div>
  );
};