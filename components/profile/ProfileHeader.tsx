"use client";

import {
  User,
  Camera,
  ShieldCheck,
  Clock,
  AlertCircle,
  Crown,
} from "lucide-react";
import React from "react";

interface ProfileHeaderProps {
  profilePicture?: string;
  fullName: string;
  email: string;
  isRbaMember: boolean;
  isMembershipActive: boolean;
  kyc_status?: string;
  onSubmitKyc?: () => void;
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
  isRbaMember,
  isMembershipActive,
  kyc_status = "draft",
  onProfilePictureUpload,
  fileInputRef,
  uploading,
}) => {
  const kycUI = (() => {
    switch (kyc_status) {
      case "verified":
        return {
          label: "Verified",
          className: "bg-green-100 text-green-700",
          icon: <ShieldCheck className="w-3 h-3" />,
        };
      case "pending":
        return {
          label: "Pending Verification",
          className: "bg-yellow-100 text-yellow-700",
          icon: <Clock className="w-3 h-3" />,
        };
      default:
        return {
          label: "Not Verified",
          className: "bg-gray-100 text-gray-700",
          icon: <AlertCircle className="w-3 h-3" />,
        };
    }
  })();

  return (
    <div className="flex items-start justify-between mb-8">
      <div className="flex items-center">
        <div className="relative">
          <div className="w-24 h-24 rounded-full overflow-hidden bg-gradient-to-br from-teal-100 to-emerald-100 flex items-center justify-center">
            {profilePicture ? (
              <img
                src={`${process.env.NEXT_PUBLIC_IMG_URL}${profilePicture}`}
                alt="Profile"
                className="w-full h-full object-cover"
              />
            ) : (
              <User className="w-12 h-12 text-teal-600" />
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
            className="absolute bottom-0 right-0 bg-teal-600 text-white p-2 rounded-full hover:bg-teal-700 transition-colors disabled:opacity-50"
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

          <div className="mt-3 flex flex-wrap gap-2">

            {/* KYC */}
            <span
              className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold ${kycUI.className}`}
            >
              {kycUI.icon}
              {kycUI.label}
            </span>

            {/* MEMBERSHIP */}
            {kyc_status === "verified" && isMembershipActive && (
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-700">
                MEMBERSHIP
              </span>
            )}

            {/* RBA (independent) */}
            {isRbaMember && (
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-purple-100 text-purple-700">
                <Crown className="w-3 h-3" />
                RBA Member
              </span>
            )}
          </div>

          {kyc_status === "pending" && (
            <p className="text-xs text-yellow-600 mt-1">
              Your KYC is under review
            </p>
          )}
        </div>
      </div>
    </div>
  );
};