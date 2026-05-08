"use client";

import { motion } from "framer-motion";
import {
  CalendarDays, TrendingUp, Users, Star,
  ArrowUpRight, ArrowDownRight, Clock, CheckCircle,
  XCircle, AlertCircle,
} from "lucide-react";
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, PieChart, Pie, Cell,
} from "recharts";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { mockAnalytics } from "@/data/analytics";
import { mockBookings } from "@/data/bookings";
import { mockRestaurants } from "@/data/restaurants";
import { formatDate, formatTime, formatCurrency, getStatusColor, cn } from "@/lib/utils";

const PIE_COLORS = ["#10b981", "#d4a853", "#f59e0b", "#ef4444", "#6366f1"];

const statCards = [
  {
    label: "Total Bookings",
    value: "1,248",
    change: "+12.4%",
    up: true,
    icon: CalendarDays,
    color: "text-emerald-600",
    bg: "bg-emerald-50 dark:bg-emerald-900/20",
  },
  {
    label: "Revenue (Month)",
    value: "$28,400",
    change: "+8.1%",
    up: true,
    icon: TrendingUp,
    color: "text-[hsl(var(--primary))]",
    bg: "bg-[hsl(var(--accent))]",
  },
  {
    label: "Avg. Party Size",
    value: "3.1",
    change: "+0.2",
    up: true,
    icon: Users,
    color: "text-blue-600",
    bg: "bg-blue-50 dark:bg-blue-900/20",
  },
  {
    label: "Avg. Rating",
    value: "4.8",
    change: "-0.02",
    up: false,
    icon: Star,
    color: "text-amber-500",
    bg: "bg-amber-50 dark:bg-amber-900/20",
  },
];

const recentBookings = mockBookings
  .filter((b) => b.restaurantId === "rest-001")
  .map((b) => ({
    ...b,
    restaurant: mockRestaurants.find((r) => r.id === b.restaurantId),
  }))
  .slice(0, 5);

function StatCard({ stat, index }: { stat: typeof statCards[0]; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.07 }}
    >
      <Card padding="md" className="relative overflow-hidden">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-xs font-medium text-[hsl(var(--muted-foreground))] mb-1">{stat.label}</p>
            <p className="text-2xl font-bold text-[hsl(var(--foreground))]">{stat.value}</p>
            <div className={cn(
              "flex items-center gap-1 mt-1 text-xs font-medium",
              stat.up ? "text-emerald-600" : "text-red-500"
            )}>
              {stat.up ? <ArrowUpRight size={13} /> : <ArrowDownRight size={13} />}
              {stat.change} vs last month
            </div>
          </div>
          <div className={cn("h-10 w-10 rounded-xl flex items-center justify-center", stat.bg)}>
            <stat.icon size={20} className={stat.color} />
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#d4a853] to-transparent opacity-50" />
      </Card>
    </motion.div>
  );
}

const statusIcon = {
  confirmed: <CheckCircle size={14} className="text-emerald-500" />,
  pending: <AlertCircle size={14} className="text-amber-500" />,
  cancelled: <XCircle size={14} className="text-red-500" />,
  completed: <CheckCircle size={14} className="text-blue-500" />,
  arrived: <CheckCircle size={14} className="text-purple-500" />,
  rejected: <XCircle size={14} className="text-rose-500" />,
};

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* Welcome */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-[hsl(var(--foreground))]">Welcome back, Marcus 👋</h2>
          <p className="text-sm text-[hsl(var(--muted-foreground))]">
            Here&apos;s what&apos;s happening at The Golden Fork today.
          </p>
        </div>
        <div className="hidden sm:flex items-center gap-2 text-xs text-[hsl(var(--muted-foreground))]">
          <div className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
          Restaurant Open
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((stat, i) => (
          <StatCard key={stat.label} stat={stat} index={i} />
        ))}
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Revenue Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="lg:col-span-2"
        >
          <Card padding="md">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Monthly Revenue</CardTitle>
                <Badge variant="success">+8.1% this month</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={240}>
                <AreaChart data={mockAnalytics.monthlyRevenue}>
                  <defs>
                    <linearGradient id="revenueGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#d4a853" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#d4a853" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="month" tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} />
                  <Tooltip
                    contentStyle={{
                      background: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "12px",
                      fontSize: 12,
                    }}
                    formatter={(v) => [formatCurrency(Number(v)), "Revenue"]}
                  />
                  <Area type="monotone" dataKey="revenue" stroke="#d4a853" strokeWidth={2} fill="url(#revenueGrad)" />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>

        {/* Booking Status Pie */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
        >
          <Card padding="md" className="h-full">
            <CardHeader><CardTitle>Booking Status</CardTitle></CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={180}>
                <PieChart>
                  <Pie
                    data={mockAnalytics.bookingsByStatus}
                    dataKey="count"
                    nameKey="status"
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={80}
                    paddingAngle={3}
                  >
                    {mockAnalytics.bookingsByStatus.map((_, i) => (
                      <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      background: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "12px",
                      fontSize: 12,
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="space-y-2 mt-2">
                {mockAnalytics.bookingsByStatus.map((item, i) => (
                  <div key={item.status} className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <div className="h-2.5 w-2.5 rounded-full" style={{ background: PIE_COLORS[i] }} />
                      <span className="text-[hsl(var(--muted-foreground))]">{item.status}</span>
                    </div>
                    <span className="font-semibold text-[hsl(var(--foreground))]">{item.count}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Bookings by Day */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card padding="md">
            <CardHeader><CardTitle>Bookings by Day</CardTitle></CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={mockAnalytics.bookingsByDay}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                  <XAxis dataKey="day" tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} axisLine={false} tickLine={false} />
                  <Tooltip
                    contentStyle={{
                      background: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "12px",
                      fontSize: 12,
                    }}
                  />
                  <Bar dataKey="bookings" fill="#d4a853" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>

        {/* Peak Hours */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
        >
          <Card padding="md">
            <CardHeader><CardTitle>Peak Hours</CardTitle></CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={mockAnalytics.bookingsByTime}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                  <XAxis dataKey="time" tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} axisLine={false} tickLine={false} />
                  <Tooltip
                    contentStyle={{
                      background: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "12px",
                      fontSize: 12,
                    }}
                  />
                  <Bar dataKey="bookings" fill="#6366f1" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Recent Reservations */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <Card padding="none">
          <div className="flex items-center justify-between px-5 py-4 border-b border-[hsl(var(--border))]">
            <CardTitle>Recent Reservations</CardTitle>
            <a href="/dashboard/reservations" className="text-sm text-[hsl(var(--primary))] hover:underline font-medium">
              View all
            </a>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[hsl(var(--border))]">
                  {["Guest", "Date", "Time", "Guests", "Status", "Code"].map((h) => (
                    <th key={h} className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-[hsl(var(--muted-foreground))]">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {recentBookings.map((booking, i) => (
                  <motion.tr
                    key={booking.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 + i * 0.05 }}
                    className="border-b border-[hsl(var(--border))] hover:bg-[hsl(var(--muted)/0.5)] transition-colors"
                  >
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-2.5">
                        <div className="h-7 w-7 rounded-full bg-gradient-to-br from-[#d4a853] to-[#b8891f] flex items-center justify-center">
                          <span className="text-[10px] font-bold text-white">G</span>
                        </div>
                        <span className="text-sm font-medium text-[hsl(var(--foreground))]">Guest</span>
                      </div>
                    </td>
                    <td className="px-5 py-3 text-sm text-[hsl(var(--foreground))]">
                      <div className="flex items-center gap-1.5">
                        <CalendarDays size={13} className="text-[hsl(var(--muted-foreground))]" />
                        {formatDate(booking.date)}
                      </div>
                    </td>
                    <td className="px-5 py-3 text-sm text-[hsl(var(--foreground))]">
                      <div className="flex items-center gap-1.5">
                        <Clock size={13} className="text-[hsl(var(--muted-foreground))]" />
                        {formatTime(booking.time)}
                      </div>
                    </td>
                    <td className="px-5 py-3 text-sm text-[hsl(var(--foreground))]">{booking.guests}</td>
                    <td className="px-5 py-3">
                      <div className={cn("inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium", getStatusColor(booking.status))}>
                        {statusIcon[booking.status as keyof typeof statusIcon]}
                        {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                      </div>
                    </td>
                    <td className="px-5 py-3">
                      <span className="font-mono text-xs text-[hsl(var(--muted-foreground))]">{booking.confirmationCode}</span>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </motion.div>
    </div>
  );
}
