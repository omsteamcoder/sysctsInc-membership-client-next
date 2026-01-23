// /app/profile/page.tsx - FULLY FIXED VERSION
"use client";

import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { toast } from "react-hot-toast";
import Link from "next/link";
import { LogOut, User as UserIcon } from "lucide-react";

// Import components
import { ProfileHeader } from "../../components/profile/ProfileHeader";
import { LockedFieldsSection } from "../../components/profile/LockedFieldsSection";
import { EditableFieldsSection } from "../../components/profile/EditableFieldsSection";
import { SaveButton } from "../../components/profile/SaveButton";
import { MembershipCard } from "../../components/profile/MembershipCard";
import { SecurityCard } from "../../components/profile/SecurityCard";
import { AccountActionsCard } from "../../components/profile/AccountActionsCard";
import { DangerZoneCard } from "../../components/profile/DangerZoneCard";
import { useAuth } from "@/contexts/AuthContext";
import { api, auth, FlatProfileResponse, EditableProfile } from "@/lib/api";

// Import types from API
import type { User, Profile } from "@/lib/api";

export default function ProfilePage() {
  const router = useRouter();
  const { user: authUser, logout } = useAuth();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [showChangePassword, setShowChangePassword] = useState(false);

  const [profile, setProfile] = useState<FlatProfileResponse | null>(null);
  const [editableProfile, setEditableProfile] = useState<EditableProfile>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  // Fetch profile data
  useEffect(() => {
    const fetchProfile = async () => {
      setLoading(true);
      try {
        const data = await api.profile.getMyProfile();
        setProfile(data);
        console.log(data);

        // Set editable fields - Ensure we use Profile fields where possible
        // and map from User fields only if necessary
        setEditableProfile({
          whatsapp_number: data.whatsapp_number || data?.whatsapp_number || "",
          address: data.address || "",
          city: data.city || "",
          state: data.state || "",
          country: data.country || "India",
          pincode: data.pincode || "",
          dob: data.dob || "",
          gender: data.gender || "",
          marital_status: data.marital_status || "",
          nationality: data.nationality || "Indian",
          crypto_wallet: data.crypto_wallet || "",
          crypto_exchange: data.crypto_exchange || "",
          profile_picture: data.profile_picture || "",
        });
      } catch (error: any) {
        console.error("Profile fetch error:", error);
        if (error.statusCode === 401) {
          toast.error("Session expired. Please login again.");
          auth.logout();
        } else {
          toast.error(
            "Failed to load profile: " + (error.message || "Unknown error"),
          );
        }
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;

    setEditableProfile((prev) => ({
      ...prev,
      [name]: name === "pan_number" ? value.toUpperCase() : value,
    }));

    if (errors[name]) {
      setErrors((prev) => {
        const { [name]: _, ...rest } = prev;
        return rest;
      });
    }
  };

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setPasswordData((prev) => ({ ...prev, [name]: value }));
  };

  const validateProfile = (): boolean => {
    const newErrors: Record<string, string> = {};

    // ✅ Mobile number (India – 10 digits)
    if (
      editableProfile.mobile &&
      !/^[6-9]\d{9}$/.test(editableProfile.mobile)
    ) {
      newErrors.mobile = "Invalid mobile number (10 digits required)";
    }

    // ✅ WhatsApp number (international / India)
    if (
      editableProfile.whatsapp_number &&
      !/^\+?[1-9]\d{9,14}$/.test(
        editableProfile.whatsapp_number.replace(/\s/g, ""),
      )
    ) {
      newErrors.whatsapp_number = "Invalid WhatsApp number";
    }

    // ✅ PAN card (ABCDE1234F)
    if (
      editableProfile.pan_number &&
      !/^[A-Z]{5}[0-9]{4}[A-Z]$/.test(editableProfile.pan_number.toUpperCase())
    ) {
      newErrors.pan_number = "Invalid PAN format (ABCDE1234F)";
    }

    // ✅ Date of birth
    if (editableProfile.dob) {
      const dobDate = new Date(editableProfile.dob);
      if (dobDate > new Date()) {
        newErrors.dob = "Date of birth cannot be in the future";
      }
    }

    // ✅ Pincode (India)
    if (editableProfile.pincode && !/^\d{6}$/.test(editableProfile.pincode)) {
      newErrors.pincode = "Invalid Indian pincode (6 digits required)";
    }

    // ✅ BSC wallet
    if (
      editableProfile.crypto_wallet &&
      !/^0x[a-fA-F0-9]{40}$/.test(editableProfile.crypto_wallet)
    ) {
      newErrors.crypto_wallet = "Invalid BSC wallet address";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSaveProfile = async () => {
    if (!validateProfile()) {
      toast.error("Please fix the errors in the form");
      return;
    }

    setSaving(true);
    try {
      // Remove empty strings from the update data
      const updateData = Object.fromEntries(
        Object.entries(editableProfile).filter(([_, value]) => value !== ""),
      );

      if (Object.keys(updateData).length === 0) {
        toast.error("No changes to save");
        return;
      }

      await api.profile.updateProfile(updateData);

      // Refresh profile data
      const updatedProfile = await api.profile.getMyProfile();
      setProfile(updatedProfile);

      toast.success("Profile updated successfully");
    } catch (error: any) {
      console.error("Profile update error:", error);
      toast.error(
        "Failed to update profile: " + (error.message || "Unknown error"),
      );
    } finally {
      setSaving(false);
    }
  };

  const handleProfilePictureUpload = async (
    e: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Please upload an image file");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image size must be less than 5MB");
      return;
    }

    setUploading(true);
    try {
      const result = await api.upload.document(file, "profile_pictures");

      // Update profile with new picture URL
      await api.profile.updateProfile({ profile_picture: result.url });

      // Refresh profile data
      const updatedProfile = await api.profile.getMyProfile();
      setProfile(updatedProfile);

      toast.success("Profile picture updated");
    } catch (error: any) {
      console.error("Profile picture upload error:", error);
      toast.error(
        "Failed to upload profile picture: " +
          (error.message || "Unknown error"),
      );
    } finally {
      setUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  };

  const handleChangePassword = async () => {
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      toast.error("New passwords do not match");
      return;
    }

    if (passwordData.newPassword.length < 6) {
      toast.error("New password must be at least 6 characters");
      return;
    }

    setSaving(true);
    try {
      await api.auth.resetPassword(
        passwordData.currentPassword,
        passwordData.newPassword,
      );

      toast.success("Password changed successfully");
      setShowChangePassword(false);
      setPasswordData({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });
    } catch (error: any) {
      console.error("Change password error:", error);
      toast.error(
        "Failed to change password: " + (error.message || "Unknown error"),
      );
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = () => {
    auth.logout();
  };

  const handleDeactivateAccount = async () => {
    if (
      !window.confirm(
        "Are you sure you want to deactivate your account? This action cannot be undone.",
      )
    ) {
      return;
    }

    try {
      await api.profile.deleteProfile();
      toast.success("Account deactivated successfully");
      auth.logout();
    } catch (error: any) {
      console.error("Account deactivation error:", error);
      toast.error(
        "Failed to deactivate account: " + (error.message || "Unknown error"),
      );
    }
  };

  const getPackageInfo = () => {
    if (!profile?.package_id) {
      return { id: 0, name: "No Package", price: 0 };
    }

    const packages = [
      { id: 1, name: "Freelance", price: 1500 },
      { id: 2, name: "Normal", price: 2000 },
      { id: 3, name: "Professional", price: 2500 },
    ];
    return (
      packages.find((p) => p.id === profile.package_id) || {
        id: 0,
        name: "No Package",
        price: 0,
      }
    );
  };

  const isMembershipActive = () => {
    if (!profile?.package_validity) return false;
    return new Date(profile.package_validity) > new Date();
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-teal-50 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-600 mx-auto"></div>
          <p className="mt-4 text-gray-600 dark:text-gray-300">
            Loading profile...
          </p>
        </div>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-teal-50 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600 dark:text-gray-300">
            No profile data found
          </p>
          <button
            onClick={() => router.push("/login")}
            className="mt-4 text-teal-600 dark:text-teal-400 hover:underline"
          >
            Login again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-teal-50 dark:from-gray-900 dark:to-gray-800">
      <nav className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Link href="/dashboard" className="flex items-center">
                <div className="w-8 h-8 bg-gradient-to-r from-teal-500 to-emerald-500 rounded-lg flex items-center justify-center mr-3">
                  <span className="text-white font-bold">SY</span>
                </div>
                <span className="text-xl font-bold text-gray-900 dark:text-white">
                  Subha Yathra
                </span>
              </Link>
            </div>

            <div className="flex items-center space-x-4">
              <Link
                href="/dashboard"
                className="text-gray-600 dark:text-gray-300 hover:text-teal-600 dark:hover:text-teal-400 px-3 py-2 rounded-md text-sm font-medium transition-colors"
              >
                Dashboard
              </Link>
              <Link
                href="/payment"
                className="text-gray-600 dark:text-gray-300 hover:text-teal-600 dark:hover:text-teal-400 px-3 py-2 rounded-md text-sm font-medium transition-colors"
              >
                Payments
              </Link>
              <Link
                href="/tickets"
                className="text-gray-600 dark:text-gray-300 hover:text-teal-600 dark:hover:text-teal-400 px-3 py-2 rounded-md text-sm font-medium transition-colors"
              >
                Support
              </Link>
              <button
                onClick={handleLogout}
                className="flex items-center px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
              >
                <LogOut className="w-4 h-4 mr-2" />
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Profile Settings
          </h1>
          <p className="text-gray-600 dark:text-gray-300 mt-2">
            Manage your account information and preferences
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white flex items-center">
                  <UserIcon className="w-5 h-5 mr-2" />
                  Personal Information
                </h2>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    isMembershipActive()
                      ? "bg-emerald-100 dark:bg-emerald-900/30 text-emerald-800 dark:text-emerald-300"
                      : "bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300"
                  }`}
                >
                  {isMembershipActive() ? "Active Member" : "Inactive"}
                </span>
              </div>

              <ProfileHeader
                profilePicture={profile.profile_picture || ""}
                fullName={profile?.name}
                email={profile?.email}
                isMembershipActive={isMembershipActive()}
                onProfilePictureUpload={handleProfilePictureUpload}
                fileInputRef={fileInputRef}
                uploading={uploading}
              />

              {/* Fixed Errors 2322 by ensuring mobile and panCard are never null/undefined */}
              <LockedFieldsSection
                fullName={profile.name}
                email={profile.email}
                mobileNumber={profile.mobile}
                panCard={profile.pan_number}
                editableProfile={editableProfile}
                errors={errors}
                onInputChange={handleInputChange}
              />

              <EditableFieldsSection
                editableProfile={editableProfile}
                errors={errors}
                onInputChange={handleInputChange}
              />

              <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-700">
                <SaveButton
                  saving={saving}
                  onClick={handleSaveProfile}
                  disabled={Object.keys(editableProfile).length === 0}
                />
              </div>
            </div>

            <MembershipCard
              packageInfo={getPackageInfo()}
              packageExpiry={
                profile.package_validity || new Date().toISOString()
              }
              isMembershipActive={isMembershipActive()}
              onViewHistory={() => router.push("/payment/history")}
              onUpgrade={() => router.push("/packages")}
            />
          </div>

          <div className="space-y-8">
            <SecurityCard
              showChangePassword={showChangePassword}
              setShowChangePassword={setShowChangePassword}
              passwordData={passwordData}
              onPasswordChange={handlePasswordChange}
              onChangePassword={handleChangePassword}
              saving={saving}
            />

            <AccountActionsCard />

            <DangerZoneCard onDeactivateAccount={handleDeactivateAccount} />
          </div>
        </div>
      </main>
    </div>
  );
}
