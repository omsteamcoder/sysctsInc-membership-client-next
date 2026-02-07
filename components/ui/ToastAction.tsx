// components/ui/ToastAction.tsx
"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface ToastActionProps {
  altText: string;
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
}

export function ToastAction({ 
  altText, 
  children, 
  onClick, 
  className 
}: ToastActionProps) {
  return (
    <Button
      variant="outline"
      size="sm"
      className={cn(
        "h-8 px-3 text-xs font-medium hover:bg-accent",
        className
      )}
      onClick={onClick}
      aria-label={altText}
    >
      {children}
    </Button>
  );
}

// Or if you're using shadcn/ui, it might already exist