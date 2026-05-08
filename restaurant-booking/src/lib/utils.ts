import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number, currency = "USD"): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    minimumFractionDigits: 0,
  }).format(amount);
}

export function formatDate(date: string | Date): string {
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date(date));
}

export function formatTime(time: string): string {
  const [hours, minutes] = time.split(":");
  const hour = parseInt(hours);
  const ampm = hour >= 12 ? "PM" : "AM";
  const hour12 = hour % 12 || 12;
  return `${hour12}:${minutes} ${ampm}`;
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function truncate(text: string, length: number): string {
  if (text.length <= length) return text;
  return text.slice(0, length) + "...";
}

export function generateTimeSlots(
  start: string,
  end: string,
  interval: number = 30
): string[] {
  const slots: string[] = [];
  const [startH, startM] = start.split(":").map(Number);
  const [endH, endM] = end.split(":").map(Number);
  let current = startH * 60 + startM;
  const endMinutes = endH * 60 + endM;

  while (current <= endMinutes) {
    const h = Math.floor(current / 60);
    const m = current % 60;
    slots.push(`${h.toString().padStart(2, "0")}:${m.toString().padStart(2, "0")}`);
    current += interval;
  }

  return slots;
}

export function getPriceLabel(priceRange: number): string {
  const labels: Record<number, string> = {
    1: "Budget",
    2: "Moderate",
    3: "Upscale",
    4: "Fine Dining",
  };
  return labels[priceRange] || "Unknown";
}

export function getPriceSymbol(priceRange: number): string {
  return "$".repeat(priceRange);
}

export function getStatusColor(status: string): string {
  const colors: Record<string, string> = {
    confirmed: "text-emerald-600 bg-emerald-50",
    pending: "text-amber-600 bg-amber-50",
    cancelled: "text-red-600 bg-red-50",
    completed: "text-blue-600 bg-blue-50",
    arrived: "text-purple-600 bg-purple-50",
    rejected: "text-rose-600 bg-rose-50",
  };
  return colors[status] || "text-gray-600 bg-gray-50";
}

export function calculateAverageRating(ratings: number[]): number {
  if (!ratings.length) return 0;
  return Math.round((ratings.reduce((a, b) => a + b, 0) / ratings.length) * 10) / 10;
}
