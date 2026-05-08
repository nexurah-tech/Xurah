import { User } from "@/types";

export const mockUsers: User[] = [
  {
    id: "user-001",
    name: "Alex Johnson",
    email: "alex@example.com",
    phone: "+1 (555) 100-0001",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alex",
    role: "customer",
    savedRestaurants: ["rest-001", "rest-002", "rest-006"],
    preferences: {
      cuisines: ["Italian", "Japanese", "French"],
      dietaryRestrictions: [],
      notifications: { email: true, sms: false, bookingReminders: true, promotions: false },
    },
    createdAt: "2023-04-10T00:00:00Z",
  },
  {
    id: "user-002",
    name: "Sarah Chen",
    email: "sarah@example.com",
    phone: "+1 (555) 100-0002",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
    role: "customer",
    savedRestaurants: ["rest-003", "rest-008"],
    preferences: {
      cuisines: ["Vegan", "Asian", "Mediterranean"],
      dietaryRestrictions: ["Vegan", "Gluten-Free"],
      notifications: { email: true, sms: true, bookingReminders: true, promotions: true },
    },
    createdAt: "2023-06-22T00:00:00Z",
  },
  {
    id: "owner-001",
    name: "Marcus Williams",
    email: "marcus@goldenfork.com",
    phone: "+1 (212) 555-0101",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Marcus",
    role: "owner",
    savedRestaurants: [],
    preferences: {
      cuisines: [],
      dietaryRestrictions: [],
      notifications: { email: true, sms: true, bookingReminders: true, promotions: false },
    },
    createdAt: "2023-01-10T00:00:00Z",
  },
  {
    id: "admin-001",
    name: "Diana Park",
    email: "diana@xurah.com",
    phone: "+1 (800) 555-0000",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Diana",
    role: "admin",
    savedRestaurants: [],
    preferences: {
      cuisines: [],
      dietaryRestrictions: [],
      notifications: { email: true, sms: true, bookingReminders: true, promotions: false },
    },
    createdAt: "2023-01-01T00:00:00Z",
  },
];

// Current logged-in user mock (customer view)
export const currentUser = mockUsers[0];
// Current logged-in user mock (owner view)
export const currentOwner = mockUsers[2];
// Current logged-in user mock (admin view)
export const currentAdmin = mockUsers[3];
