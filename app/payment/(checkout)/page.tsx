// page.tsx - UPDATED VERSION WITH BETTER ERROR HANDLING
"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/contexts/AuthContext";
import { api } from "@/lib/api";
import {
  Loader2,
  CheckCircle,
  CreditCard,
  Shield,
  ArrowLeft,
  Smartphone,
  AlertCircle,
} from "lucide-react";
import { ToastAction } from "@/components/ui/toast";
import { Alert, AlertDescription } from "@/components/ui/alert";

declare global {
  interface Window {
    Razorpay: any;
  }
}

interface UserProfile {
  mobile: string | null;
  whatsapp_number?: string | null;
}

export default function PaymentPage() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { toast } = useToast();
  const { user, login, refreshUser, loading: authLoading } = useAuth();

  const [loading, setLoading] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [orderDetails, setOrderDetails] = useState<{
    planId: number;
    planName: string;
    amount: number;
    razorpayOrderId?: string;
    paymentId?: number;
  } | null>(null);

  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [mobileNumber, setMobileNumber] = useState("");
  const [showMobileInput, setShowMobileInput] = useState(false);

  const service = searchParams.get("service") || "membership";
  const planId = searchParams.get("planId");
  const amount = searchParams.get("amount");
  const planName = searchParams.get("planName") || "Membership plan";
  useEffect(() => {
    if (authLoading) return;

    if (!user) {
      router.push(
        "/login?redirect=" + encodeURIComponent(window.location.pathname),
      );
      return;
    }

    const initPaymentPage = async () => {
      const profile = await api.profile.getMyProfile();

      // 🔒 Active plan + no params → block checkout
      if (
        profile.is_membership_active &&
        profile.plan_validity &&
        new Date(profile.plan_validity) > new Date() &&
        !planId
      ) {
        router.push("/dashboard");
        return;
      }

      if (planId && amount) {
        setOrderDetails({
          planId: Number(planId),
          planName: decodeURIComponent(planName),
          amount: Number(amount),
        });

        fetchUserProfile();
      } else {
        router.push("/plans");
      }
    };

    initPaymentPage();
  }, [user, authLoading, planId, amount, planName, router]);

  const fetchUserProfile = async () => {
    try {
      const profile = await api.profile.getMyProfile();
      const userData = api.getUser();

      setUserProfile({
        mobile: profile.mobile || userData?.mobile || null,
        whatsapp_number: profile.whatsapp_number || null,
      });

      // Check if mobile number exists
      const userMobile =
        profile.mobile || userData?.mobile || profile.whatsapp_number;
      if (!userMobile) {
        setShowMobileInput(true);
      } else {
        setMobileNumber(userMobile);
      }
    } catch (error) {
      console.error("Failed to fetch user profile:", error);
      setShowMobileInput(true);
    }
  };

  const loadRazorpayScript = () => {
    return new Promise((resolve) => {
      if (window.Razorpay) {
        resolve(true);
        return;
      }

      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => {
        resolve(true);
      };
      script.onerror = () => {
        resolve(false);
      };
      document.body.appendChild(script);
    });
  };

  const validateMobileNumber = (number: string): boolean => {
    // Basic Indian mobile number validation
    const mobileRegex = /^[6-9]\d{9}$/;
    return mobileRegex.test(number.replace(/\D/g, ""));
  };

  const handleMobileSubmit = () => {
    if (!validateMobileNumber(mobileNumber)) {
      toast({
        title: "Invalid Mobile Number",
        description: "Please enter a valid 10-digit Indian mobile number",
        variant: "destructive",
      });
      return;
    }
    setShowMobileInput(false);
    toast({
      title: "Mobile Number Saved",
      description: "Mobile number has been saved successfully",
    });
  };

  const handlePayment = async () => {
    if (!orderDetails || !user) {
      toast({
        title: "Error",
        description: "Order details or user information is missing",
        variant: "destructive",
      });
      return;
    }

    if (!mobileNumber) {
      setShowMobileInput(true);
      toast({
        title: "Mobile Number Required",
        description: "Please provide your mobile number to proceed",
        variant: "destructive",
      });
      return;
    }

    try {
      // ⛔ HARD GUARD — before loading or payment
      const blocked = await checkActivePlanAndGuard();
      if (blocked) return;

      // ✅ Safe to proceed
      setLoading(true);
      await proceedToPaymentCreation();
    } catch (error: any) {
      handlePaymentError(error);
    }
  };

  const checkActivePlanAndGuard = async (): Promise<boolean> => {
    const profile = await api.profile.getMyProfile();

    if (
      !profile.is_membership_active ||
      !profile.plan_validity ||
      new Date(profile.plan_validity) <= new Date()
    ) {
      return false;
    }

    // ⬇️ From here on, TS KNOWS this is a string
    const planValidity = profile.plan_validity;

    // SAME PLAN → hard stop
    if (profile.plan_id === orderDetails!.planId) {
      toast({
        title: "Plan Already Active",
        description: `Your plan is active until ${new Date(
          planValidity,
        ).toLocaleDateString()}`,
        action: (
          <ToastAction
            altText="Go to Dashboard"
            onClick={() => router.push("/dashboard")}
          >
            Go to Dashboard
          </ToastAction>
        ),
      });

      return true; // ⛔ BLOCK
    }

    // DIFFERENT PLAN → confirm
    toast({
      title: "Active Plan Detected",
      description: `You already have a plan until ${new Date(
        planValidity,
      ).toLocaleDateString()}. Continue anyway?`,
      action: (
        <ToastAction altText="Continue" onClick={handleConfirmedPayment}>
          Continue Anyway
        </ToastAction>
      ),
    });

    return true; // ⛔ BLOCK until user confirms
  };

  const handleConfirmedPayment = async () => {
    setLoading(true);
    await proceedToPaymentCreation();
  };
  const proceedToPaymentCreation = async () => {
    try {
      const orderResponse = await api.payments.createRazorpayOrder({
        plan_id: orderDetails!.planId,
        amount: orderDetails!.amount,
      });

      await initiateRazorpayPayment(orderResponse);
    } catch (error: any) {
      handlePaymentError(error);
    }
  };

  const initiateRazorpayPayment = async (orderResponse: any) => {
    // Load Razorpay script
    const scriptLoaded = await loadRazorpayScript();
    if (!scriptLoaded) {
      throw new Error("Failed to load payment gateway");
    }

    const { payment, razorpay_order } = orderResponse;

    // Update order details
    setOrderDetails((prev) => ({
      ...prev!,
      razorpayOrderId: razorpay_order.id,
      paymentId: payment.id,
    }));

    // Initialize Razorpay checkout
    const options = {
      key: razorpay_order.key,
      amount: razorpay_order.amount,
      currency: razorpay_order.currency,
      name: razorpay_order.name,
      description: razorpay_order.description,
      order_id: razorpay_order.id,
      handler: async (response: any) => {
        try {
          // Verify payment
          const verifiedPayment = await api.payments.verifyRazorpayPayment({
            razorpay_order_id: response.razorpay_order_id,
            razorpay_payment_id: response.razorpay_payment_id,
            razorpay_signature: response.razorpay_signature,
          });

          toast({
            title: "Payment Successful!",
            description: "Your payment has been processed successfully",
          });

          setPaymentSuccess(true);
          await refreshUser();

          // Redirect based on payment status
          setTimeout(() => {
            if (verifiedPayment.status === "COMPLETED") {
              router.push("/dashboard?payment=success");
            } else if (verifiedPayment.status === "DUPLICATE") {
              router.push("/dashboard?payment=duplicate");
            } else {
              router.push("/dashboard");
            }
          }, 3000);
        } catch (error: any) {
          handlePaymentVerificationError(error);
        } finally {
          setLoading(false);
        }
      },
      prefill: {
        name: user?.name || "",
        email: user?.email || "",
        contact: mobileNumber,
      },
      notes: {
        plan_id: orderDetails!.planId.toString(),
        user_id: user!.id.toString(),
        mobile_number: mobileNumber,
      },
      theme: {
        color: "#4F46E5",
      },
      modal: {
        ondismiss: () => {
          setLoading(false);
          toast({
            title: "Payment Cancelled",
            description: "Payment was cancelled by user",
          });
        },
      },
      retry: {
        enabled: true,
        max_count: 2,
      },
      timeout: 300,
      remember_customer: true,
      readonly: {
        contact: !!mobileNumber,
      },
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
  };

  const handlePaymentVerificationError = (error: any) => {
    console.error("Payment verification error:", error);

    if (error.statusCode === 400) {
      if (error.message?.includes("already has an active plan")) {
        toast({
          title: "Active Plan Found",
          description:
            "Payment processed but you already have an active plan. No new plan was activated.",
          variant: "destructive",
        });

        setPaymentSuccess(true);
        setTimeout(() => {
          router.push("/dashboard?payment=duplicate");
        }, 3000);
        return;
      }
    }

    toast({
      title: "Payment Verification Failed",
      description:
        error.message || "Unable to verify payment. Please contact support.",
      variant: "destructive",
    });
  };

  const handlePaymentError = (error: any) => {
    console.error("Payment error:", error);
    setLoading(false);

    let title = "Payment Failed";
    let description = "An error occurred during payment processing.";
    let action = null;

    if (error.statusCode === 400) {
      if (error.message?.includes("already has an active plan")) {
        title = "Active Plan Detected";
        description = error.message;
        action = (
          <ToastAction
            altText="Go to Dashboard"
            onClick={() => router.push("/dashboard")}
          >
            Go to Dashboard
          </ToastAction>
        );
      } else if (
        error.message?.includes("mobile number") ||
        error.message?.includes("contact")
      ) {
        title = "Mobile Number Required";
        description = "Please add a valid mobile number to proceed.";
        setShowMobileInput(true);
      } else {
        description = error.message || description;
      }
    } else if (error.statusCode === 401) {
      title = "Session Expired";
      description = "Please login again to continue.";
      action = (
        <ToastAction altText="Login" onClick={() => router.push("/login")}>
          Login
        </ToastAction>
      );
    } else if (error.statusCode === 500) {
      title = "Server Error";
      description =
        "Our payment server is temporarily unavailable. Please try again later.";
    }

    toast({
      title,
      description,
      variant: "destructive",
      action: action ?? undefined,
    });

    // Set error message for display
    setErrorMessage(description);
  };

  if (authLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-teal-50 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="mb-8">
          <Link
            href="/plans"
            className="inline-flex items-center text-teal-600 dark:text-teal-400 hover:text-teal-700 dark:hover:text-teal-300 transition-colors text-sm"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to plans
          </Link>
        </div>

        <Card className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8">
          <div className="text-center mb-8">
            <div className="w-12 h-12 bg-teal-100 dark:bg-teal-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
              <CreditCard className="w-6 h-6 text-teal-600 dark:text-teal-400" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
              Complete Payment
            </h1>
            <p className="text-gray-600 dark:text-gray-300">
              Secure payment via Razorpay
            </p>
          </div>

          {errorMessage && (
            <Alert variant="destructive" className="mb-6">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{errorMessage}</AlertDescription>
            </Alert>
          )}

          {paymentSuccess ? (
            <div className="text-center py-8">
              <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8 text-green-600 dark:text-green-400" />
              </div>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                Payment Successful!
              </h2>
              <p className="text-gray-600 dark:text-gray-300 mb-6">
                Your payment has been processed successfully.
              </p>
              <div className="animate-pulse">
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Redirecting to dashboard...
                </p>
              </div>
            </div>
          ) : (
            <>
              <div className="bg-gray-50 dark:bg-gray-900 rounded-xl p-6 mb-8">
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600 dark:text-gray-400">
                      Plan:
                    </span>
                    <span className="font-semibold text-gray-900 dark:text-white">
                      {orderDetails?.planName}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600 dark:text-gray-400">
                      Service Type:
                    </span>
                    <span className="font-semibold text-gray-900 dark:text-white capitalize">
                      {service}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600 dark:text-gray-400">
                      Amount:
                    </span>
                    <span className="text-3xl font-bold text-teal-600 dark:text-teal-400">
                      ₹{orderDetails?.amount.toLocaleString() || "0"}
                    </span>
                  </div>

                  {!showMobileInput && mobileNumber && (
                    <div className="flex justify-between items-center text-sm pt-4 border-t border-gray-200 dark:border-gray-700">
                      <span className="text-gray-500 dark:text-gray-400 flex items-center">
                        <Smartphone className="h-4 w-4 mr-2" />
                        Mobile Number:
                      </span>
                      <span className="font-mono text-gray-700 dark:text-gray-300">
                        +91 {mobileNumber}
                      </span>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setShowMobileInput(true)}
                      >
                        Change
                      </Button>
                    </div>
                  )}
                </div>
              </div>

              {showMobileInput && (
                <div className="mb-6 p-4 bg-amber-50 dark:bg-amber-900/20 rounded-lg border border-amber-200 dark:border-amber-800">
                  <div className="flex items-start mb-4">
                    <Smartphone className="h-5 w-5 text-amber-600 dark:text-amber-400 mr-2 mt-0.5 flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                        Mobile Number Required
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">
                        Razorpay requires a mobile number for payment
                        processing.
                      </p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="mobile" className="text-sm">
                      Enter your 10-digit mobile number
                    </Label>
                    <div className="flex items-center space-x-2">
                      <div className="flex items-center px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-l-md bg-gray-50 dark:bg-gray-800">
                        <span className="text-gray-700 dark:text-gray-300">
                          +91
                        </span>
                      </div>
                      <Input
                        id="mobile"
                        type="tel"
                        value={mobileNumber}
                        onChange={(e) =>
                          setMobileNumber(
                            e.target.value.replace(/\D/g, "").slice(0, 10),
                          )
                        }
                        placeholder="9876543210"
                        className="flex-1"
                        maxLength={10}
                      />
                    </div>
                    <div className="flex gap-2">
                      <Button
                        onClick={handleMobileSubmit}
                        disabled={!validateMobileNumber(mobileNumber)}
                        className="flex-1 bg-amber-600 hover:bg-amber-700 text-white"
                      >
                        Save & Continue
                      </Button>
                      <Button
                        variant="outline"
                        onClick={() => setShowMobileInput(false)}
                        className="flex-1"
                      >
                        Cancel
                      </Button>
                    </div>
                  </div>
                </div>
              )}

              <div className="mb-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
                <div className="flex items-start mb-2">
                  <Shield className="w-4 h-4 text-blue-600 dark:text-blue-400 mr-2 mt-0.5 flex-shrink-0" />
                  <p className="text-sm text-gray-700 dark:text-gray-300">
                    <span className="font-semibold">Secure & Encrypted:</span>{" "}
                    Your payment details are secured with 256-bit SSL encryption
                  </p>
                </div>
                <ul className="text-sm text-gray-600 dark:text-gray-400 list-disc list-inside space-y-1 ml-6">
                  <li>UPI (PhonePe, Google Pay, Paytm)</li>
                  <li>Credit/Debit Cards</li>
                  <li>Net Banking</li>
                  <li>Wallets</li>
                </ul>
              </div>

              <Button
                onClick={handlePayment}
                disabled={
                  loading || !orderDetails || showMobileInput || !mobileNumber
                }
                className="w-full bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-white font-medium py-3 px-4 rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>
                    <Loader2 className="animate-spin h-5 w-5 mr-2" />
                    Processing...
                  </>
                ) : (
                  `Pay ₹${orderDetails?.amount.toLocaleString() || "0"}`
                )}
              </Button>

              {!mobileNumber && !showMobileInput && (
                <Button
                  variant="outline"
                  onClick={() => setShowMobileInput(true)}
                  className="w-full mt-3"
                >
                  <Smartphone className="h-4 w-4 mr-2" />
                  Add Mobile Number
                </Button>
              )}

              <p className="mt-4 text-center text-xs text-gray-500 dark:text-gray-400">
                By proceeding, you agree to our Terms of Service and Privacy
                Policy
              </p>
            </>
          )}
        </Card>
      </div>
    </div>
  );
}
