import {
  AlertCircle,
  CheckCircle,
  Clock,
  XCircle,
  Zap,
  AlertTriangle,
  ShieldCheck,
  Sparkles
} from "lucide-react";
import { ReactElement } from "react";

export interface StatusConfig {
  icon: ReactElement;
  color: string;
  textColor: string;
  badgeColor: string;
  bgColor: string;
}

export interface PriorityConfig {
  icon: ReactElement;
  color: string;
  textColor: string;
  badgeColor: string;
  bgColor: string;
}

export const STATUS_CONFIG: Record<string, StatusConfig> = {
  OPEN: {
    icon: <AlertCircle className="w-3 h-3" />,
    color: "text-amber-600",
    textColor: "text-amber-600",
    badgeColor: "bg-amber-500",
    bgColor: "bg-amber-50 dark:bg-amber-900/20"
  },
  IN_PROGRESS: {
    icon: <Clock className="w-3 h-3" />,
    color: "text-blue-600",
    textColor: "text-blue-600",
    badgeColor: "bg-blue-500",
    bgColor: "bg-blue-50 dark:bg-blue-900/20"
  },
  RESOLVED: {
    icon: <CheckCircle className="w-3 h-3" />,
    color: "text-emerald-600",
    textColor: "text-emerald-600",
    badgeColor: "bg-emerald-500",
    bgColor: "bg-emerald-50 dark:bg-emerald-900/20"
  },
  CLOSED: {
    icon: <XCircle className="w-3 h-3" />,
    color: "text-gray-600",
    textColor: "text-gray-600",
    badgeColor: "bg-gray-500",
    bgColor: "bg-gray-50 dark:bg-gray-800"
  }
};

export const PRIORITY_CONFIG: Record<string, PriorityConfig> = {
  URGENT: {
    icon: <Zap className="w-3 h-3" />,
    color: "text-rose-600",
    textColor: "text-rose-600",
    badgeColor: "bg-gradient-to-r from-rose-500 to-pink-500",
    bgColor: "bg-rose-50 dark:bg-rose-900/20"
  },
  HIGH: {
    icon: <AlertTriangle className="w-3 h-3" />,
    color: "text-orange-600",
    textColor: "text-orange-600",
    badgeColor: "bg-gradient-to-r from-orange-500 to-amber-500",
    bgColor: "bg-orange-50 dark:bg-orange-900/20"
  },
  NORMAL: {
    icon: <ShieldCheck className="w-3 h-3" />,
    color: "text-indigo-600",
    textColor: "text-indigo-600",
    badgeColor: "bg-gradient-to-r from-indigo-500 to-blue-500",
    bgColor: "bg-indigo-50 dark:bg-indigo-900/20"
  },
  LOW: {
    icon: <Sparkles className="w-3 h-3" />,
    color: "text-slate-600",
    textColor: "text-slate-600",
    badgeColor: "bg-gradient-to-r from-slate-500 to-gray-500",
    bgColor: "bg-slate-50 dark:bg-slate-800"
  }
};

// Helper functions
export const getStatusConfig = (status: string): StatusConfig => {
  return STATUS_CONFIG[status] || STATUS_CONFIG.OPEN;
};

export const getPriorityConfig = (priority: string): PriorityConfig => {
  return PRIORITY_CONFIG[priority] || PRIORITY_CONFIG.NORMAL;
};