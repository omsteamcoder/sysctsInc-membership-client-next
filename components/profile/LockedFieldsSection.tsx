"use client";

import React from "react";
import {
  User,
  Mail,
  Phone,
  Shield,
  CheckCircle2,
  CreditCard,
  Landmark,
  IdCard,
} from "lucide-react";

interface LockedFieldsSectionProps {
  fullName: string;
  email: string;
  mobileNumber?: string | null;
  panCard?: string | null;
  aadhaarNumber?: string | null;

  bankDetails?: {
    account_number?: string;
    account_holder_name?: string;
    bank_name?: string;
    branch?: string;
    ifsc_code?: string;
    upi_id?: string;
  };

  kyc_status: string;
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
  aadhaarNumber,
  bankDetails,
  kyc_status,
  editableProfile,
  errors,
  onInputChange,
}) => {
  const isKycVerified = kyc_status === "verified";

  const maskedAadhaar = aadhaarNumber
    ? `XXXX-XXXX-${aadhaarNumber.slice(-4)}`
    : "";

  const maskedAccount = bankDetails?.account_number
    ? `XXXXXX${bankDetails.account_number.slice(-4)}`
    : "";

  return (
    <div className="mb-8 p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center">
          <Shield className="w-5 h-5 mr-2 text-primary" />
          Identity & Verification
        </h3>
        <Badge className="text-[10px] uppercase tracking-wider opacity-60">
          Secured Data
        </Badge>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Full Name */}
        <LockedField
          label="Full Name"
          icon={<User />}
          value={fullName}
          helper
        />

        {/* Email */}
        <LockedField
          label="Email Address"
          icon={<Mail />}
          value={email}
        />

        {/* Mobile */}
        <FieldWrapper label="Mobile Number">
          {mobileNumber ? (
            <InputLocked icon={<Phone />} value={mobileNumber} verified />
          ) : (
            <InputEditable
              name="mobile"
              value={editableProfile.mobile ?? mobileNumber ?? ""}
              onChange={onInputChange}
              error={errors.mobile}
              placeholder="Enter mobile"
              icon={<Phone />}
            />
          )}
        </FieldWrapper>

        {/* PAN */}
        <FieldWrapper label="PAN Number">
          {isKycVerified ? (
            <InputLocked
              icon={<CreditCard />}
              value={panCard || ""}
              verified
            />
          ) : (
            <InputEditable
              name="pan_number"
              value={editableProfile.pan_number ?? panCard ?? ""}
              onChange={onInputChange}
              error={errors.pan_number}
              placeholder="ABCDE1234F"
              icon={<CreditCard />}
              uppercase
              maxLength={10}
            />
          )}
        </FieldWrapper>

        {/* Aadhaar */}
        <FieldWrapper label="Aadhaar Number">
          {isKycVerified ? (
            <InputLocked icon={<IdCard />} value={maskedAadhaar} />
          ) : (
            <InputEditable
              name="aadhaar_number"
              value={editableProfile.aadhaar_number ?? aadhaarNumber ?? ""}
              onChange={onInputChange}
              error={errors.aadhaar_number}
              placeholder="Enter Aadhaar"
              icon={<IdCard />}
              maxLength={12}
            />
          )}
        </FieldWrapper>

        {/* Account Number */}
        <FieldWrapper label="Account Number">
          {isKycVerified ? (
            <InputLocked icon={<Landmark />} value={maskedAccount} />
          ) : (
            <InputEditable
              name="account_number"
              value={
                editableProfile.account_number ??
                bankDetails?.account_number ??
                ""
              }
              onChange={onInputChange}
              error={errors.account_number}
              placeholder="Account Number"
              icon={<Landmark />}
            />
          )}
        </FieldWrapper>

        {/* Account Holder */}
        <FieldWrapper label="Account Holder Name">
          {isKycVerified ? (
            <InputLocked
              icon={<User />}
              value={bankDetails?.account_holder_name || ""}
            />
          ) : (
            <InputEditable
              name="account_holder_name"
              value={
                editableProfile.account_holder_name ??
                bankDetails?.account_holder_name ??
                ""
              }
              onChange={onInputChange}
              error={errors.account_holder_name}
              placeholder="Account Holder Name"
              icon={<User />}
            />
          )}
        </FieldWrapper>

        {/* Bank Name */}
        <FieldWrapper label="Bank Name">
          {isKycVerified ? (
            <InputLocked
              icon={<Landmark />}
              value={bankDetails?.bank_name || ""}
            />
          ) : (
            <InputEditable
              name="bank_name"
              value={
                editableProfile.bank_name ??
                bankDetails?.bank_name ??
                ""
              }
              onChange={onInputChange}
              error={errors.bank_name}
              placeholder="Bank Name"
              icon={<Landmark />}
            />
          )}
        </FieldWrapper>

        {/* Branch */}
        <FieldWrapper label="Branch">
          {isKycVerified ? (
            <InputLocked
              icon={<Landmark />}
              value={bankDetails?.branch || ""}
            />
          ) : (
            <InputEditable
              name="branch"
              value={
                editableProfile.branch ??
                bankDetails?.branch ??
                ""
              }
              onChange={onInputChange}
              error={errors.branch}
              placeholder="Branch"
              icon={<Landmark />}
            />
          )}
        </FieldWrapper>

        {/* IFSC */}
        <FieldWrapper label="IFSC Code">
          {isKycVerified ? (
            <InputLocked
              icon={<CreditCard />}
              value={bankDetails?.ifsc_code || ""}
            />
          ) : (
            <InputEditable
              name="ifsc_code"
              value={
                editableProfile.ifsc_code ??
                bankDetails?.ifsc_code ??
                ""
              }
              onChange={onInputChange}
              error={errors.ifsc_code}
              placeholder="IFSC Code"
              icon={<CreditCard />}
              uppercase
            />
          )}
        </FieldWrapper>
      </div>
    </div>
  );
};

//
// 🔹 SMALL COMPONENTS
//

const FieldWrapper = ({ label, children }: any) => (
  <div className="space-y-2">
    <Label text={label} />
    {children}
  </div>
);

const Label = ({ text }: any) => (
  <label className="text-xs font-black uppercase tracking-widest text-slate-500 dark:text-slate-400">
    {text}
  </label>
);

const LockedField = ({ label, icon, value, helper }: any) => (
  <div className="space-y-2">
    <Label text={label} />
    <InputLocked icon={icon} value={value} />
    {helper && (
      <p className="text-[10px] text-slate-400 italic flex items-center">
        <Shield className="w-3 h-3 mr-1" />
        Locked for membership security
      </p>
    )}
  </div>
);

const InputLocked = ({ icon, value, verified = false }: any) => (
  <div className="relative">
    <div className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400">
      {icon}
    </div>
    <input
      value={value || ""}
      disabled
      className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 text-slate-600 dark:text-slate-400 cursor-not-allowed font-medium"
    />
    {verified && (
      <div className="absolute right-3 top-1/2 -translate-y-1/2">
        <CheckCircle2 className="w-4 h-4 text-emerald-500" />
      </div>
    )}
  </div>
);

const InputEditable = ({
  name,
  value,
  onChange,
  error,
  icon,
  placeholder,
  uppercase,
  maxLength,
}: any) => (
  <>
    <div className="relative">
      <div className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400">
        {icon}
      </div>
      <input
        name={name}
        value={value || ""}
        onChange={onChange}
        placeholder={placeholder}
        maxLength={maxLength}
        className={`w-full pl-10 pr-4 py-3 rounded-xl border transition-all ${
          error
            ? "border-red-500 ring-1 ring-red-500"
            : "border-slate-200 dark:border-slate-700 focus:border-primary focus:ring-1 focus:ring-primary outline-none dark:bg-slate-900"
        } ${uppercase ? "uppercase" : ""}`}
      />
    </div>
    {error && <p className="text-xs text-red-500 font-medium">{error}</p>}
  </>
);

const Badge = ({ children, className }: any) => (
  <span
    className={`px-2 py-1 rounded text-[10px] font-bold border ${className}`}
  >
    {children}
  </span>
);