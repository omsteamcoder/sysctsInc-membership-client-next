// /app/profile/page.tsx - FULLY FIXED VERSION
"use client";

import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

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

export default function ProfileClient() {
  const router = useRouter();
  const { user: authUser, logout, refreshProfile } = useAuth();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [showChangePassword, setShowChangePassword] = useState(false);
  const [planInfo, setPlanInfo] = useState<any>(null);

  const [profile, setProfile] = useState<FlatProfileResponse | null>(null);
  const [editableProfile, setEditableProfile] = useState<EditableProfile>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  useEffect(() => {
    const loadData = async () => {
      const profileData = await api.profile.getMyProfile();
      setProfile(profileData);

      if (profileData.plan_id) {
        const plan = await api.plans.getById(profileData.plan_id);
        setPlanInfo(plan);
      } else {
        setPlanInfo({ id: 0, name: "No plan", price: 0 });
      }
    };

    loadData();
  }, []);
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
  // BASIC
  mobile: data?.mobile || "",
  pan_number: data?.pan_number || "",
  aadhaar_number: data?.aadhaar_number || "",

  // BANK
  account_number: data?.account_number || "",
  account_holder_name: data?.account_holder_name || "",
  bank_name: data?.bank_name || "",
  branch: data?.branch || "",
  ifsc_code: data?.ifsc_code || "",
  upi_id: data?.upi_id || "",

  // EXISTING
  whatsapp_number: data?.whatsapp_number || "",
  address: data?.address || "",
  city: data?.city || "",
  state: data?.state || "",
  country: data?.country || "India",
  pincode: data?.pincode || "",
  dob: data?.dob || "",
  gender: data?.gender || "",
  marital_status: data?.marital_status || "",
  nationality: data?.nationality || "Indian",
  crypto_wallet: data?.crypto_wallet || "",
  crypto_exchange: data?.crypto_exchange || "",
  profile_picture: data?.profile_picture || "",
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

  let newValue = value;

  // ✅ APPLY HERE (THIS IS YOUR QUESTION)
if (name === "mobile" || name === "whatsapp_number") {
    let cleaned = value.replace(/\D/g, "");


  // remove +91 country code
  if (cleaned.startsWith("91") && cleaned.length > 10) {
    cleaned = cleaned.slice(2);
  }

  // remove leading 0
  if (cleaned.startsWith("0") && cleaned.length > 10) {
    cleaned = cleaned.slice(1);
  }

  // limit to 10 digits
  if (cleaned.length > 10) {
    cleaned = cleaned.slice(0, 10);
  }

  newValue = cleaned; // ❗ do NOT slice
}

  // ✅ PAN uppercase
  if (name === "pan_number") {
    newValue = value.toUpperCase();
  }

  setEditableProfile((prev) => ({
    ...prev,
    [name]: newValue,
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

    if (
      editableProfile.mobile &&
      !/^[6-9]\d{9}$/.test(editableProfile.mobile)
    ) {
      newErrors.mobile = "Invalid mobile number (10 digits required)";
    }

if (
  editableProfile.whatsapp_number &&
  (!/^[6-9]\d{9}$/.test(editableProfile.whatsapp_number) ||
    /\s/.test(editableProfile.whatsapp_number))
) {
  newErrors.whatsapp_number =
    "Enter 10 digit number without spaces";
}

    if (
      editableProfile.pan_number &&
      !/^[A-Z]{5}[0-9]{4}[A-Z]$/.test(editableProfile.pan_number.toUpperCase())
    ) {
      newErrors.pan_number = "Invalid PAN format (ABCDE1234F)";
    }

    if (editableProfile.dob) {
      const dobDate = new Date(editableProfile.dob);
      if (dobDate > new Date()) {
        newErrors.dob = "Date of birth cannot be in the future";
      }
    }

    if (editableProfile.pincode && !/^\d{6}$/.test(editableProfile.pincode)) {
      newErrors.pincode = "Invalid Indian pincode (6 digits required)";
    }

    if (
      editableProfile.crypto_wallet &&
      !/^0x[a-fA-F0-9]{40}$/.test(editableProfile.crypto_wallet)
    ) {
      newErrors.crypto_wallet = "Invalid BSC wallet address";
    }

    setErrors(newErrors);

    // 🔥 UX IMPROVEMENTS
    if (Object.keys(newErrors).length > 0) {
      const firstErrorMessage = Object.values(newErrors)[0];
      toast.error(firstErrorMessage);

      const firstField = Object.keys(newErrors)[0];
      const el = document.querySelector(
        `[name="${firstField}"]`,
      ) as HTMLElement;

      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "center" });
        el.focus();
      }

      return false;
    }

    return true;
  };

  const handleSaveProfile = async () => {
    if (!validateProfile()) {
      const firstErrorMessage = Object.values(errors)[0];
      if (firstErrorMessage) {
        toast.error(firstErrorMessage);
      }
      return;
    }
    const updateData = Object.fromEntries(
      Object.entries(editableProfile).filter(
        ([_, value]) => value !== "" && value !== null && value !== undefined,
      ),
    );

    if (Object.keys(updateData).length === 0) {
      toast.error("No changes to save");
      return;
    }

    setSaving(true);

    try {
      await api.profile.updateProfile(updateData);

      const updatedProfile = await api.profile.getMyProfile();
      setProfile(updatedProfile);

      toast.success("Profile updated successfully");
      
    } catch (err) {
      // 🔥 FORCE CONSUMPTION HERE
      const error = err as any;

      const status = error?.statusCode;
      const message =
        error?.message || "Failed to update profile. Please try again.";

      // ✅ HANDLE ALL KNOWN CASES
      if (status === 409) {
        toast.error(message);
        setSaving(false);
        return;
      }

      if (status === 400) {
        toast.error(message);
        setSaving(false);
        return;
      }

      if (status === 401) {
        toast.error("Session expired. Please log in again.");
        setSaving(false);
        return;
      }

      if (status === 403) {
        toast.error("You are not allowed to update this profile.");
        setSaving(false);
        return;
      }

      toast.error(message);
    } finally {
      setSaving(false);
    }
  };



  const handleSubmitKyc = async () => {
  // 🔥 validation
  if (
    !editableProfile.pan_number ||
    !editableProfile.aadhaar_number ||
    !editableProfile.account_number ||
    !editableProfile.ifsc_code
  ) {
    toast.error("Please complete PAN, Aadhaar and Bank details");
    return;
  }

  try {
    setSaving(true);

    await api.kyc.submit(); // ✅ your API

    toast.success("KYC submitted successfully");

    // 🔄 refresh profile
    const updatedProfile = await api.profile.getMyProfile();
    setProfile(updatedProfile);

  } catch (err: any) {
    toast.error(err.message || "KYC submission failed");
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
      toast.error("Please upload an image");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image must be under 5MB");
      return;
    }

    setUploading(true);

    try {
      // 1️⃣ Upload image
      const uploadRes = await api.upload.profilePicture(file);

      // 2️⃣ Save URL to profile
      await api.profile.updateProfile({
        profile_picture: uploadRes.url,
      });

      setProfile((prev) =>
        prev ? { ...prev, profile_picture: uploadRes.url } : prev,
      );

      // 3️⃣ Refresh profile
      await refreshProfile();

      toast.success("Profile picture updated");
    } catch (err: any) {
      toast.error(err.message || "Upload failed");
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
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
      // ✅ Use session-based logged-in change
      // const sessionId = localStorage.getItem("session_id"); // or however you store it
      // if (!sessionId) throw new Error("No active session found");

      await api.auth.changePassword(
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

  const getplanInfo = async () => {
    if (!profile?.plan_id) {
      return { id: 0, name: "No plan", price: 0 };
    }

    try {
      const plan = await api.plans.getById(profile.plan_id);
      return plan;
    } catch (error) {
      console.error("Failed to fetch plan:", error);
      return { id: 0, name: "Unknown plan", price: 0 };
    }
  };

  const isMembershipActive = () => {
    if (!profile?.plan_validity) return false;
    return new Date(profile.plan_validity) > new Date();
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
      {/* <nav className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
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
           
            </div>
          </div>
        </div>
      </nav> */}

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Profile Settings
            </h1>
            <p className="text-gray-600 dark:text-gray-300 mt-2">
              Manage your account information and preferences
            </p>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
          >
            <LogOut className="w-4 h-4 mr-2" />
            Logout
          </button>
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
                  {isMembershipActive() ? "Active Member" : "Inactive Member"}
                </span>
              </div>

    <ProfileHeader
  profilePicture={profile.profile_picture || ""}
  fullName={profile?.name}
  email={profile?.email}
  isMembershipActive={isMembershipActive()}
  isRbaMember={profile?.is_rba_member}      // ✅ ADD THIS
  membershipType={profile?.membership_type} // ✅ OPTIONAL
  kyc_status={profile?.kyc_status}          // ✅ CRITICAL FIX
   onSubmitKyc={handleSubmitKyc} // ✅ IMPORTANT
  memberSince={profile.created_at}  
  onProfilePictureUpload={handleProfilePictureUpload}
  fileInputRef={fileInputRef}
  uploading={uploading}
/>

              {/* Fixed Errors 2322 by ensuring mobile and panCard are never null/undefined */}
          <LockedFieldsSection
  fullName={profile.name}
  email={profile.email}

  panCard={profile.pan_number}
   

  aadhaarNumber={profile.aadhaar_number}   
  bankDetails={{                           
    account_number: profile.account_number,
    account_holder_name: profile.account_holder_name,
    bank_name: profile.bank_name,
    branch: profile.branch,
    ifsc_code: profile.ifsc_code,
    upi_id: profile.upi_id,
  }}
  kyc_status={profile.kyc_status}    
    
  editableProfile={editableProfile}
  errors={errors}
  onInputChange={handleInputChange}
/>




<div className="mt-6 flex flex-col sm:flex-row gap-3">


  {profile.kyc_status === "draft" && (
    <button
      onClick={handleSubmitKyc}
      disabled={saving}
      className="flex-1 sm:flex-none px-6 py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-600 hover:to-emerald-600 transition-all shadow-md disabled:opacity-50"
    >
      Submit KYC
    </button>
  )}
</div>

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
  planInfo={planInfo}
  planExpiry={profile.plan_validity}
  isMembershipActive={isMembershipActive()}
  isRbaMember={profile.is_rba_member}        // ✅ ADD
  membershipType={profile.membership_type}   // ✅ ADD
  onViewHistory={() => router.push("/payment/history")}
  onUpgrade={() => router.push("/plans")}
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

            {/* <AccountActionsCard /> */}

            {/* <DangerZoneCard onDeactivateAccount={handleDeactivateAccount} /> */}
          </div>
        </div>
      </main>
    </div>
  );
}
