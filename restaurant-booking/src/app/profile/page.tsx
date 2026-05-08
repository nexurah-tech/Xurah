"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { User, Mail, Phone, Heart, Bell, Settings, ChevronRight, Edit, Save } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { useAppStore } from "@/store/useAppStore";
import { mockRestaurants } from "@/data/restaurants";
import RestaurantCard from "@/components/restaurants/RestaurantCard";
import { currentUser } from "@/data/users";
import { toast } from "@/components/ui/Toaster";

type ProfileTab = "info" | "saved" | "preferences" | "notifications";

export default function ProfilePage() {
  const { savedRestaurants } = useAppStore();
  const [activeTab, setActiveTab] = useState<ProfileTab>("info");
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: currentUser.name,
    email: currentUser.email,
    phone: currentUser.phone || "",
  });

  const savedRestaurantData = mockRestaurants.filter((r) => savedRestaurants.includes(r.id));

  const handleSave = () => {
    setEditing(false);
    toast({ title: "Profile updated!", variant: "success" });
  };

  const tabs: { id: ProfileTab; label: string; icon: React.ElementType }[] = [
    { id: "info", label: "Personal Info", icon: User },
    { id: "saved", label: "Saved Places", icon: Heart },
    { id: "preferences", label: "Preferences", icon: Settings },
    { id: "notifications", label: "Notifications", icon: Bell },
  ];

  return (
    <div className="min-h-screen py-8">
      <div className="container max-w-4xl">
        {/* Profile Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-6 mb-8"
        >
          <div className="relative">
            <div className="h-20 w-20 rounded-2xl bg-gradient-to-br from-[#d4a853] to-[#b8891f] flex items-center justify-center text-3xl font-bold text-white shadow-lg">
              {currentUser.name.charAt(0)}
            </div>
            <button className="absolute -bottom-1 -right-1 h-7 w-7 bg-[hsl(var(--card))] border border-[hsl(var(--border))] rounded-full flex items-center justify-center shadow-md hover:bg-[hsl(var(--muted))] transition-colors">
              <Edit size={12} className="text-[hsl(var(--muted-foreground))]" />
            </button>
          </div>
          <div>
            <h1 className="text-2xl font-bold text-[hsl(var(--foreground))]">{currentUser.name}</h1>
            <p className="text-[hsl(var(--muted-foreground))] text-sm">{currentUser.email}</p>
            <div className="flex items-center gap-2 mt-2">
              <Badge variant="secondary">{currentUser.role.charAt(0).toUpperCase() + currentUser.role.slice(1)}</Badge>
              <span className="text-xs text-[hsl(var(--muted-foreground))]">Member since 2023</span>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {/* Sidebar */}
          <div className="md:col-span-1">
            <Card padding="sm">
              <nav className="space-y-1">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                      activeTab === tab.id
                        ? "bg-[hsl(var(--accent))] text-[hsl(var(--primary))]"
                        : "text-[hsl(var(--muted-foreground))] hover:bg-[hsl(var(--muted))] hover:text-[hsl(var(--foreground))]"
                    }`}
                  >
                    <tab.icon size={16} />
                    {tab.label}
                    {activeTab === tab.id && <ChevronRight size={14} className="ml-auto" />}
                  </button>
                ))}
              </nav>
            </Card>
          </div>

          {/* Content */}
          <div className="md:col-span-3">
            {activeTab === "info" && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                <Card padding="lg">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle>Personal Information</CardTitle>
                      <Button
                        variant={editing ? "default" : "outline"}
                        size="sm"
                        onClick={() => editing ? handleSave() : setEditing(true)}
                        className="gap-2"
                      >
                        {editing ? <><Save size={14} /> Save</> : <><Edit size={14} /> Edit</>}
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-xs font-semibold uppercase tracking-wider text-[hsl(var(--muted-foreground))] mb-1.5 block">Full Name</label>
                        <div className="relative group">
                          <User size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[hsl(var(--muted-foreground))] transition-colors group-focus-within:text-[hsl(var(--primary))]" />
                          <input
                            value={formData.name}
                            onChange={(e) => setFormData((d) => ({ ...d, name: e.target.value }))}
                            disabled={!editing}
                            className="input-base !pl-12 disabled:opacity-60 disabled:cursor-not-allowed"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="text-xs font-semibold uppercase tracking-wider text-[hsl(var(--muted-foreground))] mb-1.5 block">Email</label>
                        <div className="relative group">
                          <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[hsl(var(--muted-foreground))] transition-colors group-focus-within:text-[hsl(var(--primary))]" />
                          <input
                            value={formData.email}
                            onChange={(e) => setFormData((d) => ({ ...d, email: e.target.value }))}
                            disabled={!editing}
                            type="email"
                            className="input-base !pl-12 disabled:opacity-60 disabled:cursor-not-allowed"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="text-xs font-semibold uppercase tracking-wider text-[hsl(var(--muted-foreground))] mb-1.5 block">Phone</label>
                        <div className="relative group">
                          <Phone size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[hsl(var(--muted-foreground))] transition-colors group-focus-within:text-[hsl(var(--primary))]" />
                          <input
                            value={formData.phone}
                            onChange={(e) => setFormData((d) => ({ ...d, phone: e.target.value }))}
                            disabled={!editing}
                            type="tel"
                            className="input-base !pl-12 disabled:opacity-60 disabled:cursor-not-allowed"
                          />
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {activeTab === "saved" && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                <h2 className="text-lg font-bold text-[hsl(var(--foreground))] mb-4">
                  Saved Restaurants ({savedRestaurantData.length})
                </h2>
                {savedRestaurantData.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {savedRestaurantData.map((r, i) => (
                      <RestaurantCard key={r.id} restaurant={r} index={i} />
                    ))}
                  </div>
                ) : (
                  <Card padding="lg" className="text-center">
                    <Heart size={40} className="mx-auto mb-3 text-[hsl(var(--muted-foreground))] opacity-30" />
                    <p className="text-[hsl(var(--muted-foreground))]">No saved restaurants yet.</p>
                  </Card>
                )}
              </motion.div>
            )}

            {activeTab === "preferences" && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                <Card padding="lg">
                  <CardHeader>
                    <CardTitle>Dining Preferences</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      <div>
                        <label className="text-sm font-medium text-[hsl(var(--foreground))] mb-3 block">Favorite Cuisines</label>
                        <div className="flex flex-wrap gap-2">
                          {["Italian", "Japanese", "French", "Indian", "Mediterranean", "American", "Thai", "Mexican"].map((c) => (
                            <button
                              key={c}
                              className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${
                                currentUser.preferences.cuisines.includes(c)
                                  ? "bg-[hsl(var(--primary))] text-white border-transparent"
                                  : "border-[hsl(var(--border))] text-[hsl(var(--foreground))] hover:border-[hsl(var(--primary))]"
                              }`}
                            >
                              {c}
                            </button>
                          ))}
                        </div>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-[hsl(var(--foreground))] mb-3 block">Dietary Restrictions</label>
                        <div className="flex flex-wrap gap-2">
                          {["Vegetarian", "Vegan", "Gluten-Free", "Halal", "Kosher", "Nut-Free", "Dairy-Free"].map((d) => (
                            <button
                              key={d}
                              className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${
                                currentUser.preferences.dietaryRestrictions.includes(d)
                                  ? "bg-[hsl(var(--primary))] text-white border-transparent"
                                  : "border-[hsl(var(--border))] text-[hsl(var(--foreground))] hover:border-[hsl(var(--primary))]"
                              }`}
                            >
                              {d}
                            </button>
                          ))}
                        </div>
                      </div>
                      <Button variant="gold" className="mt-4" onClick={() => toast({ title: "Preferences saved!", variant: "success" })}>
                        Save Preferences
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {activeTab === "notifications" && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                <Card padding="lg">
                  <CardHeader><CardTitle>Notification Settings</CardTitle></CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {[
                        { key: "email", label: "Email Notifications", desc: "Booking confirmations, reminders, and updates via email" },
                        { key: "sms", label: "SMS Notifications", desc: "Text message alerts for upcoming bookings" },
                        { key: "bookingReminders", label: "Booking Reminders", desc: "Reminders 24 hours and 1 hour before your reservation" },
                        { key: "promotions", label: "Promotions & Offers", desc: "Special deals and new restaurant announcements" },
                      ].map((item) => (
                        <div key={item.key} className="flex items-center justify-between p-4 rounded-xl border border-[hsl(var(--border))] hover:bg-[hsl(var(--muted)/0.5)] transition-colors">
                          <div>
                            <p className="font-medium text-sm text-[hsl(var(--foreground))]">{item.label}</p>
                            <p className="text-xs text-[hsl(var(--muted-foreground))] mt-0.5">{item.desc}</p>
                          </div>
                          <label className="relative inline-flex cursor-pointer">
                            <input
                              type="checkbox"
                              defaultChecked={currentUser.preferences.notifications[item.key as keyof typeof currentUser.preferences.notifications]}
                              className="sr-only peer"
                            />
                            <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:bg-[hsl(var(--primary))] transition-colors after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-5 dark:bg-gray-700" />
                          </label>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </div>
        </div>
      </div>

      <div className="h-20 md:h-0" />
    </div>
  );
}
