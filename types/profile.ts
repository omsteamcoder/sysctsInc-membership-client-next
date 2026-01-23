// app/types/profile.ts
export interface ProfileData {
  // User table fields
  id: number;
  name: string;
  email: string;
  mobile: string;
  pan_number: string;
  whatsapp_number?: string;
  
  // Profile table fields
  address?: string;
  city?: string;
  state?: string;
  country?: string;
  pincode?: string;
  dob?: string;
  gender?: string;
  profile_picture?: string;
  marital_status?: string;
  nationality?: string;
  crypto_wallet?: string;
  crypto_exchange?: string;
  wallet_locked?: boolean;
  exchange_locked?: boolean;
  membership_type?: string;
  plan_id?: number;
  plan_validity?: string;
  
  // Computed fields
  is_membership_active?: boolean;
  role_name?: string;
  email_verified?: boolean;
  mobile_verified?: boolean;
  legacy_user_flag?: boolean;
}

export interface EditableProfileFields {
  whatsapp_number?: string;
  address?: string;
  city?: string;
  state?: string;
  country?: string;
  pincode?: string;
  dob?: string;
  gender?: string;
  marital_status?: string;
  nationality?: string;
  crypto_wallet?: string;
  crypto_exchange?: string;
  profile_picture?: string;
}