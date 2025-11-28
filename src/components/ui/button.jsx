"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export const Button = React.forwardRef(
  ({ className, children, variant = "default", ...props }, ref) => {
    const variants = {
      default:
        "bg-violet-600 hover:bg-violet-700 text-white shadow-md shadow-violet-500/20",
      outline:
        "border border-white/20 bg-white/5 hover:bg-white/10 text-white",
      ghost:
        "text-white hover:bg-white/5",
    };

    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center whitespace-nowrap rounded-md px-4 py-2 text-sm font-medium transition-all",
          variants[variant],
          className
        )}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
