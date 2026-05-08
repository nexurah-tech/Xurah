"use client";

import { motion } from "framer-motion";
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, LineChart, Line, Cell,
} from "recharts";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { mockAnalytics } from "@/data/analytics";
import { formatCurrency } from "@/lib/utils";
import { TrendingUp, Users, Star, Percent } from "lucide-react";

export default function AnalyticsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-[hsl(var(--foreground))]">Analytics</h2>
        <p className="text-sm text-[hsl(var(--muted-foreground))]">Detailed performance metrics for your restaurant</p>
      </div>

      {/* KPI row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { icon: TrendingUp, label: "Total Revenue", value: formatCurrency(mockAnalytics.totalRevenue), color: "text-[hsl(var(--primary))]", bg: "bg-[hsl(var(--accent))]" },
          { icon: Users, label: "Total Guests", value: mockAnalytics.totalGuests.toLocaleString(), color: "text-blue-600", bg: "bg-blue-50 dark:bg-blue-900/20" },
          { icon: Star, label: "Avg Rating", value: mockAnalytics.avgRating.toFixed(1), color: "text-amber-500", bg: "bg-amber-50 dark:bg-amber-900/20" },
          { icon: Percent, label: "Occupancy Rate", value: `${mockAnalytics.occupancyRate}%`, color: "text-emerald-600", bg: "bg-emerald-50 dark:bg-emerald-900/20" },
        ].map((kpi, i) => (
          <motion.div key={kpi.label} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}>
            <Card padding="md">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs text-[hsl(var(--muted-foreground))]">{kpi.label}</p>
                  <p className={`text-2xl font-bold mt-1 ${kpi.color}`}>{kpi.value}</p>
                </div>
                <div className={`h-9 w-9 rounded-xl flex items-center justify-center ${kpi.bg}`}>
                  <kpi.icon size={18} className={kpi.color} />
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Revenue trend */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
        <Card padding="md">
          <CardHeader>
            <CardTitle>Revenue vs Bookings (12 Months)</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={mockAnalytics.monthlyRevenue}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} axisLine={false} tickLine={false} />
                <YAxis yAxisId="left" tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} />
                <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: "12px", fontSize: 12 }}
                  formatter={(v, name) => [name === "revenue" ? formatCurrency(Number(v)) : v, name === "revenue" ? "Revenue" : "Bookings"]}
                />
                <Line yAxisId="left" type="monotone" dataKey="revenue" stroke="#d4a853" strokeWidth={2.5} dot={false} />
                <Line yAxisId="right" type="monotone" dataKey="bookings" stroke="#6366f1" strokeWidth={2} dot={false} strokeDasharray="4 2" />
              </LineChart>
            </ResponsiveContainer>
            <div className="flex items-center gap-6 mt-3 justify-center">
              <div className="flex items-center gap-2"><div className="h-2 w-6 rounded-full bg-[#d4a853]" /><span className="text-xs text-[hsl(var(--muted-foreground))]">Revenue</span></div>
              <div className="flex items-center gap-2"><div className="h-2 w-6 rounded-full bg-[#6366f1]" /><span className="text-xs text-[hsl(var(--muted-foreground))]">Bookings</span></div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top dishes */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <Card padding="md">
            <CardHeader><CardTitle>Top Dishes</CardTitle></CardHeader>
            <CardContent>
              <div className="space-y-3">
                {mockAnalytics.topDishes.map((dish, i) => (
                  <div key={dish.name} className="flex items-center gap-3">
                    <span className="text-sm font-bold text-[hsl(var(--muted-foreground))] w-5">{i + 1}</span>
                    <div className="flex-1">
                      <div className="flex justify-between text-sm mb-1">
                        <span className="font-medium text-[hsl(var(--foreground))]">{dish.name}</span>
                        <span className="text-[hsl(var(--muted-foreground))]">{dish.orders}</span>
                      </div>
                      <div className="h-1.5 bg-[hsl(var(--muted))] rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${(dish.orders / mockAnalytics.topDishes[0].orders) * 100}%` }}
                          transition={{ delay: 0.3 + i * 0.08, duration: 0.6 }}
                          className="h-full bg-gradient-to-r from-[#d4a853] to-[#f0c878] rounded-full"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Bookings by time */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}>
          <Card padding="md">
            <CardHeader><CardTitle>Peak Dining Hours</CardTitle></CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={mockAnalytics.bookingsByTime}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                  <XAxis dataKey="time" tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: "12px", fontSize: 12 }} />
                  <Bar dataKey="bookings" radius={[4, 4, 0, 0]}>
                    {mockAnalytics.bookingsByTime.map((entry, i) => (
                      <Cell key={i} fill={entry.bookings >= 130 ? "#d4a853" : "#e2c48a"} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
