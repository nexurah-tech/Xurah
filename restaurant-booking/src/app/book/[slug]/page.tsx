"use client";

import { use, Suspense } from "react";
import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Calendar, Users, Clock, User, Mail, Phone, MessageSquare,
  CheckCircle, ChevronRight, ChevronLeft, ArrowLeft,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { useAppStore } from "@/store/useAppStore";
import { getRestaurantBySlug } from "@/data/restaurants";
import { generateTimeSlots, formatTime, formatDate } from "@/lib/utils";
import { toast } from "@/components/ui/Toaster";
import { Booking } from "@/types";
import Link from "next/link";

const guestDetailsSchema = z.object({
  firstName: z.string().min(2, "First name is required"),
  lastName: z.string().min(2, "Last name is required"),
  email: z.string().email("Invalid email"),
  phone: z.string().min(8, "Valid phone number required"),
  specialRequests: z.string().optional(),
});
type GuestDetails = z.infer<typeof guestDetailsSchema>;

const STEPS = ["Overview", "Guests", "Date & Time", "Your Details", "Done"];

function BookingContent({ slug }: { slug: string }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { addBooking } = useAppStore();
  const restaurant = getRestaurantBySlug(slug);

  const [step, setStep] = useState(0);
  const [selectedDate, setSelectedDate] = useState(searchParams.get("date") || "");
  const [selectedTime, setSelectedTime] = useState(searchParams.get("time") || "");
  const [guests, setGuests] = useState(Number(searchParams.get("guests")) || 2);
  const [completedBooking, setCompletedBooking] = useState<Booking | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<GuestDetails>({
    resolver: zodResolver(guestDetailsSchema),
    defaultValues: { firstName: "Alex", lastName: "Johnson", email: "alex@example.com", phone: "+1 555 100 0001" },
  });

  const timeSlots = generateTimeSlots("12:00", "22:00", 30);

  if (!restaurant) {
    return (
      <div className="container py-20 text-center">
        <p className="text-[hsl(var(--muted-foreground))]">Restaurant not found.</p>
        <Link href="/restaurants"><Button className="mt-4">Browse Restaurants</Button></Link>
      </div>
    );
  }

  const handleSubmit = async (data: GuestDetails) => {
    setIsSubmitting(true);
    await new Promise((r) => setTimeout(r, 1500));

    const booking: Booking = {
      id: `book-${Date.now()}`,
      restaurantId: restaurant.id,
      restaurant,
      userId: "user-001",
      date: selectedDate,
      time: selectedTime,
      guests,
      status: "confirmed",
      specialRequests: data.specialRequests,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      confirmationCode: `TF-${Math.random().toString(36).slice(2, 8).toUpperCase()}`,
    };

    addBooking(booking);
    setCompletedBooking(booking);
    setStep(4);
    setIsSubmitting(false);
    toast({ title: "Booking Confirmed! 🎉", description: `Your table at ${restaurant.name} is reserved.`, variant: "success" });
  };

  const canProceed = () => {
    if (step === 0) return true;
    if (step === 1) return guests > 0;
    if (step === 2) return !!selectedDate && !!selectedTime;
    if (step === 3) return form.formState.isValid;
    return true;
  };

  return (
    <div className="min-h-screen py-8">
      <div className="container max-w-2xl">
        <Link href={`/restaurants/${slug}`} className="flex items-center gap-2 text-sm text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))] transition-colors mb-6">
          <ArrowLeft size={16} /> Back to {restaurant.name}
        </Link>

        {/* Progress */}
        {step < 4 && (
          <div className="mb-8">
            <div className="flex items-center justify-between mb-3">
              {STEPS.slice(0, 4).map((s, i) => (
                <div key={s} className="flex items-center">
                  <div className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold transition-all ${
                    i < step ? "bg-[hsl(var(--primary))] text-white" :
                    i === step ? "bg-[hsl(var(--primary))] text-white ring-4 ring-[hsl(var(--primary)/0.2)]" :
                    "bg-[hsl(var(--muted))] text-[hsl(var(--muted-foreground))]"
                  }`}>
                    {i < step ? "✓" : i + 1}
                  </div>
                  <span className={`ml-2 text-xs font-medium hidden sm:block ${i === step ? "text-[hsl(var(--foreground))]" : "text-[hsl(var(--muted-foreground))]"}`}>{s}</span>
                  {i < 3 && <ChevronRight size={14} className="ml-2 text-[hsl(var(--muted-foreground))]" />}
                </div>
              ))}
            </div>
            <div className="h-1.5 bg-[hsl(var(--muted))] rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-[#d4a853] to-[#f0c878] rounded-full"
                animate={{ width: `${(step / 3) * 100}%` }}
                transition={{ duration: 0.4 }}
              />
            </div>
          </div>
        )}

        {/* Restaurant info card */}
        {step < 4 && (
          <Card padding="md" className="mb-6 flex items-center gap-4">
            <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-[#d4a853] to-[#b8891f] flex items-center justify-center shrink-0">
              <span className="text-white font-bold text-lg">{restaurant.name.charAt(0)}</span>
            </div>
            <div className="flex-1 min-w-0">
              <h2 className="font-semibold text-[hsl(var(--foreground))] truncate">{restaurant.name}</h2>
              <p className="text-xs text-[hsl(var(--muted-foreground))]">{restaurant.city} · {restaurant.cuisine[0]}</p>
            </div>
            {selectedDate && (
              <div className="text-right shrink-0">
                <p className="text-sm font-semibold text-[hsl(var(--foreground))]">{formatDate(selectedDate)}</p>
                {selectedTime && <p className="text-xs text-[hsl(var(--primary))]">{formatTime(selectedTime)} · {guests} guests</p>}
              </div>
            )}
          </Card>
        )}

        <AnimatePresence mode="wait">
          {/* Step 0: Overview */}
          {step === 0 && (
            <motion.div key="step0" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
              <Card padding="lg">
                <h2 className="text-2xl font-bold text-[hsl(var(--foreground))] mb-2">Book Your Table</h2>
                <p className="text-[hsl(var(--muted-foreground))] mb-6">Complete your reservation in just a few steps.</p>
                <div className="space-y-3">
                  {[
                    { icon: Users, title: "Choose Party Size", desc: "Select how many guests" },
                    { icon: Calendar, title: "Pick Date & Time", desc: "See real-time availability" },
                    { icon: User, title: "Your Details", desc: "Contact information" },
                    { icon: CheckCircle, title: "Confirm Booking", desc: "Instant confirmation" },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-4 p-4 rounded-xl bg-[hsl(var(--muted)/0.5)] border border-[hsl(var(--border))]">
                      <div className="h-10 w-10 rounded-xl bg-[hsl(var(--accent))] flex items-center justify-center shrink-0">
                        <item.icon size={18} className="text-[hsl(var(--primary))]" />
                      </div>
                      <div>
                        <p className="font-medium text-sm text-[hsl(var(--foreground))]">{item.title}</p>
                        <p className="text-xs text-[hsl(var(--muted-foreground))]">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </motion.div>
          )}

          {/* Step 1: Guests */}
          {step === 1 && (
            <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
              <Card padding="lg">
                <h2 className="text-xl font-bold text-[hsl(var(--foreground))] mb-6">How many guests?</h2>
                <div className="flex items-center justify-center gap-6 mb-8">
                  <button
                    onClick={() => setGuests((g) => Math.max(1, g - 1))}
                    className="h-12 w-12 rounded-full border-2 border-[hsl(var(--border))] flex items-center justify-center text-2xl font-bold hover:border-[hsl(var(--primary))] hover:text-[hsl(var(--primary))] transition-all"
                  >−</button>
                  <div className="text-center">
                    <div className="text-6xl font-bold gradient-gold">{guests}</div>
                    <div className="text-[hsl(var(--muted-foreground))] mt-1 text-sm">{guests === 1 ? "guest" : "guests"}</div>
                  </div>
                  <button
                    onClick={() => setGuests((g) => Math.min(20, g + 1))}
                    className="h-12 w-12 rounded-full border-2 border-[hsl(var(--border))] flex items-center justify-center text-2xl font-bold hover:border-[hsl(var(--primary))] hover:text-[hsl(var(--primary))] transition-all"
                  >+</button>
                </div>
                <div className="grid grid-cols-4 gap-2">
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                    <button
                      key={n}
                      onClick={() => setGuests(n)}
                      className={`py-3 rounded-xl border text-sm font-medium transition-all ${guests === n ? "bg-[hsl(var(--primary))] text-white border-transparent" : "border-[hsl(var(--border))] hover:border-[hsl(var(--primary))] text-[hsl(var(--foreground))]"}`}
                    >{n}</button>
                  ))}
                </div>
              </Card>
            </motion.div>
          )}

          {/* Step 2: Date & Time */}
          {step === 2 && (
            <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-4">
              <Card padding="lg">
                <h2 className="text-xl font-bold text-[hsl(var(--foreground))] mb-4">Select Date</h2>
                <input
                  type="date"
                  value={selectedDate}
                  min={new Date().toISOString().split("T")[0]}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="input-base text-base"
                />
              </Card>
              {selectedDate && (
                <Card padding="lg">
                  <h2 className="text-xl font-bold text-[hsl(var(--foreground))] mb-4">Select Time</h2>
                  <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                    {timeSlots.map((slot) => {
                      // Deterministic availability based on slot
                      const available = slot.slice(-2) === "00" || slot.slice(-2) === "30" ? Math.sin(parseInt(slot)) > -0.5 : true;
                      const formatted = new Date(`2000-01-01T${slot}`).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
                      return (
                        <button
                          key={slot}
                          disabled={!available}
                          onClick={() => setSelectedTime(slot)}
                          className={`py-2.5 rounded-xl border text-sm font-medium transition-all ${
                            selectedTime === slot ? "bg-[hsl(var(--primary))] text-white border-transparent" :
                            available ? "border-[hsl(var(--border))] hover:border-[hsl(var(--primary))] text-[hsl(var(--foreground))]" :
                            "border-[hsl(var(--border))] text-[hsl(var(--muted-foreground))] opacity-40 cursor-not-allowed line-through"
                          }`}
                        >{formatted}</button>
                      );
                    })}
                  </div>
                </Card>
              )}
            </motion.div>
          )}

          {/* Step 3: Guest Details */}
          {step === 3 && (
            <motion.div key="step3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
              <Card padding="lg">
                <h2 className="text-xl font-bold text-[hsl(var(--foreground))] mb-6">Your Details</h2>
                <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-semibold uppercase tracking-wider text-[hsl(var(--muted-foreground))] mb-1.5 block">First Name</label>
                      <div className="relative">
                        <User size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[hsl(var(--muted-foreground))]" />
                        <input {...form.register("firstName")} className="input-base pl-8" />
                      </div>
                      {form.formState.errors.firstName && <p className="text-xs text-red-500 mt-1">{form.formState.errors.firstName.message}</p>}
                    </div>
                    <div>
                      <label className="text-xs font-semibold uppercase tracking-wider text-[hsl(var(--muted-foreground))] mb-1.5 block">Last Name</label>
                      <input {...form.register("lastName")} className="input-base" />
                      {form.formState.errors.lastName && <p className="text-xs text-red-500 mt-1">{form.formState.errors.lastName.message}</p>}
                    </div>
                  </div>
                  <div>
                    <label className="text-xs font-semibold uppercase tracking-wider text-[hsl(var(--muted-foreground))] mb-1.5 block">Email</label>
                    <div className="relative">
                      <Mail size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[hsl(var(--muted-foreground))]" />
                      <input {...form.register("email")} type="email" className="input-base pl-8" />
                    </div>
                    {form.formState.errors.email && <p className="text-xs text-red-500 mt-1">{form.formState.errors.email.message}</p>}
                  </div>
                  <div>
                    <label className="text-xs font-semibold uppercase tracking-wider text-[hsl(var(--muted-foreground))] mb-1.5 block">Phone</label>
                    <div className="relative">
                      <Phone size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[hsl(var(--muted-foreground))]" />
                      <input {...form.register("phone")} type="tel" className="input-base pl-8" />
                    </div>
                    {form.formState.errors.phone && <p className="text-xs text-red-500 mt-1">{form.formState.errors.phone.message}</p>}
                  </div>
                  <div>
                    <label className="text-xs font-semibold uppercase tracking-wider text-[hsl(var(--muted-foreground))] mb-1.5 block">
                      Special Requests <span className="normal-case font-normal text-[hsl(var(--muted-foreground))]">(optional)</span>
                    </label>
                    <div className="relative">
                      <MessageSquare size={14} className="absolute left-3 top-3 text-[hsl(var(--muted-foreground))]" />
                      <textarea {...form.register("specialRequests")} rows={3} placeholder="Allergies, dietary requirements, occasion..." className="input-base pl-8 resize-none" />
                    </div>
                  </div>

                  {/* Summary */}
                  <div className="bg-[hsl(var(--accent)/0.5)] rounded-xl p-4 space-y-2 text-sm">
                    {[
                      { label: "Restaurant", value: restaurant.name },
                      { label: "Date", value: formatDate(selectedDate) },
                      { label: "Time", value: formatTime(selectedTime) },
                      { label: "Guests", value: `${guests} ${guests === 1 ? "guest" : "guests"}` },
                    ].map((row) => (
                      <div key={row.label} className="flex justify-between">
                        <span className="text-[hsl(var(--muted-foreground))]">{row.label}</span>
                        <span className="font-semibold">{row.value}</span>
                      </div>
                    ))}
                  </div>

                  <Button type="submit" variant="gold" className="w-full" size="lg" loading={isSubmitting}>
                    {isSubmitting ? "Confirming Reservation..." : "Confirm Reservation"}
                  </Button>
                </form>
              </Card>
            </motion.div>
          )}

          {/* Step 4: Confirmation */}
          {step === 4 && completedBooking && (
            <motion.div key="step4" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ type: "spring", duration: 0.6 }}>
              <Card padding="lg" className="text-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", delay: 0.2 }}
                  className="mx-auto mb-6 h-20 w-20 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center"
                >
                  <CheckCircle size={40} className="text-emerald-500" />
                </motion.div>
                <h2 className="text-2xl font-bold text-[hsl(var(--foreground))] mb-2">Booking Confirmed!</h2>
                <p className="text-[hsl(var(--muted-foreground))] mb-6">
                  Your table at <strong>{restaurant.name}</strong> is reserved. A confirmation has been sent.
                </p>
                <div className="bg-[hsl(var(--muted)/0.5)] rounded-2xl p-5 mb-6 text-left space-y-3">
                  {[
                    { label: "Confirmation Code", value: completedBooking.confirmationCode, mono: true },
                    { label: "Restaurant", value: restaurant.name },
                    { label: "Date & Time", value: `${formatDate(completedBooking.date)} · ${formatTime(completedBooking.time)}` },
                    { label: "Guests", value: String(completedBooking.guests) },
                  ].map((row) => (
                    <div key={row.label} className="flex justify-between text-sm">
                      <span className="text-[hsl(var(--muted-foreground))]">{row.label}</span>
                      <span className={row.mono ? "font-mono font-bold text-[hsl(var(--primary))]" : "font-semibold"}>{row.value}</span>
                    </div>
                  ))}
                  <div className="flex justify-between text-sm">
                    <span className="text-[hsl(var(--muted-foreground))]">Status</span>
                    <Badge variant="success">Confirmed</Badge>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Link href="/bookings" className="flex-1">
                    <Button variant="outline" className="w-full">View My Bookings</Button>
                  </Link>
                  <Link href="/restaurants" className="flex-1">
                    <Button variant="gold" className="w-full">Explore More</Button>
                  </Link>
                </div>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Navigation */}
        {step < 4 && (
          <div className="flex justify-between mt-6">
            <Button
              variant="outline"
              onClick={() => step === 0 ? router.push(`/restaurants/${slug}`) : setStep((s) => s - 1)}
              className="gap-2"
            >
              <ChevronLeft size={16} />
              {step === 0 ? "Cancel" : "Back"}
            </Button>
            <Button
              variant="gold"
              onClick={() => step < 3 ? setStep((s) => s + 1) : form.handleSubmit(handleSubmit)()}
              disabled={!canProceed()}
              loading={isSubmitting}
              className="gap-2"
            >
              {step === 3 ? "Confirm" : "Continue"}
              <ChevronRight size={16} />
            </Button>
          </div>
        )}
      </div>
      <div className="h-20 md:h-0" />
    </div>
  );
}

export default function BookingPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  return (
    <Suspense fallback={<div className="container py-20 text-center text-[hsl(var(--muted-foreground))]">Loading...</div>}>
      <BookingContent slug={slug} />
    </Suspense>
  );
}
