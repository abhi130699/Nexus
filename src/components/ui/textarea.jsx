"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export const Textarea = React.forwardRef(({ className, ...props }, ref) => {
  return (
    <textarea
      ref={ref}
      className={cn(
        "flex min-h-[120px] w-full rounded-md bg-white/5 border border-white/10 px-3 py-2 text-sm text-white",
        "placeholder:text-gray-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-0",
        "disabled:cursor-not-allowed disabled:opacity-50 resize-none transition-all",
        className
      )}
      {...props}
    />
  );
});
Textarea.displayName = "Textarea";
