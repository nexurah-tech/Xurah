"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Utensils, LayoutDashboard, Store, Users, BarChart3,
  ChevronLeft, ChevronRight, Menu, Moon, Sun, Bell,
} from "lucide-react";
import { useAppStore } from "@/store/useAppStore";
import { cn } from "@/lib/utils";

const adminNav = [
  { label: "Overview", href: "/admin", icon: LayoutDashboard },
  { label: "Restaurants", href: "/admin/restaurants", icon: Store },
  { label: "Users", href: "/admin/users", icon: Users },
  { label: "Reports", href: "/admin/reports", icon: BarChart3 },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { theme, toggleTheme } = useAppStore();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      <div className="flex items-center gap-3 px-4 py-5 border-b border-[hsl(var(--border))]">
        <div className="relative h-8 w-8 shrink-0">
          <img 
            src="/logo.png?v=2" 
            alt="Xurah Logo" 
            className="w-full h-full object-contain"
          />
        </div>
        <AnimatePresence>
          {!collapsed && (
            <motion.div
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: "auto" }}
              exit={{ opacity: 0, width: 0 }}
              className="overflow-hidden whitespace-nowrap"
            >
              <p className="text-sm font-bold text-[hsl(var(--foreground))]">Admin Panel</p>
              <p className="text-xs text-[hsl(var(--muted-foreground))]">Xurah</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <nav className="flex-1 p-3 space-y-1">
        {adminNav.map((item) => {
          const active = pathname === item.href;
          return (
            <Link key={item.href} href={item.href} onClick={() => setMobileSidebarOpen(false)}>
              <div className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all",
                active
                  ? "bg-[#00594E]/10 text-[#00594E]"
                  : "text-[hsl(var(--muted-foreground))] hover:bg-[hsl(var(--muted))] hover:text-[hsl(var(--foreground))]",
                collapsed && "justify-center px-2"
              )}>
                <item.icon size={18} className="shrink-0" />
                {!collapsed && <span className="text-sm font-medium">{item.label}</span>}
              </div>
            </Link>
          );
        })}
      </nav>

      <div className="p-3 border-t border-[hsl(var(--border))]">
        <Link href="/dashboard">
          <div className={cn(
            "flex items-center gap-3 px-3 py-2.5 rounded-xl text-[hsl(var(--muted-foreground))] hover:bg-[hsl(var(--muted))] hover:text-[hsl(var(--foreground))] transition-all",
            collapsed && "justify-center px-2"
          )}>
            <Utensils size={17} className="shrink-0" />
            {!collapsed && <span className="text-sm font-medium">Owner Dashboard</span>}
          </div>
        </Link>
        <Link href="/">
          <div className={cn(
            "flex items-center gap-3 px-3 py-2.5 rounded-xl text-[hsl(var(--muted-foreground))] hover:bg-[hsl(var(--muted))] hover:text-[hsl(var(--foreground))] transition-all",
            collapsed && "justify-center px-2"
          )}>
            <ChevronLeft size={17} className="shrink-0" />
            {!collapsed && <span className="text-sm font-medium">Back to Site</span>}
          </div>
        </Link>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen overflow-hidden bg-[hsl(var(--background))]">
      <motion.aside
        animate={{ width: collapsed ? 64 : 220 }}
        transition={{ duration: 0.25, ease: "easeInOut" }}
        className="hidden md:flex flex-col shrink-0 bg-[hsl(var(--card))] border-r border-[hsl(var(--border))] overflow-hidden relative"
      >
        <SidebarContent />
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="absolute -right-3 top-16 h-6 w-6 flex items-center justify-center rounded-full bg-[hsl(var(--card))] border border-[hsl(var(--border))] shadow-sm hover:bg-[hsl(var(--muted))] transition-colors z-10"
        >
          {collapsed ? <ChevronRight size={12} /> : <ChevronLeft size={12} />}
        </button>
      </motion.aside>

      <AnimatePresence>
        {mobileSidebarOpen && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-40 bg-black/50 md:hidden" onClick={() => setMobileSidebarOpen(false)} />
            <motion.aside initial={{ x: -220 }} animate={{ x: 0 }} exit={{ x: -220 }} transition={{ type: "spring", damping: 30 }} className="fixed inset-y-0 left-0 z-50 w-56 bg-[hsl(var(--card))] border-r border-[hsl(var(--border))] flex flex-col md:hidden">
              <SidebarContent />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <header className="h-14 shrink-0 flex items-center justify-between px-4 bg-[hsl(var(--card))] border-b border-[hsl(var(--border))]">
          <div className="flex items-center gap-3">
            <button onClick={() => setMobileSidebarOpen(true)} className="md:hidden h-9 w-9 flex items-center justify-center rounded-xl hover:bg-[hsl(var(--muted))] transition-colors">
              <Menu size={20} />
            </button>
            <div className="relative h-6 w-6">
              <img 
                src="/logo.png?v=2" 
                alt="Xurah Logo" 
                className="w-full h-full object-contain"
              />
            </div>
              <span className="text-sm font-semibold text-[hsl(var(--foreground))]">
                {adminNav.find((n) => n.href === pathname)?.label || "Admin"}
              </span>
            </div>
            <div className="flex items-center gap-2">
            <button onClick={toggleTheme} className="h-8 w-8 flex items-center justify-center rounded-lg hover:bg-[hsl(var(--muted))] transition-colors text-[hsl(var(--muted-foreground))]">
              {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
            </button>
            <button className="relative h-8 w-8 flex items-center justify-center rounded-lg hover:bg-[hsl(var(--muted))] transition-colors text-[hsl(var(--muted-foreground))]">
              <Bell size={16} />
              <span className="absolute top-1 right-1 h-1.5 w-1.5 rounded-full bg-red-500" />
            </button>
            <div className="h-8 w-8 rounded-full bg-gradient-to-br from-[#00594E] to-[#003d35] flex items-center justify-center">
              <span className="text-xs font-bold text-[#FFF6E4]">D</span>
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-4 md:p-6">{children}</main>
      </div>
    </div>
  );
}
