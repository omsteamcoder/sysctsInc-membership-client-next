// Update your AuthContext initialization
"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { api, User, Profile } from "@/lib/api";
import { toast } from "react-hot-toast";

interface AuthContextType {
  user: User | null;
  profile: Profile | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  refreshProfile: () => Promise<void>;
  isAuthenticated: boolean;
  isAdmin: boolean;
  isTicketHandler: boolean;
  isUser: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  
  // Initialize with null values to avoid hydration mismatch
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);

  // Check if we're on the client side
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (!isClient) return;

    const initAuth = async () => {
      const token = localStorage.getItem("auth_token");
      const storedUser = localStorage.getItem("user");

      if (token) {
        api.setToken(token);
        
        if (storedUser) {
          try {
            const parsedUser = JSON.parse(storedUser);
            setUser(parsedUser);
            
            // Try to fetch fresh profile in background
            refreshProfile();
          } catch (error) {
            console.error("Failed to parse stored user:", error);
            localStorage.removeItem("user");
            localStorage.removeItem("auth_token");
          }
        }
      }
      setLoading(false);
    };

    initAuth();
  }, [isClient]);

  const refreshProfile = async () => {
    try {
      const data = await api.profile.getMyProfile();
      setProfile(data);
    } catch (err) {
      console.warn("Profile not loaded yet");
    }
  };

  const login = async (email: string, password: string) => {
    try {
      const data = await api.auth.login(email, password);

      api.setToken(data.token);
      localStorage.setItem("auth_token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      
      setUser(data.user);
      
      toast.success("Login successful");

      // Check if profile needs to be completed
      try {
        const profile = await api.profile.getMyProfile();
        setProfile(profile);
        
        if (data.user.legacy_user_flag) {
          router.push("/dashboard");
        } else if (!profile.pan_number) {
          router.push("/profile?setup=true");
        } else {
          router.push("/dashboard");
        }
      } catch (error) {
        // Profile doesn't exist yet
        router.push("/profile?setup=true");
      }

    } catch (error: any) {
      throw new Error(error.message || "Login failed");
    }
  };

  const logout = () => {
    setUser(null);
    setProfile(null);
    api.clearToken();
    if (isClient) {
      localStorage.removeItem("auth_token");
      localStorage.removeItem("user");
    }
    router.push("/login");
  };

  const value = {
    user: isClient ? user : null,
    profile: isClient ? profile : null,
    loading: isClient ? loading : true,
    login,
    logout,
    refreshProfile,
    isAuthenticated: isClient ? !!user : false,
    isAdmin: isClient ? user?.role === "admin" : false,
    isTicketHandler: isClient ? user?.role === "ticket_handler" : false,
    isUser: isClient ? (user?.role === "user" || user?.role === "old_user") : false,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}