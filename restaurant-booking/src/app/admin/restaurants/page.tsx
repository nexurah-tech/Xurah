"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Search, CheckCircle, XCircle, Eye, Star, MapPin, ChevronDown } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { mockRestaurants } from "@/data/restaurants";
import { toast } from "@/components/ui/Toaster";
import { getPriceSymbol, cn } from "@/lib/utils";
import Link from "next/link";

type RestaurantStatus = "all" | "active" | "pending" | "suspended";

export default function AdminRestaurantsPage() {
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState<RestaurantStatus>("all");
  const [restaurants, setRestaurants] = useState(
    mockRestaurants.map((r, i) => ({
      ...r,
      adminStatus: i < 6 ? "active" : "pending" as "active" | "pending" | "suspended",
    }))
  );

  const filtered = restaurants.filter((r) => {
    const matchSearch = r.name.toLowerCase().includes(search.toLowerCase()) ||
      r.city.toLowerCase().includes(search.toLowerCase());
    const matchStatus = filterStatus === "all" || r.adminStatus === filterStatus;
    return matchSearch && matchStatus;
  });

  const counts = {
    all: restaurants.length,
    active: restaurants.filter((r) => r.adminStatus === "active").length,
    pending: restaurants.filter((r) => r.adminStatus === "pending").length,
    suspended: restaurants.filter((r) => r.adminStatus === "suspended").length,
  };

  const updateStatus = (id: string, status: "active" | "pending" | "suspended") => {
    setRestaurants((prev) => prev.map((r) => r.id === id ? { ...r, adminStatus: status } : r));
    toast({
      title: status === "active" ? "Restaurant approved!" : "Restaurant suspended",
      variant: status === "active" ? "success" : "error",
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-[hsl(var(--foreground))]">Manage Restaurants</h2>
        <p className="text-sm text-[hsl(var(--muted-foreground))]">{restaurants.length} total listings</p>
      </div>

      {/* Quick filters */}
      <div className="flex gap-3 flex-wrap">
        {(["all", "active", "pending", "suspended"] as RestaurantStatus[]).map((s) => (
          <button
            key={s}
            onClick={() => setFilterStatus(s)}
            className={cn(
              "px-4 py-1.5 rounded-full text-sm font-medium border transition-all capitalize",
              filterStatus === s
                ? "bg-violet-500 text-white border-transparent"
                : "border-[hsl(var(--border))] text-[hsl(var(--muted-foreground))] hover:border-violet-300"
            )}
          >
            {s} ({counts[s]})
          </button>
        ))}
      </div>

      {/* Search */}
      <Card padding="sm">
        <div className="relative">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[hsl(var(--muted-foreground))]" />
          <input
            type="text"
            placeholder="Search restaurants by name or city..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input-base pl-9 text-sm"
          />
        </div>
      </Card>

      {/* Table */}
      <Card padding="none" className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px]">
            <thead>
              <tr className="border-b border-[hsl(var(--border))] bg-[hsl(var(--muted)/0.3)]">
                {["Restaurant", "City", "Cuisine", "Rating", "Status", "Actions"].map((h) => (
                  <th key={h} className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-[hsl(var(--muted-foreground))]">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((r, i) => (
                <motion.tr
                  key={r.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.04 }}
                  className="border-b border-[hsl(var(--border))] hover:bg-[hsl(var(--muted)/0.3)] transition-colors"
                >
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-xl overflow-hidden shrink-0">
                        <img src={r.coverImage} alt={r.name} className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <p className="font-semibold text-sm text-[hsl(var(--foreground))]">{r.name}</p>
                        <p className="text-xs text-[hsl(var(--muted-foreground))]">{getPriceSymbol(r.priceRange)}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-1.5 text-sm text-[hsl(var(--foreground))]">
                      <MapPin size={12} className="text-[hsl(var(--muted-foreground))]" />
                      {r.city}
                    </div>
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex flex-wrap gap-1">
                      {r.cuisine.slice(0, 2).map((c) => (
                        <Badge key={c} variant="secondary" className="text-xs">{c}</Badge>
                      ))}
                    </div>
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-1">
                      <Star size={13} className="text-amber-400" fill="currentColor" />
                      <span className="text-sm font-semibold">{r.rating}</span>
                      <span className="text-xs text-[hsl(var(--muted-foreground))]">({r.reviewCount})</span>
                    </div>
                  </td>
                  <td className="px-5 py-3">
                    <span className={cn(
                      "inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium",
                      r.adminStatus === "active" && "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400",
                      r.adminStatus === "pending" && "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
                      r.adminStatus === "suspended" && "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
                    )}>
                      {r.adminStatus.charAt(0).toUpperCase() + r.adminStatus.slice(1)}
                    </span>
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-2">
                      <Link href={`/restaurants/${r.slug}`} target="_blank">
                        <button className="h-7 w-7 flex items-center justify-center rounded-lg hover:bg-[hsl(var(--muted))] text-[hsl(var(--muted-foreground))] transition-colors">
                          <Eye size={13} />
                        </button>
                      </Link>
                      {r.adminStatus === "pending" && (
                        <button
                          onClick={() => updateStatus(r.id, "active")}
                          className="h-7 px-2.5 text-xs font-medium text-emerald-600 flex items-center gap-1 rounded-lg hover:bg-emerald-50 dark:hover:bg-emerald-900/20 transition-colors"
                        >
                          <CheckCircle size={12} /> Approve
                        </button>
                      )}
                      {r.adminStatus === "active" && (
                        <button
                          onClick={() => updateStatus(r.id, "suspended")}
                          className="h-7 px-2.5 text-xs font-medium text-red-500 flex items-center gap-1 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                        >
                          <XCircle size={12} /> Suspend
                        </button>
                      )}
                      {r.adminStatus === "suspended" && (
                        <button
                          onClick={() => updateStatus(r.id, "active")}
                          className="h-7 px-2.5 text-xs font-medium text-emerald-600 flex items-center gap-1 rounded-lg hover:bg-emerald-50 dark:hover:bg-emerald-900/20 transition-colors"
                        >
                          <CheckCircle size={12} /> Reactivate
                        </button>
                      )}
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
