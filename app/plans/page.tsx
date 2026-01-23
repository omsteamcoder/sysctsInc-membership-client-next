// /app/packages/page.tsx
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Loader2, Check, Star, Shield, Zap, Users } from "lucide-react";
import { api } from "@/lib/api";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/contexts/AuthContext";

interface Package {
  id: number;
  name: string;
  type: string;
  price: number;
  validity_months: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export default function PackagesPage() {
  const router = useRouter();
  const { toast } = useToast();
  const { user, loading: authLoading } = useAuth();
  
  const [packages, setPackages] = useState<Package[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedPackage, setSelectedPackage] = useState<Package | null>(null);

  useEffect(() => {
    if (authLoading) return;
    
    if (!user) {
      router.push("/login");
      return;
    }

    fetchPackages();
  }, [user, router, authLoading]);

  const fetchPackages = async () => {
    try {
      setLoading(true);
      const data = await api.plans.getAll(true);
      setPackages(data);
    } catch (error: any) {
      toast({
        title: "Error",
        description: "Failed to load packages",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSelectPackage = (pkg: Package) => {
    setSelectedPackage(pkg);
    
    // Navigate to payment page with package details
    router.push(`/payment?planId=${pkg.id}&amount=${pkg.price}&packageName=${encodeURIComponent(pkg.name)}&service=membership`);
  };

  const getPackageIcon = (type: string) => {
    switch (type.toLowerCase()) {
      case 'premium':
        return <Star className="h-6 w-6 text-yellow-500" />;
      case 'basic':
        return <Shield className="h-6 w-6 text-blue-500" />;
      case 'pro':
        return <Zap className="h-6 w-6 text-purple-500" />;
      default:
        return <Users className="h-6 w-6 text-green-500" />;
    }
  };

  const getPackageColor = (type: string) => {
    switch (type.toLowerCase()) {
      case 'premium':
        return "from-yellow-500 to-orange-500";
      case 'basic':
        return "from-blue-500 to-cyan-500";
      case 'pro':
        return "from-purple-500 to-pink-500";
      default:
        return "from-green-500 to-teal-500";
    }
  };

  const getFeatures = (type: string) => {
    const baseFeatures = [
      "Full access to platform",
      "24/7 customer support",
      "Monthly reports"
    ];

    switch (type.toLowerCase()) {
      case 'premium':
        return [
          ...baseFeatures,
          "Priority support",
          "Advanced analytics",
          "Custom integrations",
          "Dedicated account manager"
        ];
      case 'pro':
        return [
          ...baseFeatures,
          "Priority support",
          "Advanced analytics",
          "API access"
        ];
      case 'basic':
        return [
          ...baseFeatures,
          "Email support",
          "Basic analytics"
        ];
      default:
        return baseFeatures;
    }
  };

  if (authLoading || loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Choose Your Plan
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Select the perfect plan for your needs. All plans include our core features with additional benefits for higher tiers.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {packages.map((pkg) => (
            <Card
              key={pkg.id}
              className={`relative overflow-hidden border-2 transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl ${
                selectedPackage?.id === pkg.id
                  ? "border-primary shadow-xl"
                  : "border-gray-200 dark:border-gray-700"
              }`}
            >
              {pkg.type.toLowerCase() === "premium" && (
                <div className="absolute top-0 right-0">
                  <Badge className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white rounded-none rounded-bl-lg px-4 py-1">
                    Most Popular
                  </Badge>
                </div>
              )}

              <div className={`h-2 bg-gradient-to-r ${getPackageColor(pkg.type)}`} />

              <div className="p-8">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center space-x-3">
                    {getPackageIcon(pkg.type)}
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                        {pkg.name}
                      </h3>
                      <p className="text-sm text-gray-500 dark:text-gray-400 capitalize">
                        {pkg.type} Plan
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mb-8">
                  <div className="flex items-baseline mb-2">
                    <span className="text-4xl font-bold text-gray-900 dark:text-white">
                      ₹{pkg.price.toLocaleString()}
                    </span>
                    <span className="text-gray-500 dark:text-gray-400 ml-2">
                      /{pkg.validity_months === 1 ? "month" : `${pkg.validity_months} months`}
                    </span>
                  </div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Billed one-time
                  </p>
                </div>

                <div className="space-y-4 mb-8">
                  {getFeatures(pkg.type).map((feature, index) => (
                    <div key={index} className="flex items-start">
                      <Check className="h-5 w-5 text-green-500 mr-3 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700 dark:text-gray-300">{feature}</span>
                    </div>
                  ))}
                </div>

                <div className="text-center mb-4">
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Valid for {pkg.validity_months} {pkg.validity_months === 1 ? "month" : "months"}
                  </p>
                </div>

                <Button
                  onClick={() => handleSelectPackage(pkg)}
                  className={`w-full ${
                    pkg.type.toLowerCase() === "premium"
                      ? "bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600"
                      : pkg.type.toLowerCase() === "pro"
                      ? "bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600"
                      : "bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600"
                  } text-white font-medium py-3 px-4 rounded-lg transition-all`}
                >
                  {selectedPackage?.id === pkg.id ? "Selected" : "Select Plan"}
                </Button>
              </div>
            </Card>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 max-w-4xl mx-auto shadow-lg">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Need a custom plan?
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-6">
              Contact our sales team for enterprise solutions or custom requirements.
            </p>
            <Button
              variant="outline"
              className="border-2 border-primary text-primary hover:bg-primary hover:text-white transition-colors"
              onClick={() => router.push("/contact")}
            >
              Contact Sales
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}