"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { SlidersHorizontal, Grid, List, X, Search, ChevronDown } from "lucide-react";
import RestaurantCard from "@/components/restaurants/RestaurantCard";
import SearchBar from "@/components/search/SearchBar";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { RestaurantCardSkeleton } from "@/components/ui/Skeleton";
import { CustomSelect } from "@/components/ui/Select";
import { mockRestaurants, cuisineOptions } from "@/data/restaurants";
import { cn } from "@/lib/utils";

type SortOption = "rating" | "reviews" | "price-asc" | "price-desc";
type ViewType = "grid" | "list";

const priceRanges = [
  { value: 1, label: "$ Budget" },
  { value: 2, label: "$$ Moderate" },
  { value: 3, label: "$$$ Upscale" },
  { value: 4, label: "$$$$ Fine Dining" },
];

function RestaurantsContent() {
  const searchParams = useSearchParams();
  const [view, setView] = useState<ViewType>("grid");
  const [filterOpen, setFilterOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Filters
  const [selectedCuisines, setSelectedCuisines] = useState<string[]>(() => {
    const c = searchParams.get("cuisine");
    return c ? [c] : [];
  });
  const [selectedPrices, setSelectedPrices] = useState<number[]>([]);
  const [minRating, setMinRating] = useState(0);
  const [sortBy, setSortBy] = useState<SortOption>("rating");
  const [searchQuery, setSearchQuery] = useState(searchParams.get("q") || "");

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  // Apply filters
  const filteredRestaurants = mockRestaurants
    .filter((r) => {
      if (!r.isActive) return false;
      if (searchQuery && !r.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
          !r.shortDescription.toLowerCase().includes(searchQuery.toLowerCase())) return false;
      if (selectedCuisines.length > 0 && !selectedCuisines.some((c) => r.cuisine.includes(c))) return false;
      if (selectedPrices.length > 0 && !selectedPrices.includes(r.priceRange)) return false;
      if (r.rating < minRating) return false;
      return true;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "rating": return b.rating - a.rating;
        case "reviews": return b.reviewCount - a.reviewCount;
        case "price-asc": return a.priceRange - b.priceRange;
        case "price-desc": return b.priceRange - a.priceRange;
        default: return 0;
      }
    });

  const activeFilterCount =
    selectedCuisines.length + selectedPrices.length + (minRating > 0 ? 1 : 0);

  const clearFilters = () => {
    setSelectedCuisines([]);
    setSelectedPrices([]);
    setMinRating(0);
    setSearchQuery("");
  };

  const toggleCuisine = (c: string) =>
    setSelectedCuisines((prev) => prev.includes(c) ? prev.filter((x) => x !== c) : [...prev, c]);
  const togglePrice = (p: number) =>
    setSelectedPrices((prev) => prev.includes(p) ? prev.filter((x) => x !== p) : [...prev, p]);

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="bg-[hsl(var(--muted)/0.5)] border-b border-[hsl(var(--border))] py-8">
        <div className="container">
          <h1 className="text-3xl font-bold text-[hsl(var(--foreground))] mb-6">
            Find Your Restaurant
          </h1>
          <SearchBar variant="inline" />
        </div>
      </div>

      <div className="container py-8">
        {/* Toolbar */}
        <div className="flex items-center justify-between mb-6 gap-4 flex-wrap">
          <div className="flex items-center gap-3 flex-wrap">
            <Button
              variant={filterOpen ? "default" : "outline"}
              size="sm"
              onClick={() => setFilterOpen(!filterOpen)}
              className="gap-2"
            >
              <SlidersHorizontal size={15} />
              Filters
              {activeFilterCount > 0 && (
                <Badge variant="secondary" className="ml-1">{activeFilterCount}</Badge>
              )}
            </Button>

            {/* Active filter chips */}
            {selectedCuisines.map((c) => (
              <Badge key={c} variant="outline" className="gap-1.5 cursor-pointer hover:bg-[hsl(var(--muted))] pr-1.5" onClick={() => toggleCuisine(c)}>
                {c} <X size={10} />
              </Badge>
            ))}
            {selectedPrices.map((p) => (
              <Badge key={p} variant="outline" className="gap-1.5 cursor-pointer hover:bg-[hsl(var(--muted))] pr-1.5" onClick={() => togglePrice(p)}>
                {"$".repeat(p)} <X size={10} />
              </Badge>
            ))}
            {activeFilterCount > 0 && (
              <button onClick={clearFilters} className="text-xs text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))] transition-colors underline-offset-2 hover:underline">
                Clear all
              </button>
            )}
          </div>

          <div className="flex items-center gap-3">
            <span className="text-sm text-[hsl(var(--muted-foreground))]">
              {filteredRestaurants.length} results
            </span>

            {/* Sort */}
            <CustomSelect
              value={sortBy}
              onChange={(val) => setSortBy(val as SortOption)}
              options={[
                { value: "rating", label: "Top Rated" },
                { value: "reviews", label: "Most Reviewed" },
                { value: "price-asc", label: "Price: Low to High" },
                { value: "price-desc", label: "Price: High to Low" },
              ]}
              className="w-52"
            />

            {/* View toggle */}
            <div className="flex rounded-xl border border-[hsl(var(--border))] overflow-hidden">
              <button
                onClick={() => setView("grid")}
                className={cn("p-2 transition-colors", view === "grid" ? "bg-[hsl(var(--primary))] text-white" : "text-[hsl(var(--muted-foreground))] hover:bg-[hsl(var(--muted))]")}
              >
                <Grid size={16} />
              </button>
              <button
                onClick={() => setView("list")}
                className={cn("p-2 transition-colors", view === "list" ? "bg-[hsl(var(--primary))] text-white" : "text-[hsl(var(--muted-foreground))] hover:bg-[hsl(var(--muted))]")}
              >
                <List size={16} />
              </button>
            </div>
          </div>
        </div>

        <div className="flex gap-6">
          {/* Sidebar Filters */}
          <AnimatePresence>
            {filterOpen && (
              <motion.aside
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: 260 }}
                exit={{ opacity: 0, width: 0 }}
                transition={{ duration: 0.25 }}
                className="hidden md:block shrink-0 overflow-hidden"
              >
                <div className="w-64 bg-[hsl(var(--card))] border border-[hsl(var(--border))] rounded-2xl p-5 space-y-6 sticky top-24">
                  {/* Search */}
                  <div>
                    <label className="text-xs font-semibold uppercase tracking-wider text-[hsl(var(--muted-foreground))] mb-2 block">Search</label>
                    <div className="relative">
                      <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[hsl(var(--muted-foreground))]" />
                      <input
                        type="text"
                        placeholder="Restaurant name..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="input-base pl-9 text-sm"
                      />
                    </div>
                  </div>

                  {/* Cuisine */}
                  <div>
                    <label className="text-xs font-semibold uppercase tracking-wider text-[hsl(var(--muted-foreground))] mb-3 block">Cuisine</label>
                    <div className="flex flex-wrap gap-2">
                      {cuisineOptions.slice(0, 12).map((c) => (
                        <button
                          key={c}
                          onClick={() => toggleCuisine(c)}
                          className={cn(
                            "px-2.5 py-1 rounded-full text-xs font-medium border transition-all",
                            selectedCuisines.includes(c)
                              ? "bg-[hsl(var(--primary))] text-white border-transparent"
                              : "border-[hsl(var(--border))] text-[hsl(var(--foreground))] hover:border-[hsl(var(--primary))]"
                          )}
                        >
                          {c}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Price Range */}
                  <div>
                    <label className="text-xs font-semibold uppercase tracking-wider text-[hsl(var(--muted-foreground))] mb-3 block">Price Range</label>
                    <div className="space-y-2">
                      {priceRanges.map((p) => (
                        <label key={p.value} className="flex items-center gap-2.5 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={selectedPrices.includes(p.value)}
                            onChange={() => togglePrice(p.value)}
                            className="rounded border-[hsl(var(--border))] accent-[hsl(var(--primary))]"
                          />
                          <span className="text-sm text-[hsl(var(--foreground))]">{p.label}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Rating */}
                  <div>
                    <label className="text-xs font-semibold uppercase tracking-wider text-[hsl(var(--muted-foreground))] mb-3 block">
                      Min Rating: {minRating > 0 ? `${minRating}+` : "Any"}
                    </label>
                    <input
                      type="range"
                      min={0}
                      max={5}
                      step={0.5}
                      value={minRating}
                      onChange={(e) => setMinRating(Number(e.target.value))}
                      className="w-full accent-[hsl(var(--primary))]"
                    />
                    <div className="flex justify-between text-xs text-[hsl(var(--muted-foreground))] mt-1">
                      <span>Any</span>
                      <span>5.0</span>
                    </div>
                  </div>

                  <Button variant="outline" size="sm" className="w-full" onClick={clearFilters}>
                    Clear Filters
                  </Button>
                </div>
              </motion.aside>
            )}
          </AnimatePresence>

          {/* Results */}
          <div className="flex-1 min-w-0">
            {isLoading ? (
              <div className={cn("grid gap-6", view === "grid" ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3" : "grid-cols-1")}>
                {Array.from({ length: 6 }).map((_, i) => <RestaurantCardSkeleton key={i} />)}
              </div>
            ) : filteredRestaurants.length === 0 ? (
              <div className="text-center py-20">
                <div className="text-5xl mb-4">🍽️</div>
                <h3 className="text-xl font-semibold text-[hsl(var(--foreground))] mb-2">No restaurants found</h3>
                <p className="text-[hsl(var(--muted-foreground))] mb-6">Try adjusting your filters or search query.</p>
                <Button variant="outline" onClick={clearFilters}>Clear Filters</Button>
              </div>
            ) : (
              <div className={cn(
                "grid gap-6",
                view === "grid" ? "grid-cols-1 sm:grid-cols-2 xl:grid-cols-3" : "grid-cols-1"
              )}>
                {filteredRestaurants.map((restaurant, i) => (
                  <RestaurantCard
                    key={restaurant.id}
                    restaurant={restaurant}
                    view={view}
                    index={i}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile padding */}
      <div className="h-20 md:h-0" />
    </div>
  );
}

export default function RestaurantsPage() {
  return (
    <Suspense>
      <RestaurantsContent />
    </Suspense>
  );
}
