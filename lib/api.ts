// /lib/api.ts
const API_BASE = process.env.NEXT_PUBLIC_API_URL;

// Types based on your database schema
export interface User {
  id: number;
  name: string;
  role: string;
  email: string;
  mobile: string | null;
  role_id: number;
  legacy_user_flag: boolean;
  email_verified: boolean;
  mobile_verified: boolean;
  pan_number?: string;
  whatsapp_number?: string;
  referral_code?: string;
  individual_no?: string;
  created_at: string;
  last_login_at: string | null;
  registration_source?: string;
  image?: string;
}

export interface Profile {
  id: number;
  user_id: number;
  address?: string;
  city?: string;
  state?: string;
  country?: string;
  pincode?: string;
  membership_type?: string;
  plan_id?: number;
  plan_validity?: string;
  crypto_wallet?: string;
  crypto_exchange?: string;
  dob?: string;
  gender?: string;
  profile_picture?: string;
  marital_status?: string;
  nationality?: string;
  whatsapp_number?: string; // ADDED THIS LINE TO FIX ERROR 2353 & 2339
  wallet_locked: boolean;
  exchange_locked: boolean;
  created_at: string;
  updated_at: string;
}

export interface plan {
  id: number;
  name: string;
  type: string;
  price: number;
  validity_months: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface Payment {
  id: number;
  user_id: number;
  plan_id: number;
  amount: number;
  payment_method: string;
  status: "PENDING" | "COMPLETED" | "FAILED";
  invoice_link?: string;
  service_type?: string;
  gst_invoice: boolean;
  created_at: string;
  updated_at: string;
}

export interface Ticket {
  id: number;
  user_id: number;
  subject: string;
  description?: string;
  category?: string;
  status: "OPEN" | "IN_PROGRESS" | "RESOLVED" | "CLOSED";
  priority: "LOW" | "NORMAL" | "HIGH" | "URGENT";
  assigned_admin?: number;
  created_at: string;
  updated_at: string;
}

export interface TicketComment {
  id: number;
  ticket_id: number;
  user_id: number;
  comment: string;
  created_at: string;
}

export interface Blog {
  id: string;
  slug: string;
  title: string;
  excerpt?: string;
  content?: string;
  author?: string;
  category?: string;
  image?: string;
  read_time?: string;
  published_date?: string;
  featured: boolean;
  is_published: boolean;
  created_at: string;
  updated_at: string;
}

// Add these types to your existing types section

export interface TourCategory {
  id: number;
  name: string;
  slug: string;
  description?: string;
  image_url?: string;
  is_active: boolean;
  display_order: number;
  meta_title?: string;
  meta_description?: string;
  created_at: string;
  updated_at: string;
}

export interface TourDestination {
  id: number;
  name: string;
  slug: string;
  state: string;
  description?: string;
  highlights?: string;
  best_time_to_visit?: string;
  image_url?: string;
  gallery: any[];
  is_popular: boolean;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface TourPackage {
  id: number;
  name: string;
  slug: string;
  category_id: number;
  category_name?: string;
  category_slug?: string;
  short_description?: string;
  detailed_description?: string;
  duration_days: number;
  duration_nights: number;
  difficulty_level: string;
  min_participants: number;
  max_participants?: number;
  base_price: number;
  discounted_price?: number;
  is_discount_active: boolean;
  commission_percentage: number;
  includes: string[];
  excludes: string[];
  highlights: string[];
  itinerary: any[];
  main_image?: string;
  gallery: any[];
  destinations: TourDestination[];
  departures: TourDeparture[];
  itinerary_days?: TourItineraryDay[];
  reviews?: TourReview[];
  is_active: boolean;
  is_featured: boolean;
  is_best_seller: boolean;
  meta_title?: string;
  meta_description?: string;
  meta_keywords: string[];
  created_at: string;
  updated_at: string;
}

export interface TourDeparture {
  id: number;
  departure_date: string;
  end_date: string;
  seats_available: number;
  seats_booked: number;
  is_active: boolean;
  cut_off_days: number;
  special_notes?: string;
  created_at: string;
  updated_at: string;
}

export interface TourItineraryDay {
  id: number;
  day_number: number;
  title: string;
  description: string;
  accommodation_type?: string;
  meal_plan?: string;
  activities: string[];
  distance_covered?: string;
  images: string[];
}

export interface TourReview {
  id: number;
  user_id: number;
  user_name?: string;
  rating: number;
  title?: string;
  review?: string;
  is_verified: boolean;
  created_at: string;
}

export interface TourBookingParticipant {
  full_name: string;
  age: number;
  gender?: string;
  id_proof_type?: string;
  id_proof_number?: string;
  emergency_contact?: string;
  medical_conditions?: string;
  dietary_preferences?: string;
  room_sharing_preference?: string;
}

export interface TourBooking {
  id: number;
  booking_reference: string;
  user_id: number;
  tour_package_id: number;
  departure_id: number;
  total_participants: number;
  participants_details: TourBookingParticipant[];
  special_requirements?: string;
  package_price_per_person: number;
  total_amount: number;
  discount_amount: number;
  final_amount: number;
  commission_amount: number;
  payment_status: string;
  payment_method?: string;
  payment_id?: string;
  booking_status: string;
  cancellation_reason?: string;
  cancellation_date?: string;
  admin_notes?: string;
  created_at: string;
  updated_at: string;
  tour_name?: string;
  tour_slug?: string;
  tour_image?: string;
  departure_date?: string;
  end_date?: string;
}

export interface SearchToursParams {
  is_active?: boolean;
  category_id?: number;
  category_slug?: string;
  destination_id?: number;
  destination_slug?: string;
  is_featured?: boolean;
  is_best_seller?: boolean;
  min_price?: number;
  max_price?: number;
  duration_min?: number;
  duration_max?: number;
  search?: string;
  limit?: number;
  offset?: number;
  noCache?: boolean;
}

export interface CreateTourBookingData {
  tour_package_id: number;
  departure_id: number;
  total_participants: number;
  participants_details: TourBookingParticipant[];
  special_requirements?: string;
  payment_method?: string;
}

export interface TourStats {
  active_tours: number;
  active_categories: number;
  active_destinations: number;
  confirmed_bookings: number;
  completed_bookings: number;
  total_revenue: number;
}

export interface AuthResponse {
  token: string;
  user: User;
}

export interface ApiError {
  message: string;
  statusCode: number;
  errors?: Record<string, string[]>;
}

export type ProfileWithUser = Profile & {
  user: User;
};
export type FlatProfileResponse = Profile &
  User & {
    role_name?: string;
    is_membership_active?: boolean;
  };

export type EditableProfile = Partial<Profile> & {
  mobile?: string;
  pan_number?: string;
  whatsapp_number?: string;
};
class ApiHttpError extends Error {
  statusCode: number;
  errors?: any;

  constructor(statusCode: number, message: string, errors?: any) {
    super(message);
    this.name = "ApiHttpError";
    this.statusCode = statusCode;
    this.errors = errors;
  }
}
// API Client
class ApiClient {
  private baseUrl: string;
  private token: string | null;

  constructor() {
    this.baseUrl = API_BASE || "";
    this.token =
      typeof window !== "undefined" ? localStorage.getItem("auth_token") : null;
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {},
  ): Promise<T> {
    const url = `${this.baseUrl}${endpoint}`;

    const isFormData =
      typeof FormData !== "undefined" && options.body instanceof FormData;

    const headers: HeadersInit = {
      ...(this.token && { Authorization: `Bearer ${this.token}` }),
      ...(isFormData ? {} : { "Content-Type": "application/json" }),
      ...options.headers,
    };

    try {
      const response = await fetch(url, {
        ...options,
        headers,
      });

      let data: any = null;
      try {
        data = await response.json();
      } catch {
        // allow empty body (204 etc)
      }

      if (response.status === 401) {
        if (typeof window !== "undefined") {
          localStorage.removeItem("auth_token");
          localStorage.removeItem("user");
        }
        throw new ApiHttpError(401, "Session expired. Please login again.");
      }

      if (!response.ok) {
        throw new ApiHttpError(
          response.status,
          data?.message || "An error occurred",
          data?.errors,
        );
      }

      return data as T;
    } catch (error: any) {
      if (error instanceof ApiHttpError) {
        throw error;
      }

      throw new ApiHttpError(0, "Network error. Please check your connection.");
    }
  }

  setToken(token: string | null) {
    this.token = token;
    if (token && typeof window !== "undefined") {
      localStorage.setItem("auth_token", token);
    } else if (typeof window !== "undefined") {
      localStorage.removeItem("auth_token");
    }
  }

  clearToken() {
    this.token = null;
    if (typeof window !== "undefined") {
      localStorage.removeItem("auth_token");
      localStorage.removeItem("user");
    }
  }

  // Auth endpoints
  auth = {
    login: (email: string, password: string) =>
      this.request<AuthResponse>("/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      }),
    canBookTours: async (): Promise<boolean> => {
      try {
        const profile = await api.profile.getMyProfile();
        // Check if required profile fields are filled
        return !!(profile.name && profile.email && profile.mobile);
      } catch (error) {
        console.error("Error checking tour booking eligibility:", error);
        return false;
      }
    },

    // Get user's tour booking eligibility
    getTourEligibility: async () => {
      try {
        const profile = await api.profile.getMyProfile();
        return {
          canBook: !!(profile.name && profile.email && profile.mobile),
          missingFields: [
            !profile.name && "name",
            !profile.email && "email",
            !profile.mobile && "mobile number",
          ].filter(Boolean) as string[],
          suggestions: !profile.mobile
            ? "Add mobile number to receive booking updates"
            : undefined,
        };
      } catch (error) {
        return {
          canBook: false,
          missingFields: ["Unable to verify profile"],
          suggestions: "Complete your profile to book tours",
        };
      }
    },
    register: (data: {
      name: string;
      email: string;
      mobile?: string;
      password: string;
    }) =>
      this.request<AuthResponse>("/auth/register", {
        method: "POST",
        body: JSON.stringify(data),
      }),

    startRegistration: (name: string, email: string) =>
      this.request<{ message: string; userId?: number }>(
        "/auth/start-registration",
        {
          method: "POST",
          body: JSON.stringify({ name, email }),
        },
      ),

    setPassword: (userId: number, token: string, password: string) =>
      this.request<{ message: string }>("/auth/set-password", {
        method: "POST",
        body: JSON.stringify({ userId, token, password }),
      }),
changePassword: (currentPassword: string, newPassword: string) => {
  const token = localStorage.getItem("auth_token");
  if (!token) throw new Error("No active session found");

  return this.request<{ message: string }>("/profile/change-password", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`, // ✅ attach JWT
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ oldPassword: currentPassword, newPassword }),
  });
},
    verifyOtp: (email: string, otp: string) =>
      this.request<{ message: string; token?: string }>("/auth/verify-otp", {
        method: "POST",
        body: JSON.stringify({ email, otp }),
      }),

    verifyEmail: (email: string, token: string) =>
      this.request<{ message: string }>(
        `/auth/verify-email?email=${encodeURIComponent(email)}&token=${encodeURIComponent(token)}`,
      ),

    resendVerification: (email: string) =>
      this.request<{ message: string }>("/auth/resend-verification", {
        method: "POST",
        body: JSON.stringify({ email }),
      }),

    forgotPassword: (email: string) =>
      this.request<{ message: string }>("/auth/forgot-password", {
        method: "POST",
        body: JSON.stringify({ email }),
      }),

    resetPassword: (token: string, password: string) =>
      this.request<{ message: string }>("/auth/reset-password", {
        method: "POST",
        body: JSON.stringify({ token, password }),
      }),

    completeProfile: (email: string, panNumber: string) =>
      this.request<{ message: string }>("/auth/complete-profile", {
        method: "PATCH",
        body: JSON.stringify({ email, panNumber }),
      }),

    getUserStatus: (email: string) =>
      this.request<{
        success: boolean;
        data: {
          exists: boolean;
          email_verified: boolean;
          has_password: boolean;
          user_id?: number;
        };
      }>(`/auth/user-status?email=${encodeURIComponent(email)}`),

    logout: () => {
      this.clearToken();
      return Promise.resolve({ message: "Logged out successfully" });
    },
  };

  // Profile endpoints (user's own profile only)
  profile = {
    getMyProfile: () => this.request<FlatProfileResponse>("/profile"),

    createOrUpdateProfile: (data: Partial<Profile>) =>
      this.request<Profile>("/profile", {
        method: "POST",
        body: JSON.stringify(data),
      }),

    updateProfile: (data: Partial<Profile>) =>
      this.request<Profile>("/profile", {
        method: "PATCH",
        body: JSON.stringify(data),
      }),

    deleteProfile: () =>
      this.request<{ message: string }>("/profile", {
        method: "DELETE",
      }),
  };

  // plans endpoints (public access - only active plans)
  plans = {
    getAll: (activeOnly: boolean = true) =>
      this.request<plan[]>(`/plans${activeOnly ? "?active=true" : ""}`),

    getById: (id: number) => this.request<plan>(`/plans/${id}`),
  };

  // Payments endpoints (user's own payments only)
  payments = {
    getMyPayments: (filters?: {
      status?: string;
      startDate?: string;
      endDate?: string;
    }) => {
      const params = new URLSearchParams();
      if (filters?.status) params.append("status", filters.status);
      if (filters?.startDate) params.append("startDate", filters.startDate);
      if (filters?.endDate) params.append("endDate", filters.endDate);

      return this.request<Payment[]>(
        `/payments/my-payments${params.toString() ? `?${params.toString()}` : ""}`,
      );
    },

    getPaymentHistory: () => this.request<Payment[]>("/payments/history"),

    getPaymentById: (id: number) => this.request<Payment>(`/payments/${id}`),

    createPayment: (data: {
      plan_id: number;
      payment_method: string;
      service_type?: string;
      gst_invoice?: boolean;
    }) =>
      this.request<Payment>("/payments", {
        method: "POST",
        body: JSON.stringify(data),
      }),

    updatePayment: (id: number, data: { status: string }) =>
      this.request<Payment>(`/payments/${id}/status`, {
        method: "PUT",
        body: JSON.stringify(data),
      }),
    createRazorpayOrder: (data: { plan_id: number; amount: number }) =>
      this.request<{
        payment: Payment;
        razorpay_order: {
          id: string;
          amount: number;
          currency: string;
          key: string;
          name: string;
          description: string;
          prefill: {
            name: string;
            email: string;
            contact: string;
          };
          notes: Record<string, string>;
          theme: {
            color: string;
          };
        };
      }>("/payments/razorpay/order", {
        method: "POST",
        body: JSON.stringify(data),
      }),

    verifyRazorpayPayment: (data: {
      razorpay_order_id: string;
      razorpay_payment_id: string;
      razorpay_signature: string;
    }) =>
      this.request<Payment>("/payments/razorpay/verify", {
        method: "POST",
        body: JSON.stringify(data),
      }),
  };

  // Tickets endpoints (user's own tickets only)
  tickets = {
    getMyTickets: () => this.request<Ticket[]>("/tickets/my-tickets"),

    getTicketById: (id: number) => this.request<Ticket>(`/tickets/${id}`),

    createTicket: (data: {
      subject: string;
      description?: string;
      category?: string;
      priority?: string;
    }) =>
      this.request<Ticket>("/tickets", {
        method: "POST",
        body: JSON.stringify(data),
      }),

    updateTicket: (
      id: number,
      data: {
        subject?: string;
        description?: string;
        category?: string;
        status?: string;
        priority?: string;
      },
    ) =>
      this.request<Ticket>(`/tickets/${id}`, {
        method: "PUT",
        body: JSON.stringify(data),
      }),

    addComment: (id: number, comment: string) =>
      this.request<{ message: string }>(`/tickets/${id}/comments`, {
        method: "POST",
        body: JSON.stringify({ comment }),
      }),

    getComments: (id: number) =>
      this.request<TicketComment[]>(`/tickets/${id}/comments`),
  };

  // Blogs endpoints (public access)
  blogs = {
    getAll: () => this.request<Blog[]>("/blogs"),

    getBySlug: (slug: string) => this.request<Blog>(`/blogs/${slug}`),

    // Filter by featured blogs
    getFeatured: () =>
      this.request<Blog[]>("/blogs").then((blogs) =>
        blogs.filter((blog) => blog.featured && blog.is_published),
      ),

    // Filter by category
    getByCategory: (category: string) =>
      this.request<Blog[]>("/blogs").then((blogs) =>
        blogs.filter((blog) => blog.category === category && blog.is_published),
      ),
  };

  upload = {
    resume: (file: File) => {
      const formData = new FormData();
      formData.append("file", file);
      return this.request<{
        success: boolean;
        filename: string;
        path: string;
        url: string;
      }>("/upload/resume", {
        method: "POST",
        body: formData,
        headers: {},
      });
    },

    document: (file: File, type?: string) => {
      const formData = new FormData();
      formData.append("file", file);
      if (type) formData.append("type", type);
      return this.request<{
        success: boolean;
        filename: string;
        path: string;
        url: string;
      }>("/upload/document", {
        method: "POST",
        body: formData,
        headers: {},
      });
    },

    multiple: (files: File[], type?: string) => {
      const formData = new FormData();
      files.forEach((file) => formData.append("files", file));
      if (type) formData.append("type", type);
      return this.request<
        Array<{
          success: boolean;
          filename: string;
          path: string;
          url: string;
        }>
      >("/upload/multiple", {
        method: "POST",
        body: formData,
        headers: {},
      });
    },

    /** 🔥 NEW: Profile picture upload (user-safe) */
    profilePicture: (file: File) => {
      const formData = new FormData();
      formData.append("file", file);

      return this.request<{
        filename: string;
        url: string;
      }>("/profile/profile-picture", {
        method: "POST",
        body: formData,
        headers: {}, // IMPORTANT: do not set Content-Type manually
      });
    },

    getFileUrl: (type: string, filename: string) =>
      `${this.baseUrl}/upload/${type}/${filename}`,

    downloadFile: (type: string, filename: string) =>
      `${this.baseUrl}/upload/download/${type}/${filename}`,

    getFileInfo: (type: string, filename: string) =>
      this.request<{
        filename: string;
        path: string;
        size: number;
        mimetype: string;
        url: string;
      }>(`/upload/info/${type}/${filename}`),

    deleteFile: (type: string, filename: string) =>
      this.request<{ success: boolean; message: string }>(
        `/upload/${type}/${filename}`,
        {
          method: "DELETE",
        },
      ),
  };

  // Dashboard endpoints (Note: You need to check if these endpoints exist in your backend)
  dashboard = {
    getUserStats: () =>
      this.request<{
        totalPayments: number;
        activeplan?: plan;
        ticketsCount: number;
        profileComplete: boolean;
      }>("/dashboard/user-stats"),

    getMyActivities: () =>
      this.request<
        Array<{
          type: "payment" | "ticket" | "profile_update";
          description: string;
          date: string;
        }>
      >("/dashboard/my-activities"),

    getTourStats: () =>
      this.request<{
        active_tours: number;
        active_categories: number;
        active_destinations: number;
        confirmed_bookings: number;
        completed_bookings: number;
        total_revenue: number;
      }>("/tours/stats"),

    // Get user's tour booking summary
    getMyTourSummary: () =>
      this.request<{
        total_bookings: number;
        upcoming_tours: number;
        completed_tours: number;
        total_spent: number;
        favorite_destination?: string;
      }>("/tours/my-summary"),
  };

  // Helper method to check if user is authenticated
  isAuthenticated(): boolean {
    return !!this.token;
  }

  // Helper method to get user info from localStorage
  getUser(): User | null {
    if (typeof window !== "undefined") {
      const userStr = localStorage.getItem("user");
      return userStr ? JSON.parse(userStr) : null;
    }
    return null;
  }

  // Helper method to set user info
  setUser(user: User) {
    if (typeof window !== "undefined") {
      localStorage.setItem("user", JSON.stringify(user));
    }
  }
}

export const api = new ApiClient();

// Auth hooks helper
export const auth = {
  login: async (email: string, password: string) => {
    try {
      const response = await api.auth.login(email, password);
      if (response.token) {
        api.setToken(response.token);
        api.setUser(response.user);
      }
      return response;
    } catch (error) {
      throw error;
    }
  },

  register: async (userData: {
    name: string;
    email: string;
    mobile?: string;
    password: string;
  }) => {
    try {
      const response = await api.auth.register(userData);
      if (response.token) {
        api.setToken(response.token);
        api.setUser(response.user);
      }
      return response;
    } catch (error) {
      throw error;
    }
  },

  logout: () => {
    api.clearToken();
    if (typeof window !== "undefined") {
      window.location.href = "/login";
    }
  },

  checkAuth: () => {
    return api.isAuthenticated();
  },

  getCurrentUser: () => {
    return api.getUser();
  },
};
