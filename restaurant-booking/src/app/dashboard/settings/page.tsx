"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Save, Clock, Camera, AlertCircle, Globe, Phone, Mail } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { toast } from "@/components/ui/Toaster";
import { mockRestaurants } from "@/data/restaurants";
import { formatTime } from "@/lib/utils";
import { cn } from "@/lib/utils";

const restaurant = mockRestaurants[0]; // The Golden Fork

const DAYS = ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"] as const;
type Day = typeof DAYS[number];

export default function DashboardSettingsPage() {
  const [hours, setHours] = useState(restaurant.openingHours);
  const [info, setInfo] = useState({
    name: restaurant.name,
    description: restaurant.description,
    phone: restaurant.phone,
    email: restaurant.email,
    website: restaurant.website || "",
    address: restaurant.address,
  });
  const [policies, setPolicies] = useState({
    cancellationHours: 24,
    depositRequired: false,
    depositAmount: 0,
    dressCode: "Smart Casual",
    maxPartySize: 12,
    minAdvanceBooking: 2,
  });
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    await new Promise((r) => setTimeout(r, 1000));
    setSaving(false);
    toast({ title: "Settings saved!", description: "Your restaurant settings have been updated.", variant: "success" });
  };

  const updateDay = (day: Day, field: "open" | "start" | "end", value: string | boolean) => {
    setHours((prev) => ({
      ...prev,
      [day]: { ...prev[day], [field]: value },
    }));
  };

  return (
    <div className="space-y-6 max-w-3xl">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-[hsl(var(--foreground))]">Restaurant Settings</h2>
          <p className="text-sm text-[hsl(var(--muted-foreground))]">Manage your restaurant profile and policies</p>
        </div>
        <Button variant="gold" size="sm" onClick={handleSave} loading={saving} className="gap-2">
          <Save size={15} /> Save Changes
        </Button>
      </div>

      {/* Basic Info */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}>
        <Card padding="lg">
          <CardHeader><CardTitle>Business Information</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-xs font-semibold uppercase tracking-wider text-[hsl(var(--muted-foreground))] mb-1.5 block">Restaurant Name</label>
              <input
                value={info.name}
                onChange={(e) => setInfo((i) => ({ ...i, name: e.target.value }))}
                className="input-base"
              />
            </div>
            <div>
              <label className="text-xs font-semibold uppercase tracking-wider text-[hsl(var(--muted-foreground))] mb-1.5 block">Description</label>
              <textarea
                value={info.description}
                onChange={(e) => setInfo((i) => ({ ...i, description: e.target.value }))}
                rows={4}
                className="input-base resize-none"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-[hsl(var(--muted-foreground))] mb-1.5 block">Phone</label>
                <div className="relative">
                  <Phone size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[hsl(var(--muted-foreground))]" />
                  <input value={info.phone} onChange={(e) => setInfo((i) => ({ ...i, phone: e.target.value }))} className="input-base pl-8" />
                </div>
              </div>
              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-[hsl(var(--muted-foreground))] mb-1.5 block">Email</label>
                <div className="relative">
                  <Mail size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[hsl(var(--muted-foreground))]" />
                  <input value={info.email} onChange={(e) => setInfo((i) => ({ ...i, email: e.target.value }))} className="input-base pl-8" />
                </div>
              </div>
              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-[hsl(var(--muted-foreground))] mb-1.5 block">Website</label>
                <div className="relative">
                  <Globe size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[hsl(var(--muted-foreground))]" />
                  <input value={info.website} onChange={(e) => setInfo((i) => ({ ...i, website: e.target.value }))} className="input-base pl-8" placeholder="https://" />
                </div>
              </div>
              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-[hsl(var(--muted-foreground))] mb-1.5 block">Address</label>
                <input value={info.address} onChange={(e) => setInfo((i) => ({ ...i, address: e.target.value }))} className="input-base" />
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Opening Hours */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
        <Card padding="lg">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Clock size={18} className="text-[hsl(var(--primary))]" />
              <CardTitle>Opening Hours</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            {DAYS.map((day) => {
              const dayHours = hours[day];
              return (
                <div key={day} className={cn(
                  "flex items-center gap-4 p-3 rounded-xl transition-colors",
                  dayHours.open ? "bg-[hsl(var(--muted)/0.5)]" : "bg-transparent opacity-60"
                )}>
                  <label className="flex items-center gap-2.5 cursor-pointer w-28 shrink-0">
                    <input
                      type="checkbox"
                      checked={dayHours.open}
                      onChange={(e) => updateDay(day, "open", e.target.checked)}
                      className="rounded accent-[hsl(var(--primary))]"
                    />
                    <span className="text-sm font-medium text-[hsl(var(--foreground))] capitalize">{day.slice(0, 3)}</span>
                  </label>
                  {dayHours.open ? (
                    <div className="flex items-center gap-2 flex-1">
                      <input
                        type="time"
                        value={dayHours.start}
                        onChange={(e) => updateDay(day, "start", e.target.value)}
                        className="input-base text-sm w-32"
                      />
                      <span className="text-[hsl(var(--muted-foreground))] text-sm">to</span>
                      <input
                        type="time"
                        value={dayHours.end}
                        onChange={(e) => updateDay(day, "end", e.target.value)}
                        className="input-base text-sm w-32"
                      />
                      <span className="text-xs text-[hsl(var(--muted-foreground))] hidden sm:block">
                        {formatTime(dayHours.start)} – {formatTime(dayHours.end)}
                      </span>
                    </div>
                  ) : (
                    <span className="text-sm text-[hsl(var(--muted-foreground))] italic">Closed</span>
                  )}
                </div>
              );
            })}
          </CardContent>
        </Card>
      </motion.div>

      {/* Policies */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
        <Card padding="lg">
          <CardHeader>
            <div className="flex items-center gap-2">
              <AlertCircle size={18} className="text-[hsl(var(--primary))]" />
              <CardTitle>Booking Policies</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-[hsl(var(--muted-foreground))] mb-1.5 block">
                  Free Cancellation (hours before)
                </label>
                <input
                  type="number"
                  min={0}
                  max={72}
                  value={policies.cancellationHours}
                  onChange={(e) => setPolicies((p) => ({ ...p, cancellationHours: Number(e.target.value) }))}
                  className="input-base"
                />
              </div>
              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-[hsl(var(--muted-foreground))] mb-1.5 block">Dress Code</label>
                <select
                  value={policies.dressCode}
                  onChange={(e) => setPolicies((p) => ({ ...p, dressCode: e.target.value }))}
                  className="input-base appearance-none cursor-pointer"
                >
                  {["Casual", "Smart Casual", "Business Casual", "Formal", "Black Tie"].map((d) => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-[hsl(var(--muted-foreground))] mb-1.5 block">Max Party Size</label>
                <input
                  type="number"
                  min={1}
                  max={50}
                  value={policies.maxPartySize}
                  onChange={(e) => setPolicies((p) => ({ ...p, maxPartySize: Number(e.target.value) }))}
                  className="input-base"
                />
              </div>
              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-[hsl(var(--muted-foreground))] mb-1.5 block">
                  Min Advance Booking (hours)
                </label>
                <input
                  type="number"
                  min={0}
                  max={24}
                  value={policies.minAdvanceBooking}
                  onChange={(e) => setPolicies((p) => ({ ...p, minAdvanceBooking: Number(e.target.value) }))}
                  className="input-base"
                />
              </div>
            </div>

            <div className="flex items-center justify-between p-4 rounded-xl border border-[hsl(var(--border))]">
              <div>
                <p className="text-sm font-medium text-[hsl(var(--foreground))]">Require Deposit</p>
                <p className="text-xs text-[hsl(var(--muted-foreground))] mt-0.5">Charge a deposit for large party bookings</p>
              </div>
              <label className="relative inline-flex cursor-pointer">
                <input
                  type="checkbox"
                  checked={policies.depositRequired}
                  onChange={(e) => setPolicies((p) => ({ ...p, depositRequired: e.target.checked }))}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:bg-[hsl(var(--primary))] transition-colors after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-5 dark:bg-gray-700" />
              </label>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Photos */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
        <Card padding="lg">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Camera size={18} className="text-[hsl(var(--primary))]" />
              <CardTitle>Restaurant Photos</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {restaurant.images.map((img, i) => (
                <div key={i} className="relative rounded-xl overflow-hidden aspect-video group">
                  <img src={img} alt={`Photo ${i + 1}`} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <Button size="sm" variant="secondary" className="text-xs">Replace</Button>
                  </div>
                  {i === 0 && (
                    <div className="absolute top-2 left-2 bg-[hsl(var(--primary))] text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                      Cover
                    </div>
                  )}
                </div>
              ))}
              <button className="rounded-xl border-2 border-dashed border-[hsl(var(--border))] aspect-video flex flex-col items-center justify-center gap-2 text-[hsl(var(--muted-foreground))] hover:border-[hsl(var(--primary)/0.5)] hover:text-[hsl(var(--primary))] transition-all">
                <Camera size={20} />
                <span className="text-xs font-medium">Add Photo</span>
              </button>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Save button at bottom */}
      <div className="flex justify-end">
        <Button variant="gold" size="lg" onClick={handleSave} loading={saving} className="gap-2">
          <Save size={16} /> Save All Settings
        </Button>
      </div>
    </div>
  );
}
