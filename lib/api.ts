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
  plan_expiry?: string | null;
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
  status: "PENDING" | "COMPLETED" | "FAILED" | "REFUNDED" | "DUPLICATE";
  invoice_link: string | null;
  razorpay_order_id: string | null;
  razorpay_payment_id: string | null;
  service_type: string;
  created_at: string;
  updated_at: string;
  // Optional joined fields
  user_name?: string;
  user_email?: string;
  plan_name?: string;
  plan_type?: string;
  validity_months?: number;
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
  attachments: string[]; // ADD THIS LINE
  created_at: string;
  updated_at: string;
}

export interface TicketComment {
  id: number;
  ticket_id: number;
  user_id: number;
  comment: string;
  attachments: string[]; // ADD THIS LINE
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
export interface UpdatePaymentDto {
  user_id?: number;
  plan_id?: number;
  amount?: number;
  payment_method?: string;
  status?: string;
  invoice_link?: string;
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
          cache: "no-store", // 🔥 FIX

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

      return this.request<{ message: string }>("/auth/change-password", {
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
// Profile endpoints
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

// 🔥🔥 ADD THIS BLOCK HERE
kyc = {
  submit: () =>
    this.request<{ message: string }>("/kyc/submit", {
      method: "POST",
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

    // Missing endpoints based on the controller implementation:
    getInvoice: (id: number) =>
      this.request<{
        invoice_link: string;
        payment_id: number;
        amount: number;
        status: string;
      }>(`/payments/${id}/invoice`),

    getAllPayments: (filters?: {
      userId?: number;
      status?: string;
      startDate?: string;
      endDate?: string;
    }) => {
      const params = new URLSearchParams();
      if (filters?.userId) params.append("userId", filters.userId.toString());
      if (filters?.status) params.append("status", filters.status);
      if (filters?.startDate) params.append("startDate", filters.startDate);
      if (filters?.endDate) params.append("endDate", filters.endDate);

      return this.request<Payment[]>(
        `/payments${params.toString() ? `?${params.toString()}` : ""}`,
      );
    },

    getUserPayments: (userId: number, filters?: { status?: string }) => {
      const params = new URLSearchParams();
      if (filters?.status) params.append("status", filters.status);

      return this.request<Payment[]>(
        `/payments/user/${userId}${params.toString() ? `?${params.toString()}` : ""}`,
      );
    },

    getPaymentStats: () =>
      this.request<
        Array<{
          status: string;
          count: number;
          total_amount: number;
        }>
      >("/payments/stats/summary"),

    refundPayment: (id: number) =>
      this.request<Payment>(`/payments/${id}/refund`, {
        method: "POST",
      }),

    updatePaymentDetails: (id: number, data: UpdatePaymentDto) =>
      this.request<Payment>(`/payments/${id}`, {
        method: "PUT",
        body: JSON.stringify(data),
      }),

    // Webhook simulation endpoint (for testing)
    simulateWebhook: (data: any, signature: string) =>
      this.request("/payments/webhook", {
        method: "POST",
        headers: {
          "x-razorpay-signature": signature,
        },
        body: JSON.stringify(data),
      }),
  };

  tickets = {
    getMyTickets: () => this.request<Ticket[]>("/tickets/my-tickets"),

    getTicketById: (id: number) => this.request<Ticket>(`/tickets/${id}`),

    // Create ticket with file upload support
    createTicket: (
      data: {
        subject: string;
        description?: string;
        category?: string;
        priority?: string;
      },
      files?: File[],
    ) => {
      const formData = new FormData();

      // Add form fields
      Object.entries(data).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          formData.append(key, value.toString());
        }
      });

      // Add user_id if needed (from localStorage)
      const user = localStorage.getItem("user");
      if (user) {
        const userData = JSON.parse(user);
        formData.append("user_id", userData.id.toString());
      }

      // Add files
      if (files && files.length > 0) {
        files.forEach((file) => {
          formData.append("attachments", file); // Use 'files' instead of 'attachments' to match controller
        });
      }

      return this.request<Ticket>("/tickets", {
        method: "POST",
        body: formData,
      });
    },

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

    // Add comment with file upload support
    addComment: (
      id: number,
      data: {
        comment: string;
      },
      files?: File[],
    ) => {
      const formData = new FormData();

      // Add comment
      formData.append("comment", data.comment);

      // Add files
      if (files && files.length > 0) {
        files.forEach((file) => {
          formData.append("attachments", file);
        });
      }

      return this.request<TicketComment>(`/tickets/${id}/comments`, {
        method: "POST",
        body: formData,
      });
    },

    getComments: (id: number) =>
      this.request<TicketComment[]>(`/tickets/${id}/comments`),

    // New: Upload files separately
    uploadFiles: (files: File[]) => {
      const formData = new FormData();

      files.forEach((file) => {
        formData.append("files", file);
      });

      return this.request<
        Array<{
          url: string;
          filename: string;
          originalname: string;
          mimetype: string;
          size: number;
        }>
      >("/tickets/ticket-uploads", {
        method: "POST",
        body: formData,
      });
    },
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

  // Tours endpoints
  tours = {
    // ===== PUBLIC ENDPOINTS =====

    // Get all tour packages with filters
    getAllPackages: (params?: {
      search?: string;
      category_id?: number;
      category_slug?: string;
      destination_id?: number;
      destination_slug?: string;
      is_active?: boolean;
      is_featured?: boolean;
      is_best_seller?: boolean;
      min_price?: number;
      max_price?: number;
      duration_min?: number;
      duration_max?: number;
      limit?: number;
      offset?: number;
    }) => {
      const queryParams = new URLSearchParams();
      Object.entries(params || {}).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          queryParams.append(key, String(value));
        }
      });
      return this.request<TourPackage[]>(
        `/tours/packages${queryParams.toString() ? `?${queryParams.toString()}` : ""}`,
      );
    },

    // Get featured tours
    getFeaturedTours: (limit?: number) =>
      this.request<TourPackage[]>(
        `/tours/packages/featured${limit ? `?limit=${limit}` : ""}`,
      ),

    // Get tour package by ID
    getPackageById: (id: number) =>
      this.request<TourPackage>(`/tours/packages/${id}`),

    // Get tour package by slug
    getPackageBySlug: (slug: string) =>
      this.request<TourPackage>(`/tours/packages/slug/${slug}`),

    getItineraryDays: (tourId: number) =>
      this.request<TourItineraryDay[]>(`/tours/packages/${tourId}/itinerary`),

    // Get all destinations with filters
    getAllDestinations: (params?: {
      popular?: boolean;
      state?: string;
      is_active?: boolean;
      limit?: number;
    }) => {
      const queryParams = new URLSearchParams();
      Object.entries(params || {}).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          queryParams.append(key, String(value));
        }
      });
      return this.request<TourDestination[]>(
        `/tours/destinations${queryParams.toString() ? `?${queryParams.toString()}` : ""}`,
      );
    },

    // Get popular destinations
    getPopularDestinations: (limit?: number) =>
      this.request<TourDestination[]>(
        `/tours/destinations/popular${limit ? `?limit=${limit}` : ""}`,
      ),

    // Get departures for a tour
    getDepartures: (
      tourId: number,
      params?: {
        from_date?: string;
        to_date?: string;
        available_only?: boolean;
        is_active?: boolean;
      },
    ) => {
      const queryParams = new URLSearchParams();
      if (tourId) queryParams.append("tourId", String(tourId));
      Object.entries(params || {}).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          queryParams.append(key, String(value));
        }
      });
      return this.request<TourDeparture[]>(
        `/tours/departures/${tourId}${queryParams.toString() ? `?${queryParams.toString()}` : ""}`,
      );
    },

    // Get all categories
    getAllCategories: (activeOnly: boolean = true) =>
      this.request<TourCategory[]>(`/tours/categories?active=${activeOnly}`),

    // Get tour itinerary
    getTourItinerary: (tourId: number) =>
      this.request<TourItineraryDay[]>(`/tours/packages/${tourId}/itinerary`),

    // ===== PROTECTED ENDPOINTS (Requires authentication) =====

    // Create tour booking
    createBooking: (data: CreateTourBookingData) =>
      this.request<TourBooking>("/tours/bookings", {
        method: "POST",
        body: JSON.stringify(data),
      }),

    // Get user's bookings
    getUserBookings: (params?: {
      status?: string;
      limit?: number;
      offset?: number;
    }) => {
      const queryParams = new URLSearchParams();
      Object.entries(params || {}).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          queryParams.append(key, String(value));
        }
      });
      return this.request<TourBooking[]>(
        `/tours/my-bookings${queryParams.toString() ? `?${queryParams.toString()}` : ""}`,
      );
    },

    // Create category (admin only)
    createCategory: (data: FormData) =>
      this.request<TourCategory>("/tours/categories", {
        method: "POST",
        body: data,
      }),

    // Update category (admin only)
    updateCategory: (id: number, data: FormData) =>
      this.request<TourCategory>(`/tours/categories/${id}`, {
        method: "PUT",
        body: data,
      }),

    // Delete category (admin only)
    deleteCategory: (id: number) =>
      this.request<{ message: string }>(`/tours/categories/${id}`, {
        method: "DELETE",
      }),

    // ===== ADMIN ENDPOINTS =====

    // Destinations admin
    createDestination: (data: any) =>
      this.request<TourDestination>("/tours/destinations", {
        method: "POST",
        body: JSON.stringify(data),
      }),

    getDestinationById: (id: number) =>
      this.request<TourDestination>(`/tours/destinations/${id}`),

    updateDestination: (id: number, data: any) =>
      this.request<TourDestination>(`/tours/destinations/${id}`, {
        method: "PUT",
        body: JSON.stringify(data),
      }),

    toggleDestinationActive: (id: number) =>
      this.request<TourDestination>(`/tours/destinations/${id}/toggle-active`, {
        method: "PUT",
      }),

    deleteDestination: (id: number) =>
      this.request<{ message: string }>(`/tours/destinations/${id}`, {
        method: "DELETE",
      }),

    // Departures admin
    createDeparture: (data: any) =>
      this.request<TourDeparture>("/tours/departures", {
        method: "POST",
        body: JSON.stringify(data),
      }),

    getDepartureById: (id: number) =>
      this.request<TourDeparture>(`/tours/departures/${id}`),

    updateDeparture: (id: number, data: any) =>
      this.request<TourDeparture>(`/tours/departures/${id}`, {
        method: "PUT",
        body: JSON.stringify(data),
      }),

    toggleDepartureActive: (id: number) =>
      this.request<TourDeparture>(`/tours/departures/${id}/toggle-active`, {
        method: "PUT",
      }),

    deleteDeparture: (id: number) =>
      this.request<{ message: string }>(`/tours/departures/${id}`, {
        method: "DELETE",
      }),

    // Itinerary admin
    createItineraryDay: (data: any) =>
      this.request<TourItineraryDay>("/tours/itinerary", {
        method: "POST",
        body: JSON.stringify(data),
      }),

    updateItineraryDay: (id: number, data: any) =>
      this.request<TourItineraryDay>(`/tours/itinerary/${id}`, {
        method: "PUT",
        body: JSON.stringify(data),
      }),

    deleteItineraryDay: (id: number) =>
      this.request<{ message: string }>(`/tours/itinerary/${id}`, {
        method: "DELETE",
      }),

    // Bookings admin
    getAllBookings: (params?: {
      status?: string;
      from_date?: string;
      to_date?: string;
      search?: string;
      limit?: number;
      offset?: number;
    }) => {
      const queryParams = new URLSearchParams();
      Object.entries(params || {}).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          queryParams.append(key, String(value));
        }
      });
      return this.request<TourBooking[]>(
        `/tours/bookings${queryParams.toString() ? `?${queryParams.toString()}` : ""}`,
      );
    },

    getBookingById: (id: number) =>
      this.request<TourBooking>(`/tours/bookings/${id}`),

    updateBookingStatus: (
      id: number,
      data: { status: string; notes?: string },
    ) =>
      this.request<TourBooking>(`/tours/bookings/${id}/status`, {
        method: "PUT",
        body: JSON.stringify(data),
      }),

    // Tour packages admin
    createTourPackage: (data: FormData) =>
      this.request<TourPackage>("/tours", {
        method: "POST",
        body: data,
      }),

    updateTourPackage: (id: number, data: FormData) =>
      this.request<TourPackage>(`/tours/${id}`, {
        method: "PUT",
        body: data,
      }),

    deleteTourPackage: (id: number) =>
      this.request<{ message: string }>(`/tours/${id}`, {
        method: "DELETE",
      }),

    updateGallery: (id: number, images: File[]) => {
      const formData = new FormData();
      images.forEach((image) => {
        formData.append("images", image);
      });
      return this.request<TourPackage>(`/tours/${id}/gallery`, {
        method: "POST",
        body: formData,
      });
    },

    removeGalleryImage: (id: number, imageIndex: number) =>
      this.request<{ message: string }>(`/tours/${id}/gallery/${imageIndex}`, {
        method: "DELETE",
      }),

    // Stats
    getTourStats: () => this.request<TourStats>("/tours/stats"),

    // ===== LEGACY/COMPATIBILITY ENDPOINTS =====
    // These endpoints from your controller might have different implementations

    // General search (legacy)
    findAll: (params: SearchToursParams) => {
      const queryParams = new URLSearchParams();
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          if (Array.isArray(value)) {
            value.forEach((v) => queryParams.append(key, String(v)));
          } else {
            queryParams.append(key, String(value));
          }
        }
      });
      return this.request<TourPackage[]>(
        `/tours${queryParams.toString() ? `?${queryParams.toString()}` : ""}`,
      );
    },

    // Get by ID (legacy)
    findOne: (id: number) => this.request<TourPackage>(`/tours/${id}`),

    // Get by slug (legacy)
    findBySlug: (slug: string) =>
      this.request<TourPackage>(`/tours/slug/${slug}`),

    // Get stats (legacy)
    getStats: () => this.request<TourStats>("/tours/stats"),
  };
  // Helper method to get departure with details
  getDepartureWithDetails = async (
    departureId: number,
  ): Promise<{
    departure: TourDeparture;
    tour?: TourPackage;
    availableSeats: number;
  }> => {
    try {
      // Get departure by ID
      const departure = await this.tours.getDepartureById(departureId);

      // Get the tour details (you might need to implement this endpoint)
      // For now, we'll try to get tour from departure data or use package ID
      let tour: TourPackage | undefined;
      try {
        // If departure has tour_package_id, fetch the tour
        if ((departure as any).tour_package_id) {
          tour = await this.tours.getPackageById(
            (departure as any).tour_package_id,
          );
        }
      } catch (error) {
        console.warn("Could not fetch tour details:", error);
      }

      const availableSeats = departure.seats_available - departure.seats_booked;

      return {
        departure,
        tour,
        availableSeats,
      };
    } catch (error) {
      console.error("Error getting departure details:", error);
      throw new ApiHttpError(404, "Departure not found");
    }
  };

  // Helper method to get available seats for departure (improved)
  getAvailableSeats = async (departureId: number): Promise<number> => {
    try {
      const departure = await this.tours.getDepartureById(departureId);
      return Math.max(0, departure.seats_available - departure.seats_booked);
    } catch (error) {
      console.error("Error getting available seats:", error);
      return 0;
    }
  };

  // Helper method to get upcoming departures (improved)
  getUpcomingDepartures = async (
    tourId: number,
    limit: number = 5,
  ): Promise<TourDeparture[]> => {
    const now = new Date().toISOString().split("T")[0];
    const departures = await this.tours.getDepartures(tourId, {
      from_date: now,
      available_only: true,
      is_active: true,
    });

    return departures
      .sort(
        (a, b) =>
          new Date(a.departure_date).getTime() -
          new Date(b.departure_date).getTime(),
      )
      .slice(0, limit);
  };

  // Helper method to check departure availability
  checkDepartureAvailability = async (
    departureId: number,
    requiredSeats: number,
  ): Promise<{
    available: boolean;
    availableSeats: number;
    departure?: TourDeparture;
    message?: string;
  }> => {
    try {
      const departure = await this.tours.getDepartureById(departureId);

      // Check if departure is active
      if (!departure.is_active) {
        return {
          available: false,
          availableSeats: 0,
          departure,
          message: "This departure is not active",
        };
      }

      // Check cutoff date
      const departureDate = new Date(departure.departure_date);
      const cutoffDate = new Date(departureDate);
      cutoffDate.setDate(cutoffDate.getDate() - departure.cut_off_days);

      if (new Date() > cutoffDate) {
        return {
          available: false,
          availableSeats: 0,
          departure,
          message: `Booking cutoff has passed (${departure.cut_off_days} days before departure)`,
        };
      }

      const availableSeats = departure.seats_available - departure.seats_booked;

      if (availableSeats < requiredSeats) {
        return {
          available: false,
          availableSeats,
          departure,
          message: `Only ${availableSeats} seat${availableSeats !== 1 ? "s" : ""} available`,
        };
      }

      return {
        available: true,
        availableSeats,
        departure,
      };
    } catch (error) {
      console.error("Error checking departure availability:", error);
      return {
        available: false,
        availableSeats: 0,
        message: "Error checking departure availability",
      };
    }
  };

  // Helper method to get departure dates for a tour
  getTourDepartureDates = async (
    tourId: number,
    monthsAhead: number = 6,
  ): Promise<{
    upcoming: TourDeparture[];
    past: TourDeparture[];
    nearest: TourDeparture | null;
  }> => {
    try {
      const now = new Date();
      const futureDate = new Date();
      futureDate.setMonth(futureDate.getMonth() + monthsAhead);

      const departures = await this.tours.getDepartures(tourId, {
        from_date: now.toISOString().split("T")[0],
        to_date: futureDate.toISOString().split("T")[0],
        is_active: true,
      });

      const upcoming = departures
        .filter((d) => new Date(d.departure_date) >= now)
        .sort(
          (a, b) =>
            new Date(a.departure_date).getTime() -
            new Date(b.departure_date).getTime(),
        );

      const past = departures
        .filter((d) => new Date(d.departure_date) < now)
        .sort(
          (a, b) =>
            new Date(b.departure_date).getTime() -
            new Date(a.departure_date).getTime(),
        );

      const nearest = upcoming.length > 0 ? upcoming[0] : null;

      return { upcoming, past, nearest };
    } catch (error) {
      console.error("Error getting departure dates:", error);
      return { upcoming: [], past: [], nearest: null };
    }
  };

  // Helper method to check if user can book tour (improved)
  canBookTour = async (
    tourId: number,
    departureId: number,
    participantsCount: number,
  ): Promise<{
    canBook: boolean;
    reason?: string;
    availableSeats?: number;
    minParticipants?: number;
    maxParticipants?: number;
    departure?: TourDeparture;
    tour?: TourPackage;
    cutoffDate?: Date;
  }> => {
    try {
      const [tour, availability] = await Promise.all([
        this.tours.getPackageById(tourId),
        this.checkDepartureAvailability(departureId, participantsCount),
      ]);

      if (!availability.available) {
        return {
          canBook: false,
          reason: availability.message || "Departure not available",
          departure: availability.departure,
          tour,
        };
      }

      if (participantsCount < tour.min_participants) {
        return {
          canBook: false,
          reason: `Minimum ${tour.min_participants} participants required`,
          minParticipants: tour.min_participants,
          departure: availability.departure,
          tour,
        };
      }

      if (tour.max_participants && participantsCount > tour.max_participants) {
        return {
          canBook: false,
          reason: `Maximum ${tour.max_participants} participants allowed`,
          maxParticipants: tour.max_participants,
          departure: availability.departure,
          tour,
        };
      }

      // Calculate cutoff date
      let cutoffDate: Date | undefined;
      if (availability.departure) {
        const departureDate = new Date(availability.departure.departure_date);
        cutoffDate = new Date(departureDate);
        cutoffDate.setDate(
          cutoffDate.getDate() - availability.departure.cut_off_days,
        );
      }

      return {
        canBook: true,
        availableSeats: availability.availableSeats,
        departure: availability.departure,
        tour,
        cutoffDate,
      };
    } catch (error) {
      console.error("Error checking tour booking eligibility:", error);
      return {
        canBook: false,
        reason: "Error checking tour availability",
      };
    }
  };

  // Helper method to book seats on a departure
  bookDepartureSeats = async (
    departureId: number,
    seats: number,
  ): Promise<{
    success: boolean;
    message: string;
    departure?: TourDeparture;
  }> => {
    try {
      // First check availability
      const availability = await this.checkDepartureAvailability(
        departureId,
        seats,
      );

      if (!availability.available || !availability.departure) {
        return {
          success: false,
          message: availability.message || "Not enough seats available",
        };
      }

      // In a real implementation, you would have an endpoint to reserve seats
      // For now, we'll simulate it by updating locally
      // You should create an endpoint like: POST /tours/departures/:id/reserve
      const updatedDeparture: TourDeparture = {
        ...availability.departure,
        seats_booked: availability.departure.seats_booked + seats,
      };

      // Note: This is a simulation. In reality, you'd call an API endpoint
      console.log(`Reserved ${seats} seats on departure ${departureId}`);

      return {
        success: true,
        message: `Successfully reserved ${seats} seat${seats !== 1 ? "s" : ""}`,
        departure: updatedDeparture,
      };
    } catch (error) {
      console.error("Error booking seats:", error);
      return {
        success: false,
        message: "Error booking seats",
      };
    }
  };

  // Helper method to release seats on a departure
  releaseDepartureSeats = async (
    departureId: number,
    seats: number,
  ): Promise<{
    success: boolean;
    message: string;
    departure?: TourDeparture;
  }> => {
    try {
      const departure = await this.tours.getDepartureById(departureId);

      if (departure.seats_booked < seats) {
        return {
          success: false,
          message: `Cannot release ${seats} seats, only ${departure.seats_booked} are booked`,
          departure,
        };
      }

      // In a real implementation, you would have an endpoint to release seats
      // For now, we'll simulate it by updating locally
      const updatedDeparture: TourDeparture = {
        ...departure,
        seats_booked: Math.max(0, departure.seats_booked - seats),
      };

      // Note: This is a simulation. In reality, you'd call an API endpoint
      console.log(`Released ${seats} seats from departure ${departureId}`);

      return {
        success: true,
        message: `Successfully released ${seats} seat${seats !== 1 ? "s" : ""}`,
        departure: updatedDeparture,
      };
    } catch (error) {
      console.error("Error releasing seats:", error);
      return {
        success: false,
        message: "Error releasing seats",
      };
    }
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

  checkTourBookingEligibility: async (): Promise<{
    eligible: boolean;
    missingFields: string[];
    message?: string;
  }> => {
    try {
      const user = api.getUser();
      if (!user) {
        return {
          eligible: false,
          missingFields: ["Login required"],
          message: "Please login to book tours",
        };
      }

      const profile = await api.profile.getMyProfile();
      const missingFields: string[] = [];

      if (!profile.name?.trim()) missingFields.push("Full name");
      if (!profile.mobile?.trim()) missingFields.push("Mobile number");
      if (!profile.email?.trim()) missingFields.push("Email");

      return {
        eligible: missingFields.length === 0,
        missingFields,
        message:
          missingFields.length > 0
            ? `Please complete your profile: ${missingFields.join(", ")}`
            : "You are eligible to book tours",
      };
    } catch (error) {
      console.error("Error checking tour eligibility:", error);
      return {
        eligible: false,
        missingFields: ["Profile incomplete"],
        message: "Unable to verify profile",
      };
    }
  },
};

// Export additional tour-related utilities
export const tourUtils = {
  formatPrice: (price: number): string => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(price);
  },

  formatDate: (dateString: string): string => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  },

  getDurationText: (days: number, nights: number): string => {
    return `${days} Day${days > 1 ? "s" : ""} / ${nights} Night${nights > 1 ? "s" : ""}`;
  },

  getDifficultyColor: (level: string): string => {
    const colors: Record<string, string> = {
      Easy: "bg-green-100 text-green-800",
      Moderate: "bg-yellow-100 text-yellow-800",
      Difficult: "bg-orange-100 text-orange-800",
      Challenging: "bg-red-100 text-red-800",
      Extreme: "bg-purple-100 text-purple-800",
    };
    return colors[level] || "bg-gray-100 text-gray-800";
  },

  getBookingStatusColor: (status: string): string => {
    const colors: Record<string, string> = {
      PENDING: "bg-yellow-100 text-yellow-800",
      CONFIRMED: "bg-green-100 text-green-800",
      COMPLETED: "bg-blue-100 text-blue-800",
      CANCELLED: "bg-red-100 text-red-800",
      REFUNDED: "bg-gray-100 text-gray-800",
    };
    return colors[status] || "bg-gray-100 text-gray-800";
  },

  validateParticipants: (
    participants: TourBookingParticipant[],
  ): {
    isValid: boolean;
    errors: string[];
  } => {
    const errors: string[] = [];

    if (participants.length === 0) {
      errors.push("At least one participant is required");
    }

    participants.forEach((participant, index) => {
      if (!participant.full_name?.trim()) {
        errors.push(`Participant ${index + 1}: Full name is required`);
      }
      if (!participant.age || participant.age < 1 || participant.age > 100) {
        errors.push(`Participant ${index + 1}: Valid age (1-100) is required`);
      }
      if (participant.age < 18 && !participant.emergency_contact?.trim()) {
        errors.push(
          `Participant ${index + 1}: Emergency contact is required for minors`,
        );
      }
    });

    return {
      isValid: errors.length === 0,
      errors,
    };
  },
  // New departure utilities
  formatDepartureDate: (departureDate: string, endDate?: string): string => {
    const start = new Date(departureDate);
    const end = endDate ? new Date(endDate) : null;

    const startStr = start.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });

    if (end) {
      const endStr = end.toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: start.getFullYear() !== end.getFullYear() ? "numeric" : undefined,
      });
      return `${startStr} - ${endStr}`;
    }

    return startStr;
  },

  getDaysUntilDeparture: (departureDate: string): number => {
    const departure = new Date(departureDate);
    const now = new Date();
    const diffTime = departure.getTime() - now.getTime();
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  },

  getDepartureStatus: (
    departure: TourDeparture,
  ): {
    status: "available" | "limited" | "sold_out" | "inactive" | "cutoff_passed";
    label: string;
    color: string;
  } => {
    if (!departure.is_active) {
      return {
        status: "inactive",
        label: "Inactive",
        color: "bg-gray-100 text-gray-800",
      };
    }

    const availableSeats = departure.seats_available - departure.seats_booked;

    // Check cutoff
    const departureDate = new Date(departure.departure_date);
    const cutoffDate = new Date(departureDate);
    cutoffDate.setDate(cutoffDate.getDate() - departure.cut_off_days);

    if (new Date() > cutoffDate) {
      return {
        status: "cutoff_passed",
        label: "Booking Closed",
        color: "bg-red-100 text-red-800",
      };
    }

    if (availableSeats <= 0) {
      return {
        status: "sold_out",
        label: "Sold Out",
        color: "bg-red-100 text-red-800",
      };
    }

    if (availableSeats <= 3) {
      return {
        status: "limited",
        label: `Only ${availableSeats} left`,
        color: "bg-yellow-100 text-yellow-800",
      };
    }

    return {
      status: "available",
      label: "Available",
      color: "bg-green-100 text-green-800",
    };
  },

  calculateCutoffDate: (departureDate: string, cutOffDays: number): Date => {
    const date = new Date(departureDate);
    date.setDate(date.getDate() - cutOffDays);
    return date;
  },

  formatCutoffDate: (departureDate: string, cutOffDays: number): string => {
    const cutoff = tourUtils.calculateCutoffDate(departureDate, cutOffDays);
    const daysUntil = tourUtils.getDaysUntilDeparture(departureDate);

    if (cutoff < new Date()) {
      return "Booking closed";
    }

    const cutoffStr = cutoff.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
    });

    return `Book by ${cutoffStr} (${daysUntil - cutOffDays} days left)`;
  },
};
