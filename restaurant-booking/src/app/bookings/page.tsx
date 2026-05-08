"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, Clock, Users, MapPin, X, ChevronRight, Search } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { useAppStore } from "@/store/useAppStore";
import { mockRestaurants } from "@/data/restaurants";
import { cn, formatDate, formatTime, getStatusColor } from "@/lib/utils";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/Dialog";
import { toast } from "@/components/ui/Toaster";
import Link from "next/link";
import { Booking } from "@/types";

export default function BookingsPage() {
  const { bookings, cancelBooking } = useAppStore();
  const [activeTab, setActiveTab] = useState<"upcoming" | "past">("upcoming");
  const [cancelTarget, setCancelTarget] = useState<Booking | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  // Enrich bookings with restaurant data
  const enrichedBookings = bookings
    .filter((b) => b.userId === "user-001")
    .map((b) => ({
      ...b,
      restaurant: mockRestaurants.find((r) => r.id === b.restaurantId),
    }));

  const now = new Date();
  const upcoming = enrichedBookings.filter(
    (b) => new Date(b.date) >= now && !["cancelled", "rejected", "completed"].includes(b.status)
  );
  const past = enrichedBookings.filter(
    (b) => new Date(b.date) < now || ["cancelled", "rejected", "completed"].includes(b.status)
  );

  const filtered = (activeTab === "upcoming" ? upcoming : past).filter((b) =>
    b.restaurant?.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    b.confirmationCode.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleCancel = () => {
    if (cancelTarget) {
      cancelBooking(cancelTarget.id);
      toast({ title: "Booking cancelled", description: `Your reservation has been cancelled successfully.`, variant: "warning" });
      setCancelTarget(null);
    }
  };

  return (
    <div className="min-h-screen py-8">
      <div className="container max-w-3xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-[hsl(var(--foreground))] mb-1">My Bookings</h1>
          <p className="text-[hsl(var(--muted-foreground))]">Manage your restaurant reservations</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          {[
            { label: "Upcoming", value: upcoming.length, color: "text-emerald-600" },
            { label: "Total", value: enrichedBookings.length, color: "text-[hsl(var(--primary))]" },
            { label: "Completed", value: enrichedBookings.filter((b) => b.status === "completed").length, color: "text-blue-600" },
          ].map((stat) => (
            <Card key={stat.label} padding="md" className="text-center">
              <div className={`text-2xl font-bold ${stat.color}`}>{stat.value}</div>
              <div className="text-xs text-[hsl(var(--muted-foreground))] mt-0.5">{stat.label}</div>
            </Card>
          ))}
        </div>

        {/* Tabs + Search */}
        <div className="flex items-center justify-between mb-6 gap-4 flex-wrap">
          <div className="flex rounded-xl border border-[hsl(var(--border))] overflow-hidden">
            {(["upcoming", "past"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "px-5 py-2 text-sm font-medium capitalize transition-colors",
                  activeTab === tab ? "bg-[hsl(var(--primary))] text-white" : "text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))]"
                )}
              >
                {tab} ({tab === "upcoming" ? upcoming.length : past.length})
              </button>
            ))}
          </div>
          <div className="relative">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[hsl(var(--muted-foreground))]" />
            <input
              type="text"
              placeholder="Search bookings..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="input-base pl-9 text-sm w-48"
            />
          </div>
        </div>

        {/* Bookings List */}
        <AnimatePresence mode="wait">
          {filtered.length === 0 ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <Calendar size={48} className="mx-auto mb-4 text-[hsl(var(--muted-foreground))] opacity-30" />
              <h3 className="text-lg font-semibold text-[hsl(var(--foreground))] mb-2">
                No {activeTab} bookings
              </h3>
              <p className="text-[hsl(var(--muted-foreground))] mb-6">
                {activeTab === "upcoming" ? "You don't have any upcoming reservations." : "No past bookings to show."}
              </p>
              <Link href="/restaurants">
                <Button variant="gold">Find a Restaurant</Button>
              </Link>
            </motion.div>
          ) : (
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-4"
            >
              {filtered.map((booking, i) => (
                <motion.div
                  key={booking.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Card padding="none" className="overflow-hidden">
                    <div className="flex">
                      {/* Colored side bar */}
                      <div className={cn(
                        "w-1.5 shrink-0",
                        booking.status === "confirmed" && "bg-emerald-400",
                        booking.status === "pending" && "bg-amber-400",
                        booking.status === "completed" && "bg-blue-400",
                        booking.status === "cancelled" && "bg-red-400",
                        booking.status === "arrived" && "bg-purple-400",
                      )} />
                      <div className="flex-1 p-5">
                        <div className="flex items-start justify-between gap-4 mb-3">
                          <div>
                            <h3 className="font-semibold text-[hsl(var(--foreground))] mb-0.5">
                              {booking.restaurant?.name || "Restaurant"}
                            </h3>
                            <p className="text-xs text-[hsl(var(--muted-foreground))]">
                              Code: <span className="font-mono font-semibold text-[hsl(var(--foreground))]">{booking.confirmationCode}</span>
                            </p>
                          </div>
                          <Badge className={cn("text-xs", getStatusColor(booking.status))}>
                            {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                          </Badge>
                        </div>

                        <div className="grid grid-cols-3 gap-3 text-sm mb-4">
                          <div className="flex items-center gap-2 text-[hsl(var(--muted-foreground))]">
                            <Calendar size={14} className="text-[hsl(var(--primary))]" />
                            <span className="text-xs">{formatDate(booking.date)}</span>
                          </div>
                          <div className="flex items-center gap-2 text-[hsl(var(--muted-foreground))]">
                            <Clock size={14} className="text-[hsl(var(--primary))]" />
                            <span className="text-xs">{formatTime(booking.time)}</span>
                          </div>
                          <div className="flex items-center gap-2 text-[hsl(var(--muted-foreground))]">
                            <Users size={14} className="text-[hsl(var(--primary))]" />
                            <span className="text-xs">{booking.guests} guests</span>
                          </div>
                        </div>

                        {booking.specialRequests && (
                          <p className="text-xs text-[hsl(var(--muted-foreground))] italic mb-4">
                            &ldquo;{booking.specialRequests}&rdquo;
                          </p>
                        )}

                        {booking.restaurant && (
                          <div className="flex items-center gap-1 text-xs text-[hsl(var(--muted-foreground))] mb-4">
                            <MapPin size={11} /> {booking.restaurant.address}
                          </div>
                        )}

                        <div className="flex items-center gap-2">
                          <Link href={`/restaurants/${booking.restaurant?.slug}`}>
                            <Button size="sm" variant="outline" className="text-xs gap-1">
                              View Restaurant <ChevronRight size={12} />
                            </Button>
                          </Link>
                          {activeTab === "upcoming" && booking.status !== "cancelled" && (
                            <Button
                              size="sm"
                              variant="ghost"
                              className="text-xs text-red-500 hover:text-red-600 hover:bg-red-50"
                              onClick={() => setCancelTarget(booking)}
                            >
                              <X size={14} /> Cancel
                            </Button>
                          )}
                          {booking.status === "completed" && (
                            <Link href={`/restaurants/${booking.restaurant?.slug}#reviews`}>
                              <Button size="sm" variant="ghost" className="text-xs">
                                Leave Review
                              </Button>
                            </Link>
                          )}
                        </div>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Cancel Dialog */}
      <Dialog open={!!cancelTarget} onOpenChange={(open) => !open && setCancelTarget(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Cancel Booking?</DialogTitle>
            <DialogDescription>
              Are you sure you want to cancel your reservation at{" "}
              <strong>{cancelTarget?.restaurant?.name}</strong> on{" "}
              {cancelTarget && formatDate(cancelTarget.date)}?
            </DialogDescription>
          </DialogHeader>
          <div className="flex gap-3 mt-4">
            <Button variant="outline" className="flex-1" onClick={() => setCancelTarget(null)}>
              Keep Booking
            </Button>
            <Button variant="destructive" className="flex-1" onClick={handleCancel}>
              Yes, Cancel
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      <div className="h-20 md:h-0" />
    </div>
  );
}
