// app/components/profile/ProfileHeader.tsx
import { User, Camera } from "lucide-react";
import React from "react";

interface ProfileHeaderProps {
  profilePicture?: string;
  fullName: string;
  email: string;
  isMembershipActive: boolean;
  onProfilePictureUpload: (
    e: React.ChangeEvent<HTMLInputElement>,
  ) => Promise<void>;
  fileInputRef: React.RefObject<HTMLInputElement | null>;
  uploading: boolean;
}

export const ProfileHeader: React.FC<ProfileHeaderProps> = ({
  profilePicture,
  fullName,
  email,
  isMembershipActive,
  onProfilePictureUpload,
  fileInputRef,
  uploading,
}) => {
  return (
    <div className="flex items-center mb-8">
      <div className="relative">
        <div className="w-24 h-24 rounded-full overflow-hidden bg-gradient-to-br from-teal-100 to-emerald-100 dark:from-teal-900/30 dark:to-emerald-900/30 flex items-center justify-center">
          {profilePicture ? (
            <img
              src={`${process.env.NEXT_PUBLIC_IMG_URL}${profilePicture}`}
              alt="Profile"
              className="w-full h-full object-cover"
            />
          ) : (
            <User className="w-12 h-12 text-teal-600 dark:text-teal-400" />
          )}
        </div>
        <input
          type="file"
          ref={fileInputRef}
          onChange={onProfilePictureUpload}
          accept="image/*"
          className="hidden"
        />
        <button
          onClick={() => fileInputRef.current?.click()}
          disabled={uploading}
          className="absolute bottom-0 right-0 bg-teal-600 text-white p-2 rounded-full hover:bg-teal-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {uploading ? (
            <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent" />
          ) : (
            <Camera className="w-4 h-4" />
          )}
        </button>
      </div>
      <div className="ml-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
          {fullName}
        </h3>
        <p className="text-gray-600 dark:text-gray-400">{email}</p>
        <span
          className={`mt-2 inline-block px-3 py-1 rounded-full text-xs font-semibold ${
            isMembershipActive
              ? "bg-emerald-100 dark:bg-emerald-900/30 text-emerald-800 dark:text-emerald-300"
              : "bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300"
          }`}
        >
          {isMembershipActive ? "Active Member" : "Inactive"}
        </span>
        <p className="text-sm text-gray-500 dark:text-gray-500 mt-1">
          Member since {new Date().getFullYear()}
        </p>
      </div>
    </div>
  );
};
