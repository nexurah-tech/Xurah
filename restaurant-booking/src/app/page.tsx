"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Star,
  Shield,
  Zap,
  Clock,
  ChevronRight,
  Award,
  TrendingUp,
  MapPin,
  Calendar,
  Utensils,
} from "lucide-react";

// ─── Custom Icons for missing Lucide icons in old version ──────────────────
const InstagramIcon = ({ size = 20, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
);

const TwitterIcon = ({ size = 20, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
);

const LinkedinIcon = ({ size = 20, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
);

const TrophyIcon = ({ size = 20, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>
);

const GiftIcon = ({ size = 20, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect width="18" height="14" x="3" y="8" rx="2"/><path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .526.824"/><path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.526.824"/><path d="M15 3h-6"/><path d="M12 8v14"/><path d="M3 12h18"/></svg>
);
import { Button } from "@/components/ui/Button";
import SearchBar from "@/components/search/SearchBar";
import RestaurantCard from "@/components/restaurants/RestaurantCard";
import { StarRating } from "@/components/ui/StarRating";
import { getFeaturedRestaurants } from "@/data/restaurants";
import { mockTestimonials } from "@/data/analytics";
import { cn } from "@/lib/utils";

const stats = [
  { value: "2,000+", label: "Restaurants" },
  { value: "1.2M+", label: "Happy Diners" },
  { value: "50+", label: "Cities" },
  { value: "4.9★", label: "Average Rating" },
];

const howItWorks = [
  {
    step: "01",
    icon: MapPin,
    title: "Discover",
    description: "Browse thousands of curated restaurants by cuisine, location, and vibe.",
  },
  {
    step: "02",
    icon: Clock,
    title: "Choose a Time",
    description: "See real-time availability and pick a date and time that works for you.",
  },
  {
    step: "03",
    icon: Zap,
    title: "Instant Booking",
    description: "Reserve instantly with confirmation sent directly to your inbox and phone.",
  },
  {
    step: "04",
    icon: Award,
    title: "Dine & Enjoy",
    description: "Arrive, be welcomed by name, and enjoy an unforgettable dining experience.",
  },
];

const features = [
  {
    icon: Shield,
    title: "Secure & Reliable",
    description: "Bank-level encryption for all your personal data and payment information.",
  },
  {
    icon: Zap,
    title: "Instant Confirmation",
    description: "Get immediate booking confirmations via email and SMS.",
  },
  {
    icon: Clock,
    title: "Real-Time Availability",
    description: "Live table availability updated every 30 seconds across all restaurants.",
  },
  {
    icon: TrendingUp,
    title: "Smart Recommendations",
    description: "AI-powered restaurant suggestions based on your dining preferences.",
  },
];

export default function HomePage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  const featuredRestaurants = getFeaturedRestaurants();

  return (
    <div className="overflow-hidden bg-[hsl(var(--background))] min-h-screen">
      {/* ─── Hero ────────────────────────────────────────────────────── */}
      {/* ─── Hero ────────────────────────────────────────────────────── */}
      <section ref={heroRef} className="relative min-h-[55vh] flex items-center pt-8 pb-8 overflow-hidden">
        {/* Background Accent for Left Side */}
        <div className="absolute top-0 left-0 w-full lg:w-1/2 h-full z-0 pointer-events-none">
          <Image
            src="/left bg.png"
            alt="Background Pattern"
            fill
            className="object-cover invert brightness-[0.2] opacity-70 dark:invert-0 dark:brightness-[1.8] dark:opacity-40 transition-all duration-700"
            priority
          />
        </div>

        <div className="container relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="max-w-xl py-6"
            >
              <motion.h1
                className="text-6xl md:text-7xl lg:text-[6.5rem] font-script text-[hsl(var(--foreground))] leading-[0.8] mb-6 font-bold tracking-tight"
              >
                People who <span className="text-[hsl(var(--primary))]">Love</span> to Eat are always best
              </motion.h1>

              <motion.p
                className="text-base text-[hsl(var(--muted-foreground))] mb-8 leading-relaxed max-w-md font-medium"
              >
                Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry&apos;s standard dummy text ever since the 1500s.
              </motion.p>

              <div className="flex items-center gap-6">
                <Link href="/restaurants">
                  <Button size="xl" variant="brand" className="rounded-full px-12 py-8 text-xl shadow-2xl shadow-[#00594E]/20">
                    Find Now
                  </Button>
                </Link>
              </div>
            </motion.div>

            {/* Right Side Spacer for Desktop */}
            <div className="hidden lg:block" />
          </div>
        </div>

        {/* Hero Image Section - Fills Right Side */}
        <motion.div
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="absolute top-0 right-0 w-full lg:w-1/2 h-full z-10 lg:block hidden"
        >
          <div className="relative w-full h-full">
            <Image
              src="/hero 1.png"
              alt="Delicious Food"
              fill
              priority
              className="object-cover rounded-tl-[5rem] lg:rounded-tl-[10rem] shadow-2xl"
            />
            {/* Gradient removed as per request */}
            
          </div>
        </motion.div>

        {/* Mobile Image (shown below text on mobile) */}
        <div className="lg:hidden w-full px-4 mt-8">
          <div className="relative aspect-square w-full max-w-md mx-auto">
            <Image
              src="/hero 1.png"
              alt="Delicious Food"
              fill
              className="object-cover rounded-3xl shadow-xl"
            />
          </div>
        </div>
      </section>

      {/* ─── Our Regular Food ────────────────────────────────────────── */}
      <section className="pt-12 pb-10 relative overflow-hidden">
        {/* Decorative background element */}
        <div className="absolute top-0 left-0 w-full h-full bg-[hsl(var(--secondary))/30] -z-10" />
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-[hsl(var(--primary))/5] rounded-full blur-3xl -z-10" />
        
        <div className="container">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-8 gap-6">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="max-w-2xl"
            >
              <h2 className="text-xs font-bold text-[hsl(var(--primary))] uppercase tracking-[0.4em] mb-1.5">Explore Menu</h2>
              <h3 className="text-4xl md:text-5xl font-black text-[hsl(var(--foreground))] leading-tight">
                Our Regular Food
              </h3>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex flex-wrap gap-2.5"
            >
              {["All", "Burger", "Pizza", "Salad", "Steak", "Dessert"].map((cat, i) => (
                <button
                  key={cat}
                  className={cn(
                    "px-5 py-2 rounded-full text-[10px] font-black transition-all border-2 cursor-pointer uppercase tracking-widest hover:scale-105 active:scale-95",
                    i === 0
                      ? "bg-[hsl(var(--primary))] border-[hsl(var(--primary))] text-white shadow-lg shadow-[hsl(var(--primary))/20]"
                      : "bg-white/90 backdrop-blur-sm border-[hsl(var(--border))] text-gray-500 hover:border-[hsl(var(--primary))] hover:text-[hsl(var(--primary))] hover:shadow-md"
                  )}
                >
                  {cat}
                </button>
              ))}
            </motion.div>
          </div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: {
                  staggerChildren: 0.15
                }
              }
            }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10"
          >
            {featuredRestaurants.slice(0, 3).map((restaurant, i) => (
              <RestaurantCard key={restaurant.id} restaurant={restaurant} index={i} />
            ))}
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link href="/restaurants">
              <Button variant="outline" size="xl" className="rounded-full px-16 border-2 font-bold hover:bg-[hsl(var(--primary))] hover:text-white transition-all duration-500">
                View All Restaurants
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ─── Shared Favorite Food ────────────────────────────────────── */}
      <section className="pt-10 pb-24 overflow-hidden">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="relative z-10 bg-white p-6 rounded-[3rem] shadow-2xl rotate-3">
                <Image
                  src="https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?w=800"
                  alt="Delicious burger"
                  width={600}
                  height={600}
                  className="rounded-[2.5rem] object-cover h-[400px]"
                />
              </div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] bg-[hsl(var(--primary))/10] rounded-full blur-3xl -z-10" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-black text-[hsl(var(--foreground))] mb-8 leading-tight">
                Reserve Your Table for an Unforgettable Experience
              </h2>
              <p className="text-lg text-[hsl(var(--muted-foreground))] mb-10 leading-relaxed font-medium">
                Skip the wait and secure your spot at the city's finest dining destinations. Whether it's a romantic dinner or a family celebration, booking has never been easier.
              </p>
              <Link href="/restaurants">
                <Button variant="brand" size="xl" className="rounded-full px-10">Book A Table</Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── Why Choose Us (Bento Grid) ─────────────────────────────── */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="container">
          <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-8">
            <div className="max-w-2xl">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex items-center gap-2 mb-4"
              >
                <div className="w-10 h-[1px] bg-[hsl(var(--primary))]" />
                <span className="text-[hsl(var(--primary))] text-[10px] font-black uppercase tracking-[0.4em]">Our Excellence</span>
              </motion.div>
              <h2 className="text-5xl md:text-6xl font-black text-[hsl(var(--foreground))] tracking-tighter leading-[0.9]">
                Why Choose <span className="text-[hsl(var(--primary))]">Us?</span>
              </h2>
            </div>
            <p className="text-[hsl(var(--muted-foreground))] font-medium max-w-sm text-lg leading-relaxed">
              Elevating your dining journey with seamless technology and handpicked culinary gems.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 h-full md:h-[600px]">
            {/* Main Feature: Instant Booking */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="md:col-span-8 md:row-span-2 group relative overflow-hidden rounded-2xl bg-[#00594E] p-12 flex flex-col justify-end"
            >
              <div className="absolute top-0 right-0 p-12 opacity-10 group-hover:scale-110 transition-transform duration-700">
                <Calendar size={240} strokeWidth={1} className="text-white" />
              </div>
              <div className="relative z-10">
                <div className="w-14 h-14 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center mb-8 border border-white/20">
                  <Calendar size={28} className="text-[#FFF6E4]" />
                </div>
                <h3 className="text-4xl font-black text-[#FFF6E4] mb-4 tracking-tight">Instant Booking</h3>
                <p className="text-[#FFF6E4]/70 text-lg max-w-md font-medium leading-relaxed">
                  Secure your table in seconds with real-time availability and instant confirmation at the city&apos;s finest spots.
                </p>
                <button className="mt-8 flex items-center gap-3 text-[#FFF6E4] font-bold text-sm uppercase tracking-widest group/btn">
                  <span>Explore Features</span>
                  <div className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center group-hover/btn:bg-white group-hover/btn:text-[#00594E] transition-all">
                    <ChevronRight size={16} />
                  </div>
                </button>
              </div>
            </motion.div>

            {/* Stat 1: Success Rate */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="md:col-span-4 group relative overflow-hidden rounded-2xl bg-[hsl(var(--primary))/10] p-8 flex flex-col justify-center items-center text-center border border-[hsl(var(--primary))/20]"
            >
              <p className="text-6xl font-black text-[hsl(var(--primary))] tracking-tighter mb-2">99%</p>
              <p className="text-xs font-black text-[hsl(var(--muted-foreground))] uppercase tracking-[0.2em]">Success Rate</p>
              <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-[hsl(var(--primary))/10] rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700" />
            </motion.div>

            {/* Feature 2: Top Rated */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="md:col-span-4 group relative overflow-hidden rounded-2xl bg-[#FFF6E4] p-10 border border-[#b8891f]/20 flex flex-col justify-center"
            >
              <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mb-6 shadow-sm border border-[#b8891f]/10">
                <TrophyIcon size={22} className="text-[#b8891f]" />
              </div>
              <h3 className="text-2xl font-black text-gray-900 mb-3 tracking-tight">Top Rated Places</h3>
              <p className="text-gray-600 text-sm font-medium leading-relaxed">
                A curated selection of the highest-rated restaurants, verified by real diners.
              </p>
            </motion.div>

            {/* Stat 2: Support */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="md:col-span-3 group relative overflow-hidden rounded-2xl bg-gray-50 p-8 flex flex-col justify-center items-center text-center border border-gray-200 hover:bg-white hover:shadow-xl transition-all duration-500"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Available Now</span>
              </div>
              <p className="text-4xl font-black text-gray-900 tracking-tighter mb-1">24/7</p>
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Live Support</p>
            </motion.div>

            {/* Feature 3: Exclusive Offers */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="md:col-span-6 group relative overflow-hidden rounded-2xl bg-white p-10 border border-gray-100 hover:border-[hsl(var(--primary))/30] hover:shadow-2xl transition-all duration-500 flex flex-col justify-center"
            >
              <div className="flex items-center justify-between gap-6">
                <div className="flex-1">
                  <div className="w-12 h-12 bg-rose-50 rounded-xl flex items-center justify-center mb-6">
                    <GiftIcon size={22} className="text-rose-500" />
                  </div>
                  <h3 className="text-2xl font-black text-gray-900 mb-3 tracking-tight">Exclusive Offers</h3>
                  <p className="text-gray-600 text-sm font-medium leading-relaxed max-w-xs">
                    Enjoy special discounts and member-only perks when you book through our platform.
                  </p>
                </div>
                <div className="hidden sm:block shrink-0">
                  <div className="w-24 h-24 rounded-full border-4 border-rose-50 flex items-center justify-center text-rose-500 font-black text-xl rotate-12 group-hover:rotate-0 transition-transform duration-500 bg-white">
                    -30%
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Stat 3: Happy Diners */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="md:col-span-3 group relative overflow-hidden rounded-2xl bg-[hsl(var(--primary))] p-8 flex flex-col justify-center items-center text-center text-white"
            >
              <p className="text-4xl font-black tracking-tighter mb-1">150k+</p>
              <p className="text-[10px] font-black text-white/60 uppercase tracking-widest">Happy Diners</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── Top Restaurants ───────────────────────────────────────────── */}
      <section className="py-24 relative overflow-hidden bg-white">
        {/* Decorative background accent */}
        <div className="absolute top-1/2 left-0 -translate-y-1/2 w-full h-[60%] bg-[hsl(var(--secondary))/10] -z-10 skew-y-3" />
        
        <div className="container">
          <div className="flex flex-col md:flex-row items-end justify-between mb-20 gap-8">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-[2px] bg-[hsl(var(--primary))]" />
                <span className="text-sm font-bold text-[hsl(var(--primary))] uppercase tracking-[0.3em]">Curated Selection</span>
              </div>
              <h2 className="text-5xl md:text-6xl font-black text-[hsl(var(--foreground))] leading-tight tracking-tighter">
                Our Top <span className="text-[hsl(var(--primary))]">Restaurants</span>
              </h2>
            </div>
            <p className="text-[hsl(var(--muted-foreground))] font-medium max-w-sm text-lg leading-relaxed">
              Discover the city&apos;s most exceptional dining destinations, handpicked for excellence.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { 
                img: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=500&h=700&fit=crop", 
                name: "The Golden Pavilion", 
                cuisine: "Fine Dining • Chinese",
                rating: "4.9",
                desc: "Exquisite Cantonese flavors in a regal setting."
              },
              { 
                img: "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=500&h=700&fit=crop", 
                name: "Azure Marina", 
                cuisine: "Seafood • Mediterranean",
                rating: "4.8",
                desc: "Fresh catch with breathtaking harbor views."
              },
              { 
                img: "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=500&h=700&fit=crop", 
                name: "Sakura Garden", 
                cuisine: "Japanese • Sushi",
                rating: "4.9",
                desc: "Artisanal omakase in a tranquil zen garden."
              },
            ].map((restaurant, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.8 }}
                className="group relative"
              >
                {/* Main Card */}
                <div className="relative rounded-3xl overflow-hidden aspect-[4/5.5] shadow-2xl transition-all duration-700 group-hover:-translate-y-4">
                  <Image 
                    src={restaurant.img} 
                    alt={restaurant.name} 
                    fill 
                    className="object-cover transition-transform duration-1000 group-hover:scale-110" 
                  />
                  
                  {/* Glassmorphism Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />
                  
                  {/* Floating Content Area */}
                  <div className="absolute inset-x-0 bottom-0 p-8 transform translate-y-6 group-hover:translate-y-0 transition-transform duration-500">
                    <div className="flex items-center justify-between mb-3 opacity-0 group-hover:opacity-100 transition-opacity duration-700 delay-100">
                      <div className="flex items-center gap-2">
                        <Utensils size={14} className="text-[hsl(var(--primary))]" />
                        <span className="text-[hsl(var(--primary))] text-xs font-bold uppercase tracking-widest">{restaurant.cuisine}</span>
                      </div>
                      <div className="flex items-center gap-1 bg-white/10 backdrop-blur-md px-2 py-1 rounded-lg">
                        <Star size={12} className="text-yellow-400 fill-yellow-400" />
                        <span className="text-white text-xs font-bold">{restaurant.rating}</span>
                      </div>
                    </div>
                    
                    <h3 className="text-3xl font-black text-white mb-2 tracking-tight">{restaurant.name}</h3>
                    <p className="text-white/70 font-medium mb-6 text-sm leading-relaxed">{restaurant.desc}</p>
                    
                    {/* Action Link */}
                    <Link href="/restaurants" className="inline-flex items-center gap-2 text-[hsl(var(--primary))] font-bold text-sm uppercase tracking-widest group/link">
                      <span>Book a Table</span>
                      <div className="w-8 h-8 rounded-full border border-[hsl(var(--primary))/30] flex items-center justify-center group-hover/link:bg-[hsl(var(--primary))] group-hover/link:text-white transition-all">
                        <ChevronRight size={16} />
                      </div>
                    </Link>
                  </div>
                </div>

                {/* Decorative border element */}
                <div className="absolute -inset-2 border-2 border-[hsl(var(--primary))/20] rounded-[2rem] opacity-0 group-hover:opacity-100 transition-all duration-700 -z-10 scale-95 group-hover:scale-100" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Discount CTA ────────────────────────────────────────────── */}
      <section className="py-20 relative">
        <div className="container">
          <div className="bg-[#00594E] rounded-[2.5rem] p-12 md:p-20 text-center relative overflow-hidden border border-white/10">
            <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/leaves.png')]" />
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative z-10"
            >
              <h2 className="text-4xl md:text-5xl font-black text-[#FFF6E4] mb-6 tracking-tighter">Get Special Discounts</h2>
              <p className="text-[#FFF6E4]/80 font-medium mb-10 max-w-md mx-auto">Input email address and complete your subscription to get our special offer</p>

              <div className="max-w-xl mx-auto flex flex-col sm:flex-row gap-4 p-2 bg-white/5 rounded-full border border-white/10">
                <input
                  type="email"
                  placeholder="info@example.com"
                  className="flex-1 bg-white rounded-full px-8 py-4 text-gray-800 outline-none font-bold placeholder:text-gray-400"
                />
                <Button size="xl" variant="brand" className="rounded-full px-10 shadow-xl">Subscribe</Button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>


      {/* Bottom padding for mobile nav */}
      <div className="h-16 md:h-0" />
    </div>
  );
}
