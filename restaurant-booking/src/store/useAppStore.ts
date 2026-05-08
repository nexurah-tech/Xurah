import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Booking, SearchFilters } from "@/types";
import { mockBookings } from "@/data/bookings";

interface BookingDraft {
  restaurantId: string;
  restaurantName: string;
  date: string;
  time: string;
  guests: number;
  specialRequests?: string;
}

interface AppState {
  // Theme
  theme: "light" | "dark";
  toggleTheme: () => void;

  // Search
  searchFilters: SearchFilters;
  setSearchFilters: (filters: Partial<SearchFilters>) => void;
  clearSearchFilters: () => void;

  // Booking
  bookings: Booking[];
  bookingDraft: Partial<BookingDraft> | null;
  setBookingDraft: (draft: Partial<BookingDraft>) => void;
  clearBookingDraft: () => void;
  addBooking: (booking: Booking) => void;
  cancelBooking: (bookingId: string) => void;

  // Saved restaurants
  savedRestaurants: string[];
  toggleSavedRestaurant: (restaurantId: string) => void;

  // UI
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      // Theme
      theme: "light",
      toggleTheme: () =>
        set((state) => ({ theme: state.theme === "light" ? "dark" : "light" })),

      // Search
      searchFilters: {},
      setSearchFilters: (filters) =>
        set((state) => ({ searchFilters: { ...state.searchFilters, ...filters } })),
      clearSearchFilters: () => set({ searchFilters: {} }),

      // Booking
      bookings: mockBookings,
      bookingDraft: null,
      setBookingDraft: (draft) =>
        set((state) => ({ bookingDraft: { ...state.bookingDraft, ...draft } })),
      clearBookingDraft: () => set({ bookingDraft: null }),
      addBooking: (booking) =>
        set((state) => ({ bookings: [...state.bookings, booking] })),
      cancelBooking: (bookingId) =>
        set((state) => ({
          bookings: state.bookings.map((b) =>
            b.id === bookingId ? { ...b, status: "cancelled" as const } : b
          ),
        })),

      // Saved restaurants
      savedRestaurants: ["rest-001", "rest-002", "rest-006"],
      toggleSavedRestaurant: (restaurantId) =>
        set((state) => ({
          savedRestaurants: state.savedRestaurants.includes(restaurantId)
            ? state.savedRestaurants.filter((id) => id !== restaurantId)
            : [...state.savedRestaurants, restaurantId],
        })),

      // UI
      mobileMenuOpen: false,
      setMobileMenuOpen: (open) => set({ mobileMenuOpen: open }),
    }),
    {
      name: "xurah-store",
      partialize: (state) => ({
        theme: state.theme,
        savedRestaurants: state.savedRestaurants,
        bookings: state.bookings,
      }),
    }
  )
);
