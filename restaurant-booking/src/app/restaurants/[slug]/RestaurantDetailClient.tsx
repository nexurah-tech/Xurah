"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  MapPin, Star, Clock, Phone, Mail, Globe, Heart, Share2,
  ChevronLeft, ChevronRight, Check, Users, Calendar, ArrowRight,
} from "lucide-react";
import { Restaurant } from "@/types";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { StarRating } from "@/components/ui/StarRating";
import { Card } from "@/components/ui/Card";
import { useAppStore } from "@/store/useAppStore";
import { getReviewsByRestaurant } from "@/data/reviews";
import { cn, getPriceSymbol, formatDate, formatTime, generateTimeSlots } from "@/lib/utils";

interface Props {
  restaurant: Restaurant;
}

const DAYS = ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"] as const;

export default function RestaurantDetailClient({ restaurant }: Props) {
  const { savedRestaurants, toggleSavedRestaurant } = useAppStore();
  const isSaved = savedRestaurants.includes(restaurant.id);
  const [activeImage, setActiveImage] = useState(0);
  const [activeTab, setActiveTab] = useState<"overview" | "menu" | "reviews">("overview");
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split("T")[0]);
  const [selectedGuests, setSelectedGuests] = useState(2);

  const reviews = getReviewsByRestaurant(restaurant.id);
  const timeSlots = generateTimeSlots("18:00", "22:00", 30);

  const today = new Date().toLocaleDateString("en-US", { weekday: "long" }).toLowerCase() as typeof DAYS[number];
  const todayHours = restaurant.openingHours[today];

  return (
    <div className="min-h-screen pb-24 md:pb-0">
      {/* ─── Gallery ───────────────────────────────────────────────────── */}
      <div className="relative h-[50vh] md:h-[60vh] overflow-hidden bg-gray-900">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeImage}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="absolute inset-0"
          >
            <Image
              src={restaurant.images[activeImage]}
              alt={`${restaurant.name} - photo ${activeImage + 1}`}
              fill
              className="object-cover"
              priority
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
          </motion.div>
        </AnimatePresence>

        {/* Navigation arrows */}
        {restaurant.images.length > 1 && (
          <>
            <button
              onClick={() => setActiveImage((prev) => (prev - 1 + restaurant.images.length) % restaurant.images.length)}
              className="absolute left-4 top-1/2 -translate-y-1/2 h-10 w-10 flex items-center justify-center rounded-full bg-black/40 backdrop-blur-sm text-white hover:bg-black/60 transition-colors"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={() => setActiveImage((prev) => (prev + 1) % restaurant.images.length)}
              className="absolute right-4 top-1/2 -translate-y-1/2 h-10 w-10 flex items-center justify-center rounded-full bg-black/40 backdrop-blur-sm text-white hover:bg-black/60 transition-colors"
            >
              <ChevronRight size={20} />
            </button>
          </>
        )}

        {/* Thumbnails */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
          {restaurant.images.map((_, i) => (
            <button
              key={i}
              onClick={() => setActiveImage(i)}
              className={cn(
                "h-1.5 rounded-full transition-all",
                i === activeImage ? "w-8 bg-white" : "w-1.5 bg-white/50 hover:bg-white/80"
              )}
            />
          ))}
        </div>

        {/* Back + Actions */}
        <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
          <Link href="/restaurants">
            <button className="flex items-center gap-2 px-3 py-2 rounded-xl bg-black/40 backdrop-blur-sm text-white text-sm hover:bg-black/60 transition-colors">
              <ChevronLeft size={16} /> Back
            </button>
          </Link>
          <div className="flex gap-2">
            <button
              onClick={() => toggleSavedRestaurant(restaurant.id)}
              className={cn(
                "h-10 w-10 flex items-center justify-center rounded-full backdrop-blur-sm transition-all",
                isSaved ? "bg-red-500 text-white" : "bg-black/40 text-white hover:bg-black/60"
              )}
            >
              <Heart size={18} fill={isSaved ? "currentColor" : "none"} />
            </button>
            <button className="h-10 w-10 flex items-center justify-center rounded-full bg-black/40 backdrop-blur-sm text-white hover:bg-black/60 transition-colors">
              <Share2 size={16} />
            </button>
          </div>
        </div>
      </div>

      <div className="container py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* ─── Main Content ─────────────────────────────────────────── */}
          <div className="lg:col-span-2 space-y-8">
            {/* Header */}
            <div>
              <div className="flex items-start justify-between gap-4 mb-3">
                <div>
                  <h1 className="text-3xl md:text-4xl font-bold text-[hsl(var(--foreground))] mb-2">
                    {restaurant.name}
                  </h1>
                  <div className="flex flex-wrap items-center gap-3 text-sm text-[hsl(var(--muted-foreground))]">
                    <div className="flex items-center gap-1">
                      <Star size={14} className="text-amber-400" fill="currentColor" />
                      <span className="font-semibold text-[hsl(var(--foreground))]">{restaurant.rating}</span>
                      <span>({restaurant.reviewCount} reviews)</span>
                    </div>
                    <span>·</span>
                    <span className="font-semibold text-[hsl(var(--primary))]">{getPriceSymbol(restaurant.priceRange)}</span>
                    <span>·</span>
                    <div className="flex items-center gap-1">
                      <MapPin size={13} />
                      {restaurant.city}
                    </div>
                  </div>
                </div>
              </div>

              {/* Cuisine badges */}
              <div className="flex flex-wrap gap-2 mb-4">
                {restaurant.cuisine.map((c) => (
                  <Badge key={c} variant="secondary">{c}</Badge>
                ))}
                {restaurant.tags.map((t) => (
                  <Badge key={t} variant="outline">{t}</Badge>
                ))}
              </div>
            </div>

            {/* Tabs */}
            <div className="border-b border-[hsl(var(--border))]">
              <div className="flex gap-0">
                {(["overview", "reviews"] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={cn(
                      "px-5 py-3 text-sm font-medium capitalize transition-all border-b-2 -mb-px",
                      activeTab === tab
                        ? "border-[hsl(var(--primary))] text-[hsl(var(--primary))]"
                        : "border-transparent text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))]"
                    )}
                  >
                    {tab}
                    {tab === "reviews" && <span className="ml-1.5 text-xs">({reviews.length})</span>}
                  </button>
                ))}
              </div>
            </div>

            <AnimatePresence mode="wait">
              {activeTab === "overview" && (
                <motion.div
                  key="overview"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-8"
                >
                  {/* Description */}
                  <div>
                    <h2 className="text-lg font-semibold text-[hsl(var(--foreground))] mb-3">About</h2>
                    <p className="text-[hsl(var(--muted-foreground))] leading-relaxed">{restaurant.description}</p>
                  </div>

                  {/* Amenities */}
                  <div>
                    <h2 className="text-lg font-semibold text-[hsl(var(--foreground))] mb-4">Amenities</h2>
                    <div className="grid grid-cols-2 gap-2">
                      {restaurant.amenities.map((amenity) => (
                        <div key={amenity} className="flex items-center gap-2 text-sm text-[hsl(var(--foreground))]">
                          <div className="h-5 w-5 rounded-full bg-[hsl(var(--accent))] flex items-center justify-center shrink-0">
                            <Check size={11} className="text-[hsl(var(--primary))]" />
                          </div>
                          {amenity}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Hours */}
                  <div>
                    <h2 className="text-lg font-semibold text-[hsl(var(--foreground))] mb-4">Opening Hours</h2>
                    <Card padding="md">
                      <div className="space-y-2">
                        {DAYS.map((day) => {
                          const hours = restaurant.openingHours[day];
                          const isToday = day === today;
                          return (
                            <div
                              key={day}
                              className={cn(
                                "flex items-center justify-between py-2 px-3 rounded-lg text-sm",
                                isToday && "bg-[hsl(var(--accent))]"
                              )}
                            >
                              <span className={cn("capitalize font-medium", isToday && "text-[hsl(var(--primary))]")}>
                                {day} {isToday && "(Today)"}
                              </span>
                              <span className={cn("text-[hsl(var(--muted-foreground))]", isToday && "text-[hsl(var(--primary))] font-semibold")}>
                                {hours.open ? `${formatTime(hours.start)} – ${formatTime(hours.end)}` : "Closed"}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </Card>
                  </div>

                  {/* Contact */}
                  <div>
                    <h2 className="text-lg font-semibold text-[hsl(var(--foreground))] mb-4">Contact & Location</h2>
                    <Card padding="md" className="space-y-3">
                      <div className="flex items-center gap-3 text-sm">
                        <MapPin size={16} className="text-[hsl(var(--primary))] shrink-0" />
                        <span className="text-[hsl(var(--foreground))]">{restaurant.address}</span>
                      </div>
                      <div className="flex items-center gap-3 text-sm">
                        <Phone size={16} className="text-[hsl(var(--primary))] shrink-0" />
                        <a href={`tel:${restaurant.phone}`} className="text-[hsl(var(--foreground))] hover:text-[hsl(var(--primary))] transition-colors">
                          {restaurant.phone}
                        </a>
                      </div>
                      <div className="flex items-center gap-3 text-sm">
                        <Mail size={16} className="text-[hsl(var(--primary))] shrink-0" />
                        <a href={`mailto:${restaurant.email}`} className="text-[hsl(var(--foreground))] hover:text-[hsl(var(--primary))] transition-colors">
                          {restaurant.email}
                        </a>
                      </div>
                      {restaurant.website && (
                        <div className="flex items-center gap-3 text-sm">
                          <Globe size={16} className="text-[hsl(var(--primary))] shrink-0" />
                          <a href={restaurant.website} target="_blank" rel="noopener noreferrer" className="text-[hsl(var(--foreground))] hover:text-[hsl(var(--primary))] transition-colors">
                            {restaurant.website.replace("https://", "")}
                          </a>
                        </div>
                      )}
                    </Card>
                    {/* Map placeholder */}
                    <div className="mt-4 h-48 rounded-2xl overflow-hidden bg-[hsl(var(--muted))] flex items-center justify-center border border-[hsl(var(--border))]">
                      <div className="text-center text-[hsl(var(--muted-foreground))]">
                        <MapPin size={32} className="mx-auto mb-2 opacity-30" />
                        <p className="text-sm">Interactive map will load here</p>
                        <p className="text-xs mt-1 opacity-60">(Google Maps / Mapbox integration)</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === "reviews" && (
                <motion.div
                  key="reviews"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-5"
                >
                  {/* Rating summary */}
                  <Card padding="md" className="flex items-center gap-6">
                    <div className="text-center">
                      <div className="text-5xl font-bold gradient-gold">{restaurant.rating}</div>
                      <StarRating rating={restaurant.rating} size="sm" className="justify-center mt-1" />
                      <div className="text-xs text-[hsl(var(--muted-foreground))] mt-1">{restaurant.reviewCount} reviews</div>
                    </div>
                    <div className="flex-1 space-y-2">
                      {[5, 4, 3, 2, 1].map((star) => (
                        <div key={star} className="flex items-center gap-2">
                          <span className="text-xs w-3 text-[hsl(var(--muted-foreground))]">{star}</span>
                          <Star size={11} className="text-amber-400" fill="currentColor" />
                          <div className="flex-1 h-1.5 rounded-full bg-[hsl(var(--muted))] overflow-hidden">
                            <div
                              className="h-full bg-amber-400 rounded-full"
                              style={{ width: star === 5 ? "72%" : star === 4 ? "18%" : star === 3 ? "6%" : "4%" }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </Card>

                  {reviews.length > 0 ? reviews.map((review) => (
                    <Card key={review.id} padding="md">
                      <div className="flex items-start gap-3 mb-3">
                        <div className="h-10 w-10 rounded-full bg-gradient-to-br from-[#d4a853] to-[#b8891f] flex items-center justify-center text-white text-sm font-bold shrink-0">
                          {review.user?.name?.charAt(0) || "U"}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <p className="font-semibold text-sm text-[hsl(var(--foreground))]">{review.user?.name}</p>
                            <span className="text-xs text-[hsl(var(--muted-foreground))]">{formatDate(review.createdAt)}</span>
                          </div>
                          <StarRating rating={review.rating} size="sm" className="mt-0.5" />
                        </div>
                      </div>
                      <h4 className="font-semibold text-sm text-[hsl(var(--foreground))] mb-2">{review.title}</h4>
                      <p className="text-sm text-[hsl(var(--muted-foreground))] leading-relaxed mb-3">{review.content}</p>
                      {review.ownerReply && (
                        <div className="mt-3 pl-4 border-l-2 border-[hsl(var(--primary)/0.3)] bg-[hsl(var(--accent)/0.5)] rounded-r-lg p-3">
                          <p className="text-xs font-semibold text-[hsl(var(--primary))] mb-1">Owner Response</p>
                          <p className="text-xs text-[hsl(var(--muted-foreground))]">{review.ownerReply}</p>
                        </div>
                      )}
                    </Card>
                  )) : (
                    <div className="text-center py-12 text-[hsl(var(--muted-foreground))]">
                      <Star size={40} className="mx-auto mb-3 opacity-20" />
                      <p>No reviews yet. Be the first to review!</p>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* ─── Booking Sidebar ──────────────────────────────────────── */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <Card padding="md" className="shadow-lg">
                <h3 className="text-lg font-bold text-[hsl(var(--foreground))] mb-1">Reserve a Table</h3>
                <div className="flex items-center gap-2 text-sm text-[hsl(var(--muted-foreground))] mb-5">
                  <Clock size={14} className="text-[hsl(var(--primary))]" />
                  {todayHours.open
                    ? `Open today: ${formatTime(todayHours.start)} – ${formatTime(todayHours.end)}`
                    : "Closed today"}
                </div>

                <div className="space-y-4">
                  {/* Date */}
                  <div>
                    <label className="text-xs font-semibold uppercase tracking-wider text-[hsl(var(--muted-foreground))] mb-1.5 block">Date</label>
                    <div className="relative">
                      <Calendar size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[hsl(var(--primary))]" />
                      <input
                        type="date"
                        value={selectedDate}
                        min={new Date().toISOString().split("T")[0]}
                        onChange={(e) => setSelectedDate(e.target.value)}
                        className="input-base pl-9"
                      />
                    </div>
                  </div>

                  {/* Guests */}
                  <div>
                    <label className="text-xs font-semibold uppercase tracking-wider text-[hsl(var(--muted-foreground))] mb-1.5 block">Guests</label>
                    <div className="relative">
                      <Users size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[hsl(var(--primary))]" />
                      <select
                        value={selectedGuests}
                        onChange={(e) => setSelectedGuests(Number(e.target.value))}
                        className="input-base pl-9 appearance-none cursor-pointer"
                      >
                        {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                          <option key={n} value={n}>{n} {n === 1 ? "guest" : "guests"}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Time Slots */}
                  <div>
                    <label className="text-xs font-semibold uppercase tracking-wider text-[hsl(var(--muted-foreground))] mb-2 block">Available Times</label>
                    <div className="grid grid-cols-3 gap-2">
                      {timeSlots.map((slot) => {
                        const isAvailable = Math.random() > 0.3;
                        return (
                          <Link
                            key={slot}
                            href={isAvailable ? `/book/${restaurant.slug}?date=${selectedDate}&time=${slot}&guests=${selectedGuests}` : "#"}
                          >
                            <button
                              disabled={!isAvailable}
                              className={cn(
                                "w-full py-2 rounded-xl text-xs font-medium transition-all border",
                                isAvailable
                                  ? "border-[hsl(var(--primary)/0.4)] text-[hsl(var(--primary))] hover:bg-[hsl(var(--primary))] hover:text-white hover:border-transparent"
                                  : "border-[hsl(var(--border))] text-[hsl(var(--muted-foreground))] opacity-40 cursor-not-allowed line-through"
                              )}
                            >
                              {new Date(`2000-01-01T${slot}`).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })}
                            </button>
                          </Link>
                        );
                      })}
                    </div>
                  </div>

                  <Link href={`/book/${restaurant.slug}?date=${selectedDate}&guests=${selectedGuests}`}>
                    <Button variant="gold" className="w-full gap-2 mt-2">
                      Reserve Now <ArrowRight size={16} />
                    </Button>
                  </Link>

                  <p className="text-xs text-center text-[hsl(var(--muted-foreground))]">
                    Free cancellation up to 24 hours before your reservation.
                  </p>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
