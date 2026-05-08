import { cn } from "@/lib/utils";
import { HTMLAttributes } from "react";

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "secondary" | "success" | "warning" | "error" | "outline";
}

export function Badge({ className, variant = "default", children, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium transition-colors",
        {
          default: "bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))]",
          secondary: "bg-[hsl(var(--secondary))] text-[hsl(var(--secondary-foreground))]",
          success: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400",
          warning: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
          error: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
          outline: "border border-[hsl(var(--border))] text-[hsl(var(--foreground))]",
        }[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
