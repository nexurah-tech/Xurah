"use client";

import { motion } from "framer-motion";
import {
  Store, Users, CalendarDays, DollarSign,
  ArrowUpRight, TrendingUp, AlertCircle, CheckCircle,
} from "lucide-react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, LineChart, Line,
} from "recharts";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { mockAdminStats } from "@/data/analytics";
import { mockRestaurants } from "@/data/restaurants";
import { formatCurrency } from "@/lib/utils";

const statCards = [
  {
    label: "Total Restaurants",
    value: mockAdminStats.totalRestaurants,
    sub: `${mockAdminStats.activeRestaurants} active`,
    icon: Store,
    color: "text-violet-600",
    bg: "bg-violet-50 dark:bg-violet-900/20",
    change: "+12 this month",
    up: true,
  },
  {
    label: "Total Users",
    value: mockAdminStats.totalUsers.toLocaleString(),
    sub: "Registered diners",
    icon: Users,
    color: "text-blue-600",
    bg: "bg-blue-50 dark:bg-blue-900/20",
    change: "+1,240 this month",
    up: true,
  },
  {
    label: "Total Bookings",
    value: mockAdminStats.totalBookings.toLocaleString(),
    sub: "All time",
    icon: CalendarDays,
    color: "text-emerald-600",
    bg: "bg-emerald-50 dark:bg-emerald-900/20",
    change: "+8.4% vs last month",
    up: true,
  },
  {
    label: "Platform Revenue",
    value: formatCurrency(mockAdminStats.totalRevenue),
    sub: "Commission earned",
    icon: DollarSign,
    color: "text-[hsl(var(--primary))]",
    bg: "bg-[hsl(var(--accent))]",
    change: "+15.2% vs last month",
    up: true,
  },
];

const pendingRestaurants = mockRestaurants.filter((_, i) => i >= 6);

export default function AdminPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-[hsl(var(--foreground))]">Admin Overview</h2>
          <p className="text-sm text-[hsl(var(--muted-foreground))]">Platform-wide performance metrics</p>
        </div>
        {mockAdminStats.pendingApprovals > 0 && (
          <div className="flex items-center gap-2 px-3 py-2 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-xl text-amber-700 dark:text-amber-400 text-sm">
            <AlertCircle size={15} />
            <span className="font-medium">{mockAdminStats.pendingApprovals} pending approvals</span>
          </div>
        )}
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((stat, i) => (
          <motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}>
            <Card padding="md" className="relative overflow-hidden">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs font-medium text-[hsl(var(--muted-foreground))] mb-1">{stat.label}</p>
                  <p className="text-2xl font-bold text-[hsl(var(--foreground))]">{stat.value}</p>
                  <p className="text-xs text-[hsl(var(--muted-foreground))] mt-0.5">{stat.sub}</p>
                  <div className="flex items-center gap-1 mt-1.5 text-xs font-medium text-emerald-600">
                    <ArrowUpRight size={12} />
                    {stat.change}
                  </div>
                </div>
                <div className={`h-10 w-10 rounded-xl flex items-center justify-center ${stat.bg}`}>
                  <stat.icon size={20} className={stat.color} />
                </div>
              </div>
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-violet-500 to-transparent opacity-30" />
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <Card padding="md">
            <CardHeader><CardTitle>Monthly Growth</CardTitle></CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={240}>
                <BarChart data={mockAdminStats.monthlyGrowth}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                  <XAxis dataKey="month" tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} axisLine={false} tickLine={false} />
                  <YAxis yAxisId="left" tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} axisLine={false} tickLine={false} />
                  <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: "12px", fontSize: 12 }} />
                  <Bar yAxisId="left" dataKey="restaurants" fill="#8b5cf6" radius={[4, 4, 0, 0]} name="Restaurants" />
                  <Bar yAxisId="right" dataKey="users" fill="#d4a853" radius={[4, 4, 0, 0]} name="Users" />
                </BarChart>
              </ResponsiveContainer>
              <div className="flex items-center gap-6 mt-3 justify-center">
                <div className="flex items-center gap-2"><div className="h-2 w-4 rounded-full bg-violet-500" /><span className="text-xs text-[hsl(var(--muted-foreground))]">Restaurants</span></div>
                <div className="flex items-center gap-2"><div className="h-2 w-4 rounded-full bg-[#d4a853]" /><span className="text-xs text-[hsl(var(--muted-foreground))]">Users</span></div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}>
          <Card padding="md">
            <CardHeader><CardTitle>Revenue Trend</CardTitle></CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={240}>
                <LineChart data={mockAdminStats.monthlyGrowth}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="month" tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} />
                  <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: "12px", fontSize: 12 }} formatter={(v) => [formatCurrency(Number(v)), "Revenue"]} />
                  <Line type="monotone" dataKey="revenue" stroke="#8b5cf6" strokeWidth={2.5} dot={{ fill: "#8b5cf6", r: 4 }} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Pending Approvals */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
        <Card padding="none">
          <div className="flex items-center justify-between px-5 py-4 border-b border-[hsl(var(--border))]">
            <CardTitle>Pending Restaurant Approvals</CardTitle>
            <Badge variant="warning">{pendingRestaurants.length} pending</Badge>
          </div>
          <div className="divide-y divide-[hsl(var(--border))]">
            {pendingRestaurants.map((r) => (
              <div key={r.id} className="flex items-center justify-between px-5 py-4 hover:bg-[hsl(var(--muted)/0.3)] transition-colors">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-xl overflow-hidden">
                    <img src={r.coverImage} alt={r.name} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <p className="font-medium text-sm text-[hsl(var(--foreground))]">{r.name}</p>
                    <p className="text-xs text-[hsl(var(--muted-foreground))]">{r.city} · {r.cuisine[0]}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="warning">Pending</Badge>
                  <button className="text-xs font-medium text-emerald-600 hover:text-emerald-700 flex items-center gap-1 px-3 py-1.5 rounded-lg hover:bg-emerald-50 dark:hover:bg-emerald-900/20 transition-colors">
                    <CheckCircle size={13} /> Approve
                  </button>
                  <button className="text-xs font-medium text-red-500 hover:text-red-600 flex items-center gap-1 px-3 py-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors">
                    Reject
                  </button>
                </div>
              </div>
            ))}
            {pendingRestaurants.length === 0 && (
              <div className="px-5 py-10 text-center text-[hsl(var(--muted-foreground))]">
                <CheckCircle size={32} className="mx-auto mb-2 text-emerald-400" />
                <p>All restaurants approved!</p>
              </div>
            )}
          </div>
        </Card>
      </motion.div>
    </div>
  );
}
