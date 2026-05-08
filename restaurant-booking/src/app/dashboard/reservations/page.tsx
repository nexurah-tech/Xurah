"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search, CheckCircle, XCircle, Clock, User, Calendar,
  Users, MessageSquare, Filter, ChevronDown, AlertCircle,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/Dialog";
import { useAppStore } from "@/store/useAppStore";
import { mockRestaurants } from "@/data/restaurants";
import { formatDate, formatTime, getStatusColor, cn } from "@/lib/utils";
import { toast } from "@/components/ui/Toaster";
import { Booking, BookingStatus } from "@/types";

type ActionType = "confirm" | "reject" | "arrived" | "complete";

const statusOptions: { value: BookingStatus | "all"; label: string }[] = [
  { value: "all", label: "All" },
  { value: "pending", label: "Pending" },
  { value: "confirmed", label: "Confirmed" },
  { value: "arrived", label: "Arrived" },
  { value: "completed", label: "Completed" },
  { value: "cancelled", label: "Cancelled" },
  { value: "rejected", label: "Rejected" },
];

const actionConfig: Record<ActionType, { label: string; variant: "default" | "destructive" | "secondary" | "outline" | "ghost" | "link" | "gold"; next: BookingStatus; icon: React.ElementType }> = {
  confirm: { label: "Confirm", variant: "default", next: "confirmed", icon: CheckCircle },
  reject: { label: "Reject", variant: "destructive", next: "rejected", icon: XCircle },
  arrived: { label: "Mark Arrived", variant: "secondary", next: "arrived", icon: User },
  complete: { label: "Complete", variant: "outline", next: "completed", icon: CheckCircle },
};

export default function ReservationsPage() {
  const { bookings } = useAppStore();
  const [filterStatus, setFilterStatus] = useState<BookingStatus | "all">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedBooking, setSelectedBooking] = useState<(typeof enriched)[0] | null>(null);
  const [localBookings, setLocalBookings] = useState(bookings);

  const enriched = localBookings
    .filter((b) => b.restaurantId === "rest-001")
    .map((b) => ({
      ...b,
      restaurant: mockRestaurants.find((r) => r.id === b.restaurantId),
    }));

  const filtered = enriched.filter((b) => {
    if (filterStatus !== "all" && b.status !== filterStatus) return false;
    if (searchQuery && !b.confirmationCode.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  const handleAction = (bookingId: string, action: ActionType) => {
    const nextStatus = actionConfig[action].next;
    setLocalBookings((prev) =>
      prev.map((b) => b.id === bookingId ? { ...b, status: nextStatus, updatedAt: new Date().toISOString() } : b)
    );
    toast({
      title: `Booking ${nextStatus}`,
      description: `Reservation has been ${nextStatus}.`,
      variant: action === "reject" ? "error" : "success",
    });
    setSelectedBooking(null);
  };

  const getAvailableActions = (status: BookingStatus): ActionType[] => {
    const map: Record<BookingStatus, ActionType[]> = {
      pending: ["confirm", "reject"],
      confirmed: ["arrived", "reject"],
      arrived: ["complete"],
      completed: [],
      cancelled: [],
      rejected: [],
    };
    return map[status] || [];
  };

  // Status counts
  const counts = enriched.reduce((acc, b) => {
    acc[b.status] = (acc[b.status] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h2 className="text-xl font-bold text-[hsl(var(--foreground))]">Reservations</h2>
          <p className="text-sm text-[hsl(var(--muted-foreground))]">{enriched.length} total reservations</p>
        </div>
      </div>

      {/* Status Summary */}
      <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
        {[
          { status: "pending", label: "Pending", color: "text-amber-600", bg: "bg-amber-50 dark:bg-amber-900/20" },
          { status: "confirmed", label: "Confirmed", color: "text-emerald-600", bg: "bg-emerald-50 dark:bg-emerald-900/20" },
          { status: "arrived", label: "Arrived", color: "text-purple-600", bg: "bg-purple-50 dark:bg-purple-900/20" },
          { status: "completed", label: "Completed", color: "text-blue-600", bg: "bg-blue-50 dark:bg-blue-900/20" },
          { status: "cancelled", label: "Cancelled", color: "text-red-600", bg: "bg-red-50 dark:bg-red-900/20" },
          { status: "rejected", label: "Rejected", color: "text-rose-600", bg: "bg-rose-50 dark:bg-rose-900/20" },
        ].map((s) => (
          <button
            key={s.status}
            onClick={() => setFilterStatus(s.status as BookingStatus)}
            className={cn(
              "rounded-xl p-3 text-center border transition-all",
              filterStatus === s.status ? `${s.bg} border-transparent` : "border-[hsl(var(--border))] bg-[hsl(var(--card))] hover:bg-[hsl(var(--muted))]"
            )}
          >
            <div className={cn("text-xl font-bold", s.color)}>{counts[s.status] || 0}</div>
            <div className="text-xs text-[hsl(var(--muted-foreground))] mt-0.5">{s.label}</div>
          </button>
        ))}
      </div>

      {/* Filters */}
      <Card padding="sm">
        <div className="flex items-center gap-3 flex-wrap">
          <div className="relative flex-1 min-w-48">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[hsl(var(--muted-foreground))]" />
            <input
              type="text"
              placeholder="Search by confirmation code..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="input-base pl-8 text-sm"
            />
          </div>
          <div className="relative">
            <Filter size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[hsl(var(--muted-foreground))]" />
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value as BookingStatus | "all")}
              className="input-base pl-8 pr-8 text-sm appearance-none cursor-pointer"
            >
              {statusOptions.map((o) => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
            <ChevronDown size={14} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[hsl(var(--muted-foreground))] pointer-events-none" />
          </div>
          {filterStatus !== "all" && (
            <Button variant="ghost" size="sm" onClick={() => setFilterStatus("all")}>
              Clear filter
            </Button>
          )}
        </div>
      </Card>

      {/* Table */}
      <Card padding="none" className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px]">
            <thead>
              <tr className="border-b border-[hsl(var(--border))] bg-[hsl(var(--muted)/0.3)]">
                {["Code", "Date & Time", "Guests", "Status", "Special Requests", "Actions"].map((h) => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-[hsl(var(--muted-foreground))]">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <AnimatePresence>
                {filtered.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-4 py-16 text-center">
                      <AlertCircle size={36} className="mx-auto mb-3 text-[hsl(var(--muted-foreground))] opacity-30" />
                      <p className="text-[hsl(var(--muted-foreground))]">No reservations found</p>
                    </td>
                  </tr>
                ) : (
                  filtered.map((booking, i) => (
                    <motion.tr
                      key={booking.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ delay: i * 0.04 }}
                      className="border-b border-[hsl(var(--border))] hover:bg-[hsl(var(--muted)/0.3)] transition-colors"
                    >
                      <td className="px-4 py-3">
                        <span className="font-mono text-sm font-semibold text-[hsl(var(--foreground))]">
                          {booking.confirmationCode}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="text-sm text-[hsl(var(--foreground))] flex items-center gap-1.5">
                          <Calendar size={13} className="text-[hsl(var(--muted-foreground))]" />
                          {formatDate(booking.date)}
                        </div>
                        <div className="text-xs text-[hsl(var(--muted-foreground))] flex items-center gap-1.5 mt-0.5">
                          <Clock size={11} />
                          {formatTime(booking.time)}
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1.5 text-sm text-[hsl(var(--foreground))]">
                          <Users size={13} className="text-[hsl(var(--muted-foreground))]" />
                          {booking.guests} guests
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <span className={cn("inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium", getStatusColor(booking.status))}>
                          {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                        </span>
                      </td>
                      <td className="px-4 py-3 max-w-[180px]">
                        {booking.specialRequests ? (
                          <div className="flex items-start gap-1.5">
                            <MessageSquare size={12} className="text-[hsl(var(--muted-foreground))] mt-0.5 shrink-0" />
                            <span className="text-xs text-[hsl(var(--muted-foreground))] truncate">
                              {booking.specialRequests}
                            </span>
                          </div>
                        ) : (
                          <span className="text-xs text-[hsl(var(--muted-foreground))] italic">None</span>
                        )}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          {getAvailableActions(booking.status as BookingStatus).map((action) => {
                            const cfg = actionConfig[action];
                            return (
                              <Button
                                key={action}
                                size="sm"
                                variant={cfg.variant}
                                className="text-xs h-7 px-2.5"
                                onClick={() => handleAction(booking.id, action)}
                              >
                                <cfg.icon size={12} />
                                {cfg.label}
                              </Button>
                            );
                          })}
                          {getAvailableActions(booking.status as BookingStatus).length === 0 && (
                            <span className="text-xs text-[hsl(var(--muted-foreground))] italic">No actions</span>
                          )}
                        </div>
                      </td>
                    </motion.tr>
                  ))
                )}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
