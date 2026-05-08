import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Search, MapPin, Calendar as CalendarIcon, Clock, Users, ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";
import { format, addMonths, subMonths, startOfMonth, endOfMonth, startOfWeek, endOfWeek, isSameMonth, isSameDay, addDays, isBefore, startOfToday } from "date-fns";
import { Button } from "@/components/ui/Button";
import { cityOptions } from "@/data/restaurants";
import { useAppStore } from "@/store/useAppStore";
import { cn } from "@/lib/utils";

interface SearchBarProps {
  variant?: "hero" | "inline";
}

const guestOptions = [1, 2, 3, 4, 5, 6, 7, 8];

export default function SearchBar({ variant = "hero" }: SearchBarProps) {
  const router = useRouter();
  const { setSearchFilters } = useAppStore();
  const [city, setCity] = useState("");
  const [selectedDate, setSelectedDate] = useState<Date>(startOfToday());
  const [guests, setGuests] = useState(2);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSearch = () => {
    const dateStr = format(selectedDate, "yyyy-MM-dd");
    setSearchFilters({ city: city || undefined, date: dateStr, guests });
    router.push(`/restaurants?city=${city}&date=${dateStr}&guests=${guests}`);
  };

  const renderCalendar = () => {
    const monthStart = startOfMonth(currentMonth);
    const monthEnd = endOfMonth(monthStart);
    const startDate = startOfWeek(monthStart);
    const endDate = endOfWeek(monthEnd);

    const rows = [];
    let days = [];
    let day = startDate;

    while (day <= endDate) {
      for (let i = 0; i < 7; i++) {
        const currentDay = day;
        days.push(
          <button
            key={currentDay.toString()}
            disabled={isBefore(currentDay, startOfToday())}
            onClick={() => {
              setSelectedDate(currentDay);
              setActiveDropdown(null);
            }}
            className={cn(
              "h-10 w-full rounded-xl text-sm font-bold transition-all cursor-pointer flex items-center justify-center",
              !isSameMonth(currentDay, monthStart) && "text-gray-300",
              isSameDay(currentDay, selectedDate) 
                ? "bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))] shadow-lg" 
                : "hover:bg-[hsl(var(--accent))] text-[hsl(var(--foreground))]",
              isBefore(currentDay, startOfToday()) && "opacity-20 cursor-not-allowed hover:bg-transparent"
            )}
          >
            {format(currentDay, "d")}
          </button>
        );
        day = addDays(day, 1);
      }
      rows.push(
        <div className="grid grid-cols-7 gap-1" key={day.toString()}>
          {days}
        </div>
      );
      days = [];
    }
    return <div className="space-y-1">{rows}</div>;
  };

  const isHero = variant === "hero";

  return (
    <motion.div
      ref={containerRef}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.2 }}
      className={cn(
        "w-full",
        isHero
          ? "bg-[hsl(var(--card))] rounded-full p-2 shadow-2xl shadow-[#00594E]/10 border border-[hsl(var(--border))]"
          : "bg-[hsl(var(--card))] rounded-full border border-[hsl(var(--border))] p-2 shadow-md"
      )}
    >
      <div className="flex flex-col md:flex-row items-center gap-1">
        {/* City Dropdown */}
        <div className="relative flex-1 w-full">
          <button
            onClick={() => setActiveDropdown(activeDropdown === "city" ? null : "city")}
            className="w-full flex items-center gap-3 px-6 py-3 rounded-full hover:bg-[hsl(var(--accent))] transition-all group cursor-pointer"
          >
            <MapPin size={20} className="shrink-0 text-[hsl(var(--primary))]" />
            <div className="flex-1 text-left min-w-0">
              <p className="text-[10px] font-black uppercase tracking-widest text-[hsl(var(--muted-foreground))]">Location</p>
              <p className="text-sm font-bold text-[hsl(var(--foreground))] truncate">{city || "Any city"}</p>
            </div>
            <ChevronDown size={14} className={cn("text-[hsl(var(--muted-foreground))] transition-transform", activeDropdown === "city" && "rotate-180")} />
          </button>

          <AnimatePresence>
            {activeDropdown === "city" && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                className="absolute top-full left-0 mt-3 w-64 bg-[hsl(var(--card))] border border-[hsl(var(--border))] rounded-3xl shadow-2xl z-50 overflow-hidden p-2"
              >
                <div className="max-h-60 overflow-y-auto">
                  <button
                    onClick={() => { setCity(""); setActiveDropdown(null); }}
                    className="w-full text-left px-4 py-3 rounded-xl hover:bg-[hsl(var(--accent))] text-sm font-bold text-[hsl(var(--foreground))] transition-colors cursor-pointer"
                  >
                    Any city
                  </button>
                  {cityOptions.map((c) => (
                    <button
                      key={c}
                      onClick={() => { setCity(c); setActiveDropdown(null); }}
                      className={cn(
                        "w-full text-left px-4 py-3 rounded-xl transition-colors cursor-pointer text-sm font-bold",
                        city === c ? "bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))]" : "hover:bg-[hsl(var(--accent))] text-[hsl(var(--foreground))]"
                      )}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="hidden md:block w-px h-10 bg-[hsl(var(--border))]" />

        {/* Calendar Dropdown */}
        <div className="relative flex-1 w-full">
          <button
            onClick={() => setActiveDropdown(activeDropdown === "date" ? null : "date")}
            className="w-full flex items-center gap-3 px-6 py-3 rounded-full hover:bg-[hsl(var(--accent))] transition-all group cursor-pointer"
          >
            <CalendarIcon size={20} className="shrink-0 text-[hsl(var(--primary))]" />
            <div className="flex-1 text-left min-w-0">
              <p className="text-[10px] font-black uppercase tracking-widest text-[hsl(var(--muted-foreground))]">Date</p>
              <p className="text-sm font-bold text-[hsl(var(--foreground))] truncate">{format(selectedDate, "MMM dd, yyyy")}</p>
            </div>
            <ChevronDown size={14} className={cn("text-[hsl(var(--muted-foreground))] transition-transform", activeDropdown === "date" && "rotate-180")} />
          </button>

          <AnimatePresence>
            {activeDropdown === "date" && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                className="absolute top-full left-0 mt-3 w-80 bg-[hsl(var(--card))] border border-[hsl(var(--border))] rounded-3xl shadow-2xl z-50 overflow-hidden p-4"
              >
                <div className="flex items-center justify-between mb-4">
                  <h4 className="font-black text-[hsl(var(--foreground))] tracking-tight">{format(currentMonth, "MMMM yyyy")}</h4>
                  <div className="flex gap-1">
                    <button onClick={() => setCurrentMonth(subMonths(currentMonth, 1))} className="p-2 hover:bg-[hsl(var(--accent))] rounded-full transition-colors cursor-pointer"><ChevronLeft size={18}/></button>
                    <button onClick={() => setCurrentMonth(addMonths(currentMonth, 1))} className="p-2 hover:bg-[hsl(var(--accent))] rounded-full transition-colors cursor-pointer"><ChevronRight size={18}/></button>
                  </div>
                </div>
                <div className="grid grid-cols-7 gap-1 mb-2">
                  {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map(d => (
                    <div key={d} className="text-center text-[10px] font-black text-[hsl(var(--muted-foreground))] uppercase tracking-widest">{d}</div>
                  ))}
                </div>
                {renderCalendar()}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="hidden md:block w-px h-10 bg-[hsl(var(--border))]" />

        {/* Guests Dropdown */}
        <div className="relative flex-1 w-full">
          <button
            onClick={() => setActiveDropdown(activeDropdown === "guests" ? null : "guests")}
            className="w-full flex items-center gap-3 px-6 py-3 rounded-full hover:bg-[hsl(var(--accent))] transition-all group cursor-pointer"
          >
            <Users size={20} className="shrink-0 text-[hsl(var(--primary))]" />
            <div className="flex-1 text-left min-w-0">
              <p className="text-[10px] font-black uppercase tracking-widest text-[hsl(var(--muted-foreground))]">Guests</p>
              <p className="text-sm font-bold text-[hsl(var(--foreground))] truncate">{guests} {guests === 1 ? "guest" : "guests"}</p>
            </div>
            <ChevronDown size={14} className={cn("text-[hsl(var(--muted-foreground))] transition-transform", activeDropdown === "guests" && "rotate-180")} />
          </button>

          <AnimatePresence>
            {activeDropdown === "guests" && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                className="absolute top-full left-0 mt-3 w-48 bg-[hsl(var(--card))] border border-[hsl(var(--border))] rounded-2xl shadow-2xl z-50 overflow-hidden p-2"
              >
                <div className="grid grid-cols-2 gap-1">
                  {guestOptions.map((g) => (
                    <button
                      key={g}
                      onClick={() => { setGuests(g); setActiveDropdown(null); }}
                      className={cn(
                        "flex items-center justify-center h-12 rounded-xl transition-all cursor-pointer font-bold text-sm",
                        guests === g ? "bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))] shadow-lg" : "hover:bg-[hsl(var(--accent))] text-[hsl(var(--foreground))]"
                      )}
                    >
                      {g}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Search Button */}
        <Button
          onClick={handleSearch}
          variant="brand"
          size="xl"
          className="shrink-0 rounded-full h-14 w-full md:w-auto px-10 shadow-2xl shadow-[#00594E]/20 active:scale-95 transition-all"
        >
          <Search size={22} />
          <span className="font-black tracking-widest uppercase text-sm">Search</span>
        </Button>
      </div>
    </motion.div>
  );
}
