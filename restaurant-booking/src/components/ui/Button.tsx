import { cn } from "@/lib/utils";
import { ButtonHTMLAttributes, forwardRef } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { Loader2 } from "lucide-react";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-2xl font-bold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--ring))] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 select-none cursor-pointer active:scale-95",
  {
    variants: {
      variant: {
        default:
          "bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))] hover:bg-[hsl(var(--primary-dark))] shadow-md hover:shadow-lg",
        secondary:
          "bg-[hsl(var(--accent))] text-[hsl(var(--primary))] hover:bg-[hsl(var(--accent))/80]",
        outline:
          "border-2 border-[hsl(var(--primary))] bg-transparent hover:bg-[hsl(var(--accent))] text-[hsl(var(--primary))]",
        ghost:
          "bg-transparent hover:bg-[hsl(var(--accent))] text-[hsl(var(--primary))]",
        destructive:
          "bg-red-500 text-white hover:bg-red-600",
        link: "bg-transparent text-[hsl(var(--primary))] underline-offset-4 hover:underline p-0 h-auto",
        brand: "bg-gradient-to-r from-[#00594E] to-[#003d35] text-[#FFF6E4] shadow-xl hover:shadow-2xl hover:-translate-y-1",
        gold: "bg-gradient-to-r from-[#007a6c] to-[#00594E] text-[#FFF6E4] shadow-lg", // Updated for green theme
      },
      size: {
        sm: "h-8 px-3 text-xs",
        default: "h-10 px-5 text-sm",
        lg: "h-12 px-7 text-base",
        xl: "h-14 px-8 text-lg",
        icon: "h-10 w-10",
        "icon-sm": "h-8 w-8",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  loading?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, loading, children, disabled, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(buttonVariants({ variant, size }), className)}
        disabled={disabled || loading}
        {...props}
      >
        {loading && <Loader2 className="h-4 w-4 animate-spin" />}
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";

export { Button, buttonVariants };
