// ─── Restaurant Types ───────────────────────────────────────────────────────

export interface Restaurant {
  id: string;
  slug: string;
  name: string;
  description: string;
  shortDescription: string;
  cuisine: string[];
  priceRange: 1 | 2 | 3 | 4;
  rating: number;
  reviewCount: number;
  city: string;
  address: string;
  phone: string;
  email: string;
  website?: string;
  images: string[];
  coverImage: string;
  amenities: string[];
  openingHours: OpeningHours;
  availableSlots?: TimeSlot[];
  featured: boolean;
  isActive: boolean;
  ownerId: string;
  createdAt: string;
  updatedAt: string;
  coordinates?: { lat: number; lng: number };
  tags: string[];
  capacity: number;
}

export interface OpeningHours {
  monday: DayHours;
  tuesday: DayHours;
  wednesday: DayHours;
  thursday: DayHours;
  friday: DayHours;
  saturday: DayHours;
  sunday: DayHours;
}

export interface DayHours {
  open: boolean;
  start: string;
  end: string;
}

export interface TimeSlot {
  time: string;
  available: boolean;
  capacity: number;
  booked: number;
}

// ─── User Types ─────────────────────────────────────────────────────────────

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  avatar?: string;
  role: "customer" | "owner" | "admin";
  savedRestaurants: string[];
  preferences: UserPreferences;
  createdAt: string;
}

export interface UserPreferences {
  cuisines: string[];
  dietaryRestrictions: string[];
  notifications: NotificationPreferences;
}

export interface NotificationPreferences {
  email: boolean;
  sms: boolean;
  bookingReminders: boolean;
  promotions: boolean;
}

// ─── Booking Types ───────────────────────────────────────────────────────────

export interface Booking {
  id: string;
  restaurantId: string;
  restaurant?: Restaurant;
  userId: string;
  user?: User;
  date: string;
  time: string;
  guests: number;
  status: BookingStatus;
  specialRequests?: string;
  tableId?: string;
  totalAmount?: number;
  createdAt: string;
  updatedAt: string;
  confirmationCode: string;
}

export type BookingStatus =
  | "pending"
  | "confirmed"
  | "arrived"
  | "completed"
  | "cancelled"
  | "rejected";

// ─── Review Types ────────────────────────────────────────────────────────────

export interface Review {
  id: string;
  restaurantId: string;
  userId: string;
  user?: User;
  rating: number;
  title: string;
  content: string;
  diningDate: string;
  helpful: number;
  images?: string[];
  ownerReply?: string;
  createdAt: string;
}

// ─── Table Types ─────────────────────────────────────────────────────────────

export interface Table {
  id: string;
  restaurantId: string;
  name: string;
  capacity: number;
  location: "indoor" | "outdoor" | "bar" | "private";
  isAvailable: boolean;
  description?: string;
}

// ─── Analytics Types ─────────────────────────────────────────────────────────

export interface AnalyticsData {
  totalBookings: number;
  totalRevenue: number;
  avgRating: number;
  totalGuests: number;
  bookingsByDay: { day: string; bookings: number; revenue: number }[];
  bookingsByTime: { time: string; bookings: number }[];
  bookingsByStatus: { status: string; count: number }[];
  topDishes: { name: string; orders: number }[];
  monthlyRevenue: { month: string; revenue: number; bookings: number }[];
  occupancyRate: number;
}

// ─── Search & Filter Types ────────────────────────────────────────────────────

export interface SearchFilters {
  city?: string;
  date?: string;
  time?: string;
  guests?: number;
  cuisine?: string[];
  priceRange?: number[];
  rating?: number;
  sortBy?: "rating" | "price" | "reviews" | "newest";
  query?: string;
}

// ─── Admin Types ──────────────────────────────────────────────────────────────

export interface AdminStats {
  totalRestaurants: number;
  totalUsers: number;
  totalBookings: number;
  totalRevenue: number;
  activeRestaurants: number;
  pendingApprovals: number;
  monthlyGrowth: { month: string; restaurants: number; users: number; revenue: number }[];
}
