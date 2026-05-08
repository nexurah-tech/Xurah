"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import {
  Utensils,
  Moon,
  Sun,
  Menu,
  X,
  User,
  Heart,
  Calendar,
  LayoutDashboard,
  ChevronDown,
  Bell,
} from "lucide-react";
import { useAppStore } from "@/store/useAppStore";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const publicNav = [
  { label: "Restaurants", href: "/restaurants" },
  { label: "How It Works", href: "/#how-it-works" },
  { label: "About", href: "/#about" },
];

const userMenuItems = [
  { label: "My Bookings", href: "/bookings", icon: Calendar },
  { label: "Saved Places", href: "/profile#saved", icon: Heart },
  { label: "My Profile", href: "/profile", icon: User },
  { label: "Owner Dashboard", href: "/dashboard", icon: LayoutDashboard },
];

export default function Navbar() {
  const pathname = usePathname();
  const { theme, toggleTheme, mobileMenuOpen, setMobileMenuOpen } = useAppStore();
  const [scrolled, setScrolled] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname, setMobileMenuOpen]);

  const isActive = (href: string) => pathname === href;
  const isDashboard = pathname.startsWith("/dashboard") || pathname.startsWith("/admin");

  if (isDashboard) return null;

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          scrolled
            ? "bg-[hsl(var(--card))] border-b border-[hsl(var(--border))] shadow-md"
            : "bg-transparent"
        )}
      >
        <nav className="container flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5 group cursor-pointer">
            <div className="relative h-9 w-9 transition-all group-hover:scale-110">
              <img 
                src="/logo.png?v=2" 
                alt="Xurah Logo" 
                className="w-full h-full object-contain"
              />
            </div>
            <span className="text-xl font-bold tracking-tight text-[hsl(var(--foreground))]">
              Xu<span className="text-[hsl(var(--primary))]">rah</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {publicNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "px-4 py-2 rounded-xl text-sm font-semibold transition-all cursor-pointer",
                  isActive(item.href)
                    ? "text-[hsl(var(--primary))] bg-[hsl(var(--accent))]"
                    : "text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--primary))] hover:bg-[hsl(var(--accent))/50]"
                )}
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="h-10 w-10 flex items-center justify-center rounded-xl hover:bg-[hsl(var(--accent))] transition-all text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--primary))] cursor-pointer"
              aria-label="Toggle theme"
            >
              {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            {/* Notifications */}
            <button className="hidden md:flex h-10 w-10 items-center justify-center rounded-xl hover:bg-[hsl(var(--accent))] transition-all text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--primary))] relative cursor-pointer">
              <Bell size={18} />
              <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-red-500 border-2 border-[hsl(var(--card))]" />
            </button>

            {/* User Menu */}
            <div className="relative hidden md:block">
              <button
                onClick={() => setUserMenuOpen(!userMenuOpen)}
                className="flex items-center gap-2 px-3 py-1.5 rounded-xl hover:bg-[hsl(var(--accent))] transition-all cursor-pointer"
              >
                <div className="h-8 w-8 rounded-full bg-gradient-to-br from-[#00594E] to-[#003d35] flex items-center justify-center border-2 border-[#FFF6E4]/20">
                  <span className="text-xs font-bold text-[#FFF6E4]">A</span>
                </div>
                <span className="text-sm font-bold text-[hsl(var(--foreground))]">Alex</span>
                <ChevronDown
                  size={14}
                  className={cn(
                    "text-[hsl(var(--muted-foreground))] transition-transform",
                    userMenuOpen && "rotate-180"
                  )}
                />
              </button>

              <AnimatePresence>
                {userMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.95 }}
                    transition={{ duration: 0.15 }}
                    className="absolute right-0 top-full mt-2 w-56 bg-[hsl(var(--card))] border border-[hsl(var(--border))] rounded-2xl shadow-2xl overflow-hidden z-50 p-1.5"
                    onMouseLeave={() => setUserMenuOpen(false)}
                  >
                    {userMenuItems.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="flex items-center gap-3 px-4 py-2.5 text-sm font-medium text-[hsl(var(--foreground))] hover:bg-[hsl(var(--accent))] rounded-xl transition-all cursor-pointer"
                        onClick={() => setUserMenuOpen(false)}
                      >
                        <item.icon size={16} className="text-[hsl(var(--primary))]" />
                        {item.label}
                      </Link>
                    ))}
                    <div className="border-t border-[hsl(var(--border))] mt-1.5 pt-1.5">
                      <Link href="/admin">
                        <Button variant="outline" size="sm" className="w-full text-xs cursor-pointer">
                          Admin Panel
                        </Button>
                      </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link href="/restaurants" className="hidden md:block">
              <Button size="sm" variant="brand" className="cursor-pointer">
                Reserve a Table
              </Button>
            </Link>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden h-10 w-10 flex items-center justify-center rounded-xl hover:bg-[hsl(var(--accent))] transition-all cursor-pointer"
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-16 z-30 bg-[hsl(var(--card))] border-b border-[hsl(var(--border))] shadow-2xl md:hidden overflow-hidden"
          >
            <div className="container py-6 space-y-2">
              {publicNav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex items-center px-4 py-3.5 rounded-2xl text-base font-bold text-[hsl(var(--foreground))] hover:bg-[hsl(var(--accent))] hover:text-[hsl(var(--primary))] transition-all cursor-pointer"
                >
                  {item.label}
                </Link>
              ))}
              <div className="border-t border-[hsl(var(--border))] pt-4 mt-4 space-y-2">
                {userMenuItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="flex items-center gap-3 px-4 py-3.5 rounded-2xl text-base font-medium text-[hsl(var(--foreground))] hover:bg-[hsl(var(--accent))] transition-all cursor-pointer"
                  >
                    <item.icon size={18} className="text-[hsl(var(--primary))]" />
                    {item.label}
                  </Link>
                ))}
              </div>
              <div className="pt-4">
                <Link href="/restaurants">
                  <Button variant="brand" className="w-full py-4 text-base cursor-pointer shadow-2xl shadow-[#00594E]/20">
                    Reserve a Table
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Bottom Nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-[hsl(var(--card))] border-t border-[hsl(var(--border))] safe-b shadow-[0_-4px_20px_rgba(0,0,0,0.05)]">
        <div className="grid grid-cols-4 h-16">
          {[
            { icon: Utensils, label: "Explore", href: "/restaurants" },
            { icon: Calendar, label: "Bookings", href: "/bookings" },
            { icon: Heart, label: "Saved", href: "/profile#saved" },
            { icon: User, label: "Profile", href: "/profile" },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex flex-col items-center justify-center gap-1 text-xs transition-all cursor-pointer",
                pathname === item.href
                  ? "text-[hsl(var(--primary))]"
                  : "text-[hsl(var(--muted-foreground))]"
              )}
            >
              <item.icon size={22} className={cn(pathname === item.href && "scale-110")} />
              <span className="text-[10px] font-bold">{item.label}</span>
            </Link>
          ))}
        </div>
      </nav>

      {/* Spacer for fixed navbar */}
      <div className="h-16" />

    </>
  );
}
