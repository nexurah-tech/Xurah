"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { MapPin, Star, Clock, Heart, Users } from "lucide-react";
import { Restaurant } from "@/types";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { useAppStore } from "@/store/useAppStore";
import { cn, getPriceSymbol, truncate } from "@/lib/utils";

interface RestaurantCardProps {
  restaurant: Restaurant;
  view?: "grid" | "list";
  index?: number;
}

export default function RestaurantCard({ restaurant, view = "grid", index = 0 }: RestaurantCardProps) {
  const { savedRestaurants, toggleSavedRestaurant } = useAppStore();
  const isSaved = savedRestaurants.includes(restaurant.id);

  if (view === "list") {
    return (
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3, delay: index * 0.05 }}
      >
        <Link href={`/restaurants/${restaurant.slug}`}>
          <div className="group flex gap-4 bg-[hsl(var(--card))] border border-[hsl(var(--border))] rounded-2xl overflow-hidden hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300">
            <div className="relative w-48 shrink-0">
              <Image
                src={restaurant.coverImage}
                alt={restaurant.name}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                sizes="192px"
              />
              <button
                onClick={(e) => { e.preventDefault(); toggleSavedRestaurant(restaurant.id); }}
                className={cn(
                  "absolute top-3 right-3 h-8 w-8 flex items-center justify-center rounded-full backdrop-blur-sm transition-all",
                  isSaved ? "bg-red-500 text-white" : "bg-[hsl(var(--card))]/80 text-[hsl(var(--muted-foreground))] hover:text-red-500"
                )}
              >
                <Heart size={14} fill={isSaved ? "currentColor" : "none"} />
              </button>
            </div>
            <div className="flex-1 p-4 flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="font-semibold text-[hsl(var(--foreground))] group-hover:text-[hsl(var(--primary))] transition-colors">
                      {restaurant.name}
                    </h3>
                    <div className="flex items-center gap-2 mt-1">
                      <div className="flex items-center gap-1">
                        <Star size={13} className="text-amber-400" fill="currentColor" />
                        <span className="text-sm font-semibold">{restaurant.rating}</span>
                        <span className="text-xs text-[hsl(var(--muted-foreground))]">({restaurant.reviewCount})</span>
                      </div>
                      <span className="text-[hsl(var(--muted-foreground))]">·</span>
                      <span className="text-sm text-[hsl(var(--primary))] font-medium">{getPriceSymbol(restaurant.priceRange)}</span>
                    </div>
                  </div>
                </div>
                <p className="text-sm text-[hsl(var(--muted-foreground))] mb-3">
                  {truncate(restaurant.shortDescription, 100)}
                </p>
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {restaurant.cuisine.slice(0, 3).map((c) => (
                    <Badge key={c} variant="secondary" className="text-xs">{c}</Badge>
                  ))}
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1 text-xs text-[hsl(var(--muted-foreground))]">
                  <MapPin size={12} /> {restaurant.city}
                </div>
                <Button size="sm" variant="gold">Reserve</Button>
              </div>
            </div>
          </div>
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
      className="cursor-pointer group"
    >
      <Link href={`/restaurants/${restaurant.slug}`}>
        <div className="bg-[hsl(var(--card))] border border-[hsl(var(--border))] rounded-3xl overflow-hidden hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
          {/* Image */}
          <div className="relative h-56 overflow-hidden">
            <Image
              src={restaurant.coverImage}
              alt={restaurant.name}
              fill
              className="object-cover group-hover:scale-110 transition-transform duration-700"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
            
            {/* Featured badge */}
            {restaurant.featured && (
              <div className="absolute top-4 left-4">
                <Badge className="bg-[#00594E] text-[#FFF6E4] text-[10px] font-bold px-3 py-1 shadow-lg backdrop-blur-md rounded-full uppercase tracking-wider border border-white/10">
                  ✦ Featured
                </Badge>
              </div>
            )}

            {/* Save button */}
            <button
              onClick={(e) => { e.preventDefault(); toggleSavedRestaurant(restaurant.id); }}
              className={cn(
                "absolute top-4 right-4 h-10 w-10 flex items-center justify-center rounded-full transition-all shadow-xl cursor-pointer active:scale-90",
                isSaved ? "bg-red-500 text-white" : "bg-[hsl(var(--card))] text-[hsl(var(--foreground))] hover:text-red-500 hover:shadow-2xl"
              )}
            >
              <Heart size={18} fill={isSaved ? "currentColor" : "none"} className={cn(isSaved && "animate-pulse")} />
            </button>

            {/* Rating overlay */}
            <div className="absolute bottom-4 left-4 flex items-center gap-1.5 bg-[hsl(var(--card))] rounded-full px-3 py-1.5 shadow-lg border border-[hsl(var(--border))]/30">
              <Star size={14} className="text-amber-500" fill="currentColor" />
              <span className="text-sm font-bold text-[hsl(var(--foreground))]">{restaurant.rating}</span>
              <span className="text-[10px] text-[hsl(var(--muted-foreground))] font-medium">({restaurant.reviewCount})</span>
            </div>
          </div>

          {/* Content */}
          <div className="p-6">
            <div className="flex justify-between items-start mb-2">
              <h3 className="font-bold text-xl text-[hsl(var(--foreground))] group-hover:text-[hsl(var(--primary))] transition-colors leading-tight">
                {restaurant.name}
              </h3>
              <span className="text-lg font-bold text-[hsl(var(--primary))] shrink-0">{getPriceSymbol(restaurant.priceRange)}</span>
            </div>
            
            <div className="flex items-center gap-2 text-xs text-[hsl(var(--muted-foreground))] mb-4 font-medium">
              <div className="flex items-center gap-1">
                <MapPin size={13} className="text-[hsl(var(--primary))]" />
                <span>{restaurant.city}</span>
              </div>
              <span className="w-1 h-1 rounded-full bg-[hsl(var(--border))]" />
              <div className="flex items-center gap-1">
                <Clock size={13} className="text-[hsl(var(--primary))]" />
                <span>Open Now</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5 mb-6">
              {restaurant.cuisine.slice(0, 2).map((c) => (
                <Badge key={c} variant="secondary" className="text-[10px] font-bold px-3 py-1 uppercase tracking-tight bg-[hsl(var(--accent))] text-[hsl(var(--primary))] border-none">
                  {c}
                </Badge>
              ))}
            </div>

            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-1.5 text-xs text-[hsl(var(--muted-foreground))] font-semibold">
                <Users size={14} className="text-[hsl(var(--primary))]" />
                <span>Up to {restaurant.capacity} guests</span>
              </div>
              <Button size="sm" variant="brand" className="rounded-xl px-5 h-9 text-xs font-bold">
                Book Table
              </Button>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>

  );
}
