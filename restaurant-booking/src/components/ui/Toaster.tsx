"use client";

import { useState, useEffect } from "react";
import * as ToastPrimitive from "@radix-ui/react-toast";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

interface Toast {
  id: string;
  title: string;
  description?: string;
  variant?: "default" | "success" | "error" | "warning";
}

let toastQueue: ((toast: Omit<Toast, "id">) => void)[] = [];

export function toast(options: Omit<Toast, "id">) {
  toastQueue.forEach((fn) => fn(options));
}

export function Toaster() {
  const [toasts, setToasts] = useState<Toast[]>([]);

  useEffect(() => {
    const handler = (options: Omit<Toast, "id">) => {
      const id = Math.random().toString(36).slice(2);
      setToasts((prev) => [...prev, { ...options, id }]);
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 4000);
    };
    toastQueue.push(handler);
    return () => {
      toastQueue = toastQueue.filter((fn) => fn !== handler);
    };
  }, []);

  return (
    <ToastPrimitive.Provider swipeDirection="right">
      {toasts.map((t) => (
        <ToastPrimitive.Root
          key={t.id}
          className={cn(
            "fixed bottom-4 right-4 z-[100] flex items-start gap-3 rounded-xl p-4 shadow-xl border",
            "data-[state=open]:animate-in data-[state=closed]:animate-out",
            "data-[swipe=end]:animate-out data-[state=closed]:fade-out-80",
            "data-[state=open]:slide-in-from-bottom-full",
            "max-w-sm w-full",
            t.variant === "success" && "bg-emerald-50 border-emerald-200 dark:bg-emerald-950 dark:border-emerald-800",
            t.variant === "error" && "bg-red-50 border-red-200 dark:bg-red-950 dark:border-red-800",
            t.variant === "warning" && "bg-amber-50 border-amber-200 dark:bg-amber-950 dark:border-amber-800",
            !t.variant && "bg-[hsl(var(--card))] border-[hsl(var(--border))]"
          )}
          open
        >
          <div className="flex-1">
            <ToastPrimitive.Title className="text-sm font-semibold text-[hsl(var(--foreground))]">
              {t.title}
            </ToastPrimitive.Title>
            {t.description && (
              <ToastPrimitive.Description className="mt-0.5 text-xs text-[hsl(var(--muted-foreground))]">
                {t.description}
              </ToastPrimitive.Description>
            )}
          </div>
          <ToastPrimitive.Close
            className="shrink-0 rounded-md p-0.5 text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))] transition-colors"
            onClick={() => setToasts((prev) => prev.filter((item) => item.id !== t.id))}
          >
            <X size={14} />
          </ToastPrimitive.Close>
        </ToastPrimitive.Root>
      ))}
      <ToastPrimitive.Viewport />
    </ToastPrimitive.Provider>
  );
}
