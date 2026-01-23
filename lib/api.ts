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
    const headers: HeadersInit = {
      "Content-Type": "application/json",
      ...(this.token && { Authorization: `Bearer ${this.token}` }),
      ...options.headers,
    };

    const url = `${this.baseUrl}${endpoint}`;

    try {
      const response = await fetch(url, {
        ...options,
        headers,
      });

      // Handle 401 - Unauthorized
      if (response.status === 401) {
        if (typeof window !== "undefined") {
          localStorage.removeItem("auth_token");
          localStorage.removeItem("user");
          window.location.href = "/login";
        }
        throw new Error("Session expired. Please login again.");
      }

      const data = await response.json();

      if (!response.ok) {
        const error: ApiError = {
          message: data.message || "An error occurred",
          statusCode: response.status,
          errors: data.errors,
        };
        throw error;
      }

      return data;
    } catch (error) {
      if (error instanceof Error) {
        throw error;
      }
      throw new Error("Network error occurred");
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
          createRazorpayOrder: (data: {
      plan_id: number;
      amount: number;
    }) =>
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
      }>('/payments/razorpay/order', {
        method: 'POST',
        body: JSON.stringify(data),
      }),

    verifyRazorpayPayment: (data: {
      razorpay_order_id: string;
      razorpay_payment_id: string;
      razorpay_signature: string;
    }) =>
      this.request<Payment>('/payments/razorpay/verify', {
        method: 'POST',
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

  // Upload endpoints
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
