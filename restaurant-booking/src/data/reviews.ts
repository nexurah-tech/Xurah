import { Review } from "@/types";

export const mockReviews: Review[] = [
  {
    id: "rev-001",
    restaurantId: "rest-001",
    userId: "user-001",
    user: {
      id: "user-001",
      name: "Alex Johnson",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alex",
      email: "alex@example.com",
      role: "customer",
      savedRestaurants: [],
      preferences: { cuisines: [], dietaryRestrictions: [], notifications: { email: true, sms: false, bookingReminders: true, promotions: false } },
      createdAt: "2023-04-10T00:00:00Z",
    },
    rating: 5,
    title: "An unforgettable dining experience",
    content:
      "The Golden Fork exceeded every expectation. The sommelier was incredibly knowledgeable, the food was perfectly executed, and the ambiance was magical. The truffle risotto was the highlight of the evening. We'll absolutely return for our next anniversary!",
    diningDate: "2026-02-14",
    helpful: 42,
    ownerReply:
      "Thank you so much for the kind words, Alex! We're thrilled you enjoyed your anniversary dinner with us. We look forward to welcoming you back!",
    createdAt: "2026-02-16T00:00:00Z",
  },
  {
    id: "rev-002",
    restaurantId: "rest-001",
    userId: "user-002",
    user: {
      id: "user-002",
      name: "Sarah Chen",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
      email: "sarah@example.com",
      role: "customer",
      savedRestaurants: [],
      preferences: { cuisines: [], dietaryRestrictions: [], notifications: { email: true, sms: false, bookingReminders: true, promotions: false } },
      createdAt: "2023-06-22T00:00:00Z",
    },
    rating: 5,
    title: "Best restaurant in New York, period.",
    content:
      "I've dined at many fine restaurants across New York and beyond, and The Golden Fork consistently ranks at the top. The service is impeccably attentive without being intrusive. Chef's tasting menu is a must-try.",
    diningDate: "2026-03-01",
    helpful: 38,
    createdAt: "2026-03-03T00:00:00Z",
  },
  {
    id: "rev-003",
    restaurantId: "rest-001",
    userId: "user-003",
    user: {
      id: "user-003",
      name: "Michael Torres",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Michael",
      email: "michael@example.com",
      role: "customer",
      savedRestaurants: [],
      preferences: { cuisines: [], dietaryRestrictions: [], notifications: { email: true, sms: false, bookingReminders: true, promotions: false } },
      createdAt: "2023-08-05T00:00:00Z",
    },
    rating: 4,
    title: "Exceptional food, slightly slow service",
    content:
      "The food was absolutely stunning — every plate looked like a piece of art and tasted even better. My only minor complaint is that the service between courses was a bit slow on a busy Saturday night. But overall, highly recommend!",
    diningDate: "2026-03-15",
    helpful: 22,
    ownerReply:
      "Thank you for your honest feedback, Michael. We're sorry to hear the pacing wasn't perfect on your visit. We'll work on improving our timing on busy nights!",
    createdAt: "2026-03-17T00:00:00Z",
  },
  {
    id: "rev-004",
    restaurantId: "rest-002",
    userId: "user-001",
    user: {
      id: "user-001",
      name: "Alex Johnson",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alex",
      email: "alex@example.com",
      role: "customer",
      savedRestaurants: [],
      preferences: { cuisines: [], dietaryRestrictions: [], notifications: { email: true, sms: false, bookingReminders: true, promotions: false } },
      createdAt: "2023-04-10T00:00:00Z",
    },
    rating: 5,
    title: "Transported straight to Japan",
    content:
      "The omakase experience at Sakura Garden is simply unparalleled. Chef Yamamoto's creativity and precision are evident in every bite. The fatty tuna and the seasonal uni were standouts. The sake pairing was also expertly curated.",
    diningDate: "2026-01-20",
    helpful: 31,
    createdAt: "2026-01-22T00:00:00Z",
  },
];

export const getReviewsByRestaurant = (restaurantId: string) =>
  mockReviews.filter((r) => r.restaurantId === restaurantId);
