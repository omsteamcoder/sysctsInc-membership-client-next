// app/components/profile/SaveButton.tsx
import { Save } from "lucide-react";
import React from "react";

interface SaveButtonProps {
  saving: boolean;
  onClick: () => void;
  disabled?: boolean;
}

export const SaveButton: React.FC<SaveButtonProps> = ({
  saving,
  onClick,
  disabled = false,
}) => {
  return (
    <button
      onClick={onClick}
      disabled={disabled || saving}
      className="w-full md:w-auto px-8 py-3 bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-white font-medium rounded-lg transition-all duration-300 transform hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
    >
      {saving ? (
        <>
          <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3"></div>
          Saving...
        </>
      ) : (
        <>
          <Save className="w-5 h-5 mr-2" />
          Save Changes
        </>
      )}
    </button>
  );
};
