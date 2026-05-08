import { Booking } from "@/types";

export const mockBookings: Booking[] = [
  {
    id: "book-001",
    restaurantId: "rest-001",
    userId: "user-001",
    date: "2026-05-15",
    time: "19:00",
    guests: 2,
    status: "confirmed",
    specialRequests: "Window table preferred. Anniversary dinner.",
    tableId: "table-001",
    totalAmount: 0,
    createdAt: "2026-04-20T10:00:00Z",
    updatedAt: "2026-04-20T10:05:00Z",
    confirmationCode: "TF-001-ABC",
  },
  {
    id: "book-002",
    restaurantId: "rest-002",
    userId: "user-001",
    date: "2026-05-22",
    time: "20:00",
    guests: 4,
    status: "pending",
    specialRequests: "One guest is allergic to shellfish.",
    createdAt: "2026-04-21T14:30:00Z",
    updatedAt: "2026-04-21T14:30:00Z",
    confirmationCode: "TF-002-DEF",
  },
  {
    id: "book-003",
    restaurantId: "rest-006",
    userId: "user-001",
    date: "2026-04-10",
    time: "12:30",
    guests: 2,
    status: "completed",
    createdAt: "2026-04-01T09:00:00Z",
    updatedAt: "2026-04-10T15:00:00Z",
    confirmationCode: "TF-003-GHI",
  },
  {
    id: "book-004",
    restaurantId: "rest-003",
    userId: "user-001",
    date: "2026-04-05",
    time: "18:30",
    guests: 6,
    status: "cancelled",
    specialRequests: "Birthday celebration. Please arrange for a birthday cake.",
    createdAt: "2026-03-28T11:00:00Z",
    updatedAt: "2026-04-03T16:00:00Z",
    confirmationCode: "TF-004-JKL",
  },
  {
    id: "book-005",
    restaurantId: "rest-001",
    userId: "user-002",
    date: "2026-05-18",
    time: "19:30",
    guests: 3,
    status: "confirmed",
    createdAt: "2026-04-22T08:00:00Z",
    updatedAt: "2026-04-22T08:10:00Z",
    confirmationCode: "TF-005-MNO",
  },
  {
    id: "book-006",
    restaurantId: "rest-001",
    userId: "user-003",
    date: "2026-05-20",
    time: "20:00",
    guests: 2,
    status: "pending",
    createdAt: "2026-04-23T12:00:00Z",
    updatedAt: "2026-04-23T12:00:00Z",
    confirmationCode: "TF-006-PQR",
  },
  {
    id: "book-007",
    restaurantId: "rest-001",
    userId: "user-004",
    date: "2026-05-16",
    time: "21:00",
    guests: 5,
    status: "arrived",
    createdAt: "2026-04-18T16:00:00Z",
    updatedAt: "2026-05-16T21:05:00Z",
    confirmationCode: "TF-007-STU",
  },
];

export const getBookingsByUser = (userId: string) =>
  mockBookings.filter((b) => b.userId === userId);

export const getBookingsByRestaurant = (restaurantId: string) =>
  mockBookings.filter((b) => b.restaurantId === restaurantId);

export const getUpcomingBookings = (userId: string) => {
  const now = new Date();
  return mockBookings.filter(
    (b) =>
      b.userId === userId &&
      new Date(b.date) >= now &&
      !["cancelled", "rejected", "completed"].includes(b.status)
  );
};

export const getPastBookings = (userId: string) => {
  const now = new Date();
  return mockBookings.filter(
    (b) =>
      b.userId === userId &&
      (new Date(b.date) < now || ["cancelled", "rejected", "completed"].includes(b.status))
  );
};
