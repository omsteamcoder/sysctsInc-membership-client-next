// Update /app/payment/page.tsx - FIXED VERSION WITH MOBILE NUMBER
"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/contexts/AuthContext";
import { api } from "@/lib/api";
import { Loader2, CheckCircle, CreditCard, Shield, ArrowLeft, Smartphone } from "lucide-react";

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
  const searchParams = useSearchParams();
  const { toast } = useToast();
  const { user, loading: authLoading } = useAuth();
  
  const [loading, setLoading] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);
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
      router.push("/login?redirect=/payment");
      return;
    }

    // Initialize payment with plan details
    if (planId && amount) {
      setOrderDetails({
        planId: Number(planId),
        planName: decodeURIComponent(planName),
        amount: Number(amount),
      });
      
      // Fetch user profile for mobile number
      fetchUserProfile();
    } else {
      // If no plan selected, redirect to plans page
      router.push("/plans");
    }
  }, [user, router, planId, amount, planName, authLoading]);

  const fetchUserProfile = async () => {
    try {
      const profile = await api.profile.getMyProfile();
      const userData = api.getUser();
      
      setUserProfile({
        mobile: profile.mobile || userData?.mobile || null,
        whatsapp_number: profile.whatsapp_number || null,
      });
      
      // Check if mobile number exists
      const userMobile = profile.mobile || userData?.mobile || profile.whatsapp_number;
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

      const script = document.createElement('script');
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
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
    return mobileRegex.test(number.replace(/\D/g, ''));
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
  };

  const handlePayment = async () => {
    if (!orderDetails || !user) return;
    
    // Check if mobile number is available
    if (!mobileNumber) {
      setShowMobileInput(true);
      toast({
        title: "Mobile Number Required",
        description: "Please provide your mobile number to proceed with payment",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);
    try {
      // 1. Create Razorpay order
      const orderResponse = await api.payments.createRazorpayOrder({
        plan_id: orderDetails.planId,
        amount: orderDetails.amount,
      });

      const { payment, razorpay_order } = orderResponse;
      
      // 2. Load Razorpay script
      const scriptLoaded = await loadRazorpayScript();
      if (!scriptLoaded) {
        throw new Error("Failed to load payment gateway");
      }

      // 3. Update order details
      setOrderDetails(prev => ({
        ...prev!,
        razorpayOrderId: razorpay_order.id,
        paymentId: payment.id,
      }));

      // 4. Initialize Razorpay checkout with user's mobile number
      const options = {
        key: razorpay_order.key,
        amount: razorpay_order.amount,
        currency: razorpay_order.currency,
        name: razorpay_order.name,
        description: razorpay_order.description,
        order_id: razorpay_order.id,
        handler: async (response: any) => {
          try {
            // 5. Verify payment
            await api.payments.verifyRazorpayPayment({
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
            });

            toast({
              title: "Success",
              description: "Payment completed successfully!",
            });

            setPaymentSuccess(true);
            
            // 6. Redirect to dashboard after success
            setTimeout(() => {
              router.push("/dashboard?payment=success");
            }, 3000);
          } catch (error: any) {
            toast({
              title: "Error",
              description: error.message || "Payment verification failed",
              variant: "destructive",
            });
          } finally {
            setLoading(false);
          }
        },
        prefill: {
          name: user.name || '',
          email: user.email || '',
          contact: mobileNumber, // Use the validated mobile number
        },
        notes: {
          plan_id: orderDetails.planId.toString(),
          user_id: user.id.toString(),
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
        // Additional Razorpay options for better UX
        retry: {
          enabled: true,
          max_count: 2,
        },
        timeout: 300, // 5 minutes
        remember_customer: true,
        readonly: {
          contact: !!mobileNumber, // Make contact field read-only if we have mobile
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Payment failed. Please try again.",
        variant: "destructive",
      });
      setLoading(false);
    }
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
                    <span className="text-gray-600 dark:text-gray-400">plan:</span>
                    <span className="font-semibold text-gray-900 dark:text-white">
                      {orderDetails?.planName}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600 dark:text-gray-400">Service Type:</span>
                    <span className="font-semibold text-gray-900 dark:text-white capitalize">
                      {service}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600 dark:text-gray-400">Amount:</span>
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
                        Razorpay requires a mobile number for payment processing.
                      </p>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="mobile" className="text-sm">
                      Enter your 10-digit mobile number
                    </Label>
                    <div className="flex items-center space-x-2">
                      <div className="flex items-center px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-l-md bg-gray-50 dark:bg-gray-800">
                        <span className="text-gray-700 dark:text-gray-300">+91</span>
                      </div>
                      <Input
                        id="mobile"
                        type="tel"
                        value={mobileNumber}
                        onChange={(e) => setMobileNumber(e.target.value.replace(/\D/g, '').slice(0, 10))}
                        placeholder="9876543210"
                        className="flex-1"
                        maxLength={10}
                      />
                    </div>
                    <Button
                      onClick={handleMobileSubmit}
                      disabled={!validateMobileNumber(mobileNumber)}
                      className="w-full bg-amber-600 hover:bg-amber-700 text-white"
                    >
                      Save & Continue
                    </Button>
                  </div>
                </div>
              )}

              <div className="mb-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
                <div className="flex items-start mb-2">
                  <Shield className="w-4 h-4 text-blue-600 dark:text-blue-400 mr-2 mt-0.5 flex-shrink-0" />
                  <p className="text-sm text-gray-700 dark:text-gray-300">
                    <span className="font-semibold">Secure & Encrypted:</span> Your payment details are secured with 256-bit SSL encryption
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
                disabled={loading || !orderDetails || showMobileInput || !mobileNumber}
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
                By proceeding, you agree to our Terms of Service and Privacy Policy
              </p>
            </>
          )}
        </Card>
      </div>
    </div>
  );
}