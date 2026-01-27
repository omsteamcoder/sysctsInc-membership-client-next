// app/components/profile/EditableFieldsSection.tsx
import { Phone, Calendar, MapPin, Globe, Wallet } from "lucide-react";
import React from "react";

interface EditableFieldsSectionProps {
  editableProfile: Record<string, any>;
  errors: Record<string, string>;
  onInputChange: (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => void;
}

export const EditableFieldsSection: React.FC<EditableFieldsSectionProps> = ({
  editableProfile,
  errors,
  onInputChange,
}) => {
  return (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
        Editable Information
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* WhatsApp Number */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            WhatsApp Number
          </label>
          <div className="relative">
            <Phone className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
            <input
              type="tel"
              name="whatsapp_number"
              value={editableProfile.whatsapp_number || ""}
              onChange={onInputChange}
              className={`w-full pl-10 pr-4 py-3 rounded-lg border ${
                errors.whatsapp_number
                  ? "border-red-300 dark:border-red-500 focus:border-red-500 focus:ring-red-500"
                  : "border-gray-300 dark:border-gray-600 focus:border-teal-500 focus:ring-teal-500"
              } bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 transition-colors`}
              placeholder="+91 9876543210"
            />
          </div>
          {errors.whatsapp_number && (
            <p className="mt-1 text-sm text-red-600 dark:text-red-400">
              {errors.whatsapp_number}
            </p>
          )}
        </div>

        {/* Date of Birth */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Date of Birth
          </label>
          <div className="relative">
            <Calendar className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
            <input
              type="date"
              name="dob"
              value={editableProfile.dob || ""}
              onChange={onInputChange}
              className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:border-teal-500 focus:ring-teal-500 focus:ring-2 transition-colors"
            />
          </div>
        </div>

        {/* Gender */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Gender
          </label>
          <select
            name="gender"
            value={editableProfile.gender || ""}
            onChange={onInputChange}
            className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:border-teal-500 focus:ring-teal-500 focus:ring-2 transition-colors"
          >
            <option value="">Select Gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
            <option value="prefer_not_to_say">Prefer not to say</option>
          </select>
        </div>

        {/* Marital Status */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Marital Status
          </label>
          <select
            name="marital_status"
            value={editableProfile.marital_status || ""}
            onChange={onInputChange}
            className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:border-teal-500 focus:ring-teal-500 focus:ring-2 transition-colors"
          >
            <option value="">Select Status</option>
            <option value="single">Single</option>
            <option value="married">Married</option>
            <option value="divorced">Divorced</option>
            <option value="widowed">Widowed</option>
          </select>
        </div>

        {/* Address */}
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Address
          </label>
          <div className="relative">
            <MapPin className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
            <input
              type="text"
              name="address"
              value={editableProfile.address || ""}
              onChange={onInputChange}
              className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:border-teal-500 focus:ring-teal-500 focus:ring-2 transition-colors"
              placeholder="Street Address"
            />
          </div>
        </div>

        {/* City */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            City
          </label>
          <input
            type="text"
            name="city"
            value={editableProfile.city || ""}
            onChange={onInputChange}
            className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:border-teal-500 focus:ring-teal-500 focus:ring-2 transition-colors"
            placeholder="City"
          />
        </div>

        {/* State */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            State
          </label>
          <input
            type="text"
            name="state"
            value={editableProfile.state || ""}
            onChange={onInputChange}
            className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:border-teal-500 focus:ring-teal-500 focus:ring-2 transition-colors"
            placeholder="State"
          />
        </div>

        {/* Country */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Country
          </label>
          <input
            type="text"
            name="country"
            value={editableProfile.country || ""}
            onChange={onInputChange}
            className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:border-teal-500 focus:ring-teal-500 focus:ring-2 transition-colors"
            placeholder="Country"
          />
        </div>

        {/* Pincode */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Pincode
          </label>
          <input
            type="text"
            name="pincode"
            value={editableProfile.pincode || ""}
            onChange={onInputChange}
            className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:border-teal-500 focus:ring-teal-500 focus:ring-2 transition-colors"
            placeholder="PIN Code"
            maxLength={6}
          />
        </div>

        {/* Nationality */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Nationality
          </label>
          <div className="relative">
            <Globe className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
            <input
              type="text"
              name="nationality"
              value={editableProfile.nationality || ""}
              onChange={onInputChange}
              className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:border-teal-500 focus:ring-teal-500 focus:ring-2 transition-colors"
              placeholder="Nationality"
            />
          </div>
        </div>
      </div>

      {/* Crypto Information Section */}
      <div className="mt-8 pt-8 border-t border-gray-200 dark:border-gray-700">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
          <Wallet className="w-5 h-5 mr-2" />
          Crypto Information
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* BSC USDT BEP20 Wallet Address */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              BSC USDT BEP20 Wallet Address
            </label>
            <div className="relative">
              <Wallet className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
              <input
                type="text"
                name="crypto_wallet"
                value={editableProfile.crypto_wallet || ""}
                onChange={onInputChange}
                className={`w-full pl-10 pr-4 py-3 rounded-lg border ${
                  errors.crypto_wallet
                    ? "border-red-300 dark:border-red-500 focus:border-red-500 focus:ring-red-500"
                    : "border-gray-300 dark:border-gray-600 focus:border-teal-500 focus:ring-teal-500"
                } bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 transition-colors`}
                placeholder="0x..."
              />
            </div>
            {errors.crypto_wallet && (
              <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                {errors.crypto_wallet}
              </p>
            )}
            <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
              For crypto trading
            </p>
          </div>

          {/* Exchange Address */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              BSC USDT BEP20 Exchange Address
            </label>
            <div className="relative">
              <Globe className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
              <input
                type="text"
                name="crypto_exchange"
                value={editableProfile.crypto_exchange || ""}
                onChange={onInputChange}
                className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:border-teal-500 focus:ring-teal-500 focus:ring-2 transition-colors"
                placeholder="BSC USDT BEP20 Exchange Address"
              />
            </div>
            <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
              For trading settlements
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
