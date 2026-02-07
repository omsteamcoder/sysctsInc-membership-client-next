// /app/dashboard/page.tsx - ADD PROTECTED ROUTE WRAPPER
"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/contexts/AuthContext";
import { api, Payment, Ticket, plan } from "@/lib/api";
import {
  Users,
  CreditCard,
  MessageSquare,
  Package,
  LogOut,
  Calendar,
  TrendingUp,
  Activity,
  ArrowUpRight,
  Clock,
  CheckCircle,
  AlertCircle,
  Loader2,
  ExternalLink,
} from "lucide-react";
import ProtectedRoute from "@/components/ProtectedRoute";
import { MembershipStatus } from "@/components/dashboard/MembershipStatus";
interface DashboardStats {
  totalUsers: number;
  activePayments: number;
  openTickets: number;
  totalRevenue: number;
  recentPayments: Payment[];
  recentTickets: Ticket[];
  currentPlan: plan | null;
  planExpiry: string | null; // This should accept null
}

export default function DashboardPage() {
  const router = useRouter();
  const { user, logout } = useAuth();
  const [loading, setLoading] = useState(true);

  // Then in your component:
  const [stats, setStats] = useState<DashboardStats>({
    totalUsers: 0,
    activePayments: 0,
    openTickets: 0,
    totalRevenue: 0,
    recentPayments: [] as Payment[],
    recentTickets: [] as Ticket[],
    currentPlan: null,
    planExpiry: null,
  });

  useEffect(() => {
    if (user) {
      fetchDashboardData();
    }
  }, [user]);

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      // Fetch data in parallel
      const [payments, tickets, profile] = await Promise.all([
        api.payments.getMyPayments().catch(() => []),
        api.tickets.getMyTickets().catch(() => []),
        api.profile.getMyProfile().catch(() => null),
      ]);

      // Get current active plan
      let currentPlan = null;
      let planExpiry = null;

      if (profile?.plan_id) {
        try {
          currentPlan = await api.plans.getById(profile.plan_id);
          // Handle undefined by converting to null
          planExpiry = profile.plan_validity || null;
        } catch (error) {
          console.error("Failed to fetch plan details:", error);
        }
      }

      // Calculate stats
      const activePayments = payments.filter(
        (p) =>
          p.status === "COMPLETED" &&
          new Date(p.created_at) >
            new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
      ).length;

      const openTickets = tickets.filter(
        (t) => t.status === "OPEN" || t.status === "IN_PROGRESS",
      ).length;

      const totalRevenue = payments
        .filter((p) => p.status === "COMPLETED")
        .reduce((sum, p) => sum + Number(p.amount), 0);

      setStats({
        totalUsers: 0,
        activePayments,
        openTickets,
        totalRevenue,
        recentPayments: payments.slice(0, 5),
        recentTickets: tickets.slice(0, 5),
        currentPlan,
        planExpiry, // Now this is definitely string | null
      });
    } catch (error) {
      console.error("Failed to fetch dashboard data:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-teal-50 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="animate-spin h-12 w-12 text-teal-600 mx-auto" />
          <p className="mt-4 text-gray-600 dark:text-gray-300">
            Loading dashboard...
          </p>
        </div>
      </div>
    );
  }

  // Quick action cards
  const quickActions = [
    {
      title: "Complete Profile",
      description: "Finish setting up your account",
      icon: Users,
      color: "from-teal-500 to-emerald-500",
      href: "/profile",
      disabled: false,
    },
    {
      title: "Buy Package",
      description: "Purchase membership package",
      icon: Package,
      color: "from-blue-500 to-indigo-500",
      href: "/payment",
      disabled: false,
    },
    {
      title: "Get Support",
      description: "Create a support ticket",
      icon: MessageSquare,
      color: "from-purple-500 to-pink-500",
      href: "/tickets",
      disabled: false,
    },
  ];

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-teal-50 dark:from-gray-900 dark:to-gray-800">
        {/* Navigation */}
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
                <div className="hidden md:flex items-center space-x-4">
                  <Link
                    href="/profile"
                    className="text-gray-600 dark:text-gray-300 hover:text-teal-600 dark:hover:text-teal-400 px-3 py-2 rounded-md text-sm font-medium transition-colors"
                  >
                    Profile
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
                  <Link
                    href="/blogs"
                    className="text-gray-600 dark:text-gray-300 hover:text-teal-600 dark:hover:text-teal-400 px-3 py-2 rounded-md text-sm font-medium transition-colors"
                  >
                    Blogs
                  </Link>
                </div>
                <div className="relative group">
                  <button className="flex items-center space-x-2 text-gray-700 dark:text-gray-300">
                    <div className="w-8 h-8 bg-gradient-to-r from-teal-500 to-emerald-500 rounded-full flex items-center justify-center">
                      <span className="text-white text-sm font-bold">
                        {user?.name?.charAt(0)?.toUpperCase() || "U"}
                      </span>
                    </div>
                    <span className="hidden md:inline text-sm font-medium">
                      {user?.name?.split(" ")[0] || "User"}
                    </span>
                  </button>
                  <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                    <div className="p-3 border-b border-gray-100 dark:border-gray-700">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">
                        {user?.name || "User"}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        {user?.email || "No email"}
                      </p>
                    </div>
                    <div className="p-2">
                      <Link
                        href="/profile"
                        className="block px-3 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-md"
                      >
                        Profile Settings
                      </Link>
                      <button
                        onClick={handleLogout}
                        className="w-full text-left px-3 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-md"
                      >
                        Logout
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </nav> */}

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Welcome Section */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                Welcome back, {user?.name || "User"}!
              </h1>
              <p className="text-gray-600 dark:text-gray-300 mt-2">
                Here's what's happening with your account today.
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

          {/* Membership Status */}
          <div className="mb-8">
            <MembershipStatus
              currentPlan={stats.currentPlan}
              planExpiry={stats.planExpiry}
              activePayments={stats.activePayments}
            />
          </div>

          {/* Quick Actions Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {quickActions.map((action, index) => (
              <Link
                key={index}
                href={action.href}
                className={`bg-gradient-to-r ${action.color} rounded-2xl p-6 shadow-lg transition-all hover:shadow-xl transform hover:-translate-y-1`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-white">
                      {action.title}
                    </h3>
                    <p className="text-white/80 mt-2 text-sm">
                      {action.description}
                    </p>
                  </div>
                  <action.icon className="w-8 h-8 text-white/80" />
                </div>
              </Link>
            ))}
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Active Memberships
                  </p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
                    {stats.activePayments}
                  </p>
                </div>
                <div className="p-3 bg-teal-100 dark:bg-teal-900/30 rounded-lg">
                  <Package className="w-6 h-6 text-teal-600 dark:text-teal-400" />
                </div>
              </div>
              <div className="mt-4">
                <Link
                  href="/payment"
                  className="text-sm text-teal-600 dark:text-teal-400 hover:underline flex items-center"
                >
                  View packages <ExternalLink className="w-3 h-3 ml-1" />
                </Link>
              </div>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Open Tickets
                  </p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
                    {stats.openTickets}
                  </p>
                </div>
                <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                  <MessageSquare className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                </div>
              </div>
              <div className="mt-4">
                <Link
                  href="/tickets"
                  className="text-sm text-blue-600 dark:text-blue-400 hover:underline flex items-center"
                >
                  View tickets <ExternalLink className="w-3 h-3 ml-1" />
                </Link>
              </div>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Total Spent
                  </p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
                    ₹{stats.totalRevenue.toLocaleString()}
                  </p>
                </div>
                <div className="p-3 bg-emerald-100 dark:bg-emerald-900/30 rounded-lg">
                  <CreditCard className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
                </div>
              </div>
              <div className="mt-4">
                <Link
                  href="/payment/history"
                  className="text-sm text-emerald-600 dark:text-emerald-400 hover:underline flex items-center"
                >
                  Payment history <ExternalLink className="w-3 h-3 ml-1" />
                </Link>
              </div>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Account Status
                  </p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
                    {user?.email_verified ? "Verified" : "Pending"}
                  </p>
                </div>
                <div className="p-3 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
                  <Users className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                </div>
              </div>
              <div className="mt-4">
                {user?.email_verified ? (
                  <div className="flex items-center text-sm text-green-600 dark:text-green-400">
                    <CheckCircle className="w-4 h-4 mr-1" />
                    <span>Email verified</span>
                  </div>
                ) : (
                  <Link
                    href="/email-verify"
                    className="text-sm text-yellow-600 dark:text-yellow-400 hover:underline flex items-center"
                  >
                    Verify email <AlertCircle className="w-4 h-4 ml-1" />
                  </Link>
                )}
              </div>
            </div>
          </div>

          {/* Recent Activity Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Recent Payments */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-bold text-gray-900 dark:text-white">
                  Recent Payments
                </h2>
                <Link
                  href="/payment"
                  className="text-teal-600 dark:text-teal-400 hover:text-teal-700 dark:hover:text-teal-300 text-sm font-medium"
                >
                  View all
                </Link>
              </div>
              {stats.recentPayments.length === 0 ? (
                <div className="text-center py-8">
                  <CreditCard className="w-12 h-12 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
                  <p className="text-gray-500 dark:text-gray-400">
                    No payments yet
                  </p>
                  <Link
                    href="/payment"
                    className="inline-block mt-2 text-teal-600 dark:text-teal-400 hover:underline text-sm"
                  >
                    Browse packages
                  </Link>
                </div>
              ) : (
                <div className="space-y-4">
                  {stats.recentPayments.map((payment) => (
                    <div
                      key={payment.id}
                      className="flex items-center justify-between p-4 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors border border-gray-100 dark:border-gray-700"
                    >
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white">
                          Payment #{payment.id}
                        </p>
                        <div className="flex items-center gap-2 mt-1">
                          <span
                            className={`text-xs px-2 py-1 rounded-full ${
                              payment.status === "COMPLETED"
                                ? "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300"
                                : payment.status === "PENDING"
                                  ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300"
                                  : "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300"
                            }`}
                          >
                            {payment.status}
                          </span>
                          <span className="text-xs text-gray-500 dark:text-gray-400">
                            {new Date(payment.created_at).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-gray-900 dark:text-white">
                          ₹{Number(payment.amount).toLocaleString()}
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-400 capitalize">
                          {payment.payment_method.toLowerCase()}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Recent Tickets */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-bold text-gray-900 dark:text-white">
                  Recent Support Tickets
                </h2>
                <Link
                  href="/tickets"
                  className="text-teal-600 dark:text-teal-400 hover:text-teal-700 dark:hover:text-teal-300 text-sm font-medium"
                >
                  View all
                </Link>
              </div>
              {stats.recentTickets.length === 0 ? (
                <div className="text-center py-8">
                  <MessageSquare className="w-12 h-12 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
                  <p className="text-gray-500 dark:text-gray-400">
                    No tickets yet
                  </p>
                  <Link
                    href="/tickets"
                    className="inline-block mt-2 text-teal-600 dark:text-teal-400 hover:underline text-sm"
                  >
                    Create a ticket
                  </Link>
                </div>
              ) : (
                <div className="space-y-4">
                  {stats.recentTickets.map((ticket) => (
                    <div
                      key={ticket.id}
                      className="p-4 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors cursor-pointer border border-gray-100 dark:border-gray-700"
                      onClick={() => router.push("/tickets")}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <p className="font-medium text-gray-900 dark:text-white line-clamp-1">
                            {ticket.subject}
                          </p>
                          {ticket.description && (
                            <p className="text-sm text-gray-600 dark:text-gray-300 mt-1 line-clamp-2">
                              {ticket.description}
                            </p>
                          )}
                          <div className="flex items-center gap-2 mt-2">
                            <span
                              className={`text-xs px-2 py-1 rounded-full ${
                                ticket.status === "OPEN"
                                  ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300"
                                  : ticket.status === "IN_PROGRESS"
                                    ? "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300"
                                    : "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300"
                              }`}
                            >
                              {ticket.status.replace("_", " ")}
                            </span>
                            <span className="text-xs text-gray-500 dark:text-gray-400">
                              {new Date(ticket.created_at).toLocaleDateString()}
                            </span>
                            {ticket.priority && (
                              <span
                                className={`text-xs px-2 py-1 rounded-full ${
                                  ticket.priority === "HIGH"
                                    ? "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300"
                                    : ticket.priority === "NORMAL"
                                      ? "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300"
                                      : "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300"
                                }`}
                              >
                                {ticket.priority}
                              </span>
                            )}
                          </div>
                        </div>
                        {ticket.status === "OPEN" && (
                          <Clock className="w-4 h-4 text-yellow-500 ml-2 flex-shrink-0" />
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </main>
      </div>
    </ProtectedRoute>
  );
}
