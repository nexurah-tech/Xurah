"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Search, Shield, ShieldOff, User, Mail, Phone, Calendar } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { mockUsers } from "@/data/users";
import { toast } from "@/components/ui/Toaster";
import { formatDate, cn } from "@/lib/utils";

type RoleFilter = "all" | "customer" | "owner" | "admin";

export default function AdminUsersPage() {
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState<RoleFilter>("all");
  const [users, setUsers] = useState(mockUsers.map((u) => ({ ...u, suspended: false })));

  const filtered = users.filter((u) => {
    const matchSearch = u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase());
    const matchRole = roleFilter === "all" || u.role === roleFilter;
    return matchSearch && matchRole;
  });

  const toggleSuspend = (id: string) => {
    setUsers((prev) => prev.map((u) => u.id === id ? { ...u, suspended: !u.suspended } : u));
    const user = users.find((u) => u.id === id);
    toast({
      title: user?.suspended ? "User reactivated" : "User suspended",
      variant: user?.suspended ? "success" : "warning",
    });
  };

  const roleColors: Record<string, string> = {
    customer: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
    owner: "bg-[hsl(var(--accent))] text-[hsl(var(--primary))]",
    admin: "bg-violet-100 text-violet-700 dark:bg-violet-900/30 dark:text-violet-400",
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-[hsl(var(--foreground))]">User Management</h2>
        <p className="text-sm text-[hsl(var(--muted-foreground))]">{users.length} registered users</p>
      </div>

      {/* Role filters */}
      <div className="flex gap-3 flex-wrap">
        {(["all", "customer", "owner", "admin"] as RoleFilter[]).map((role) => (
          <button
            key={role}
            onClick={() => setRoleFilter(role)}
            className={cn(
              "px-4 py-1.5 rounded-full text-sm font-medium border transition-all capitalize",
              roleFilter === role
                ? "bg-violet-500 text-white border-transparent"
                : "border-[hsl(var(--border))] text-[hsl(var(--muted-foreground))] hover:border-violet-300"
            )}
          >
            {role} ({role === "all" ? users.length : users.filter((u) => u.role === role).length})
          </button>
        ))}
      </div>

      {/* Search */}
      <Card padding="sm">
        <div className="relative">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[hsl(var(--muted-foreground))]" />
          <input
            type="text"
            placeholder="Search by name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input-base pl-9 text-sm"
          />
        </div>
      </Card>

      {/* Users grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((user, i) => (
          <motion.div key={user.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}>
            <Card padding="md" className={cn("transition-opacity", user.suspended && "opacity-60")}>
              <div className="flex items-start gap-4">
                <div className="h-11 w-11 rounded-xl bg-gradient-to-br from-[#d4a853] to-[#b8891f] flex items-center justify-center text-white font-bold text-lg shrink-0">
                  {user.name.charAt(0)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-semibold text-[hsl(var(--foreground))]">{user.name}</p>
                      <div className="flex items-center gap-1.5 mt-1">
                        <span className={cn("px-2 py-0.5 rounded-full text-xs font-medium capitalize", roleColors[user.role])}>
                          {user.role}
                        </span>
                        {user.suspended && (
                          <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400">
                            Suspended
                          </span>
                        )}
                      </div>
                    </div>
                    <button
                      onClick={() => toggleSuspend(user.id)}
                      className={cn(
                        "h-8 px-2.5 text-xs font-medium flex items-center gap-1 rounded-lg transition-colors",
                        user.suspended
                          ? "text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-900/20"
                          : "text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20"
                      )}
                    >
                      {user.suspended ? <><Shield size={12} /> Activate</> : <><ShieldOff size={12} /> Suspend</>}
                    </button>
                  </div>
                  <div className="mt-3 space-y-1.5">
                    <div className="flex items-center gap-2 text-xs text-[hsl(var(--muted-foreground))]">
                      <Mail size={11} /> {user.email}
                    </div>
                    {user.phone && (
                      <div className="flex items-center gap-2 text-xs text-[hsl(var(--muted-foreground))]">
                        <Phone size={11} /> {user.phone}
                      </div>
                    )}
                    <div className="flex items-center gap-2 text-xs text-[hsl(var(--muted-foreground))]">
                      <Calendar size={11} /> Joined {formatDate(user.createdAt)}
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
