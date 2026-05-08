import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

interface StarRatingProps {
  rating: number;
  maxStars?: number;
  size?: "sm" | "md" | "lg";
  showValue?: boolean;
  className?: string;
}

export function StarRating({
  rating,
  maxStars = 5,
  size = "md",
  showValue = false,
  className,
}: StarRatingProps) {
  const sizeMap = { sm: 12, md: 16, lg: 20 };
  const starSize = sizeMap[size];

  return (
    <div className={cn("flex items-center gap-1", className)}>
      {Array.from({ length: maxStars }).map((_, i) => {
        const filled = i < Math.floor(rating);
        const partial = !filled && i < rating;
        return (
          <span key={i} className="relative">
            <Star
              size={starSize}
              className="text-gray-200 dark:text-gray-700"
              fill="currentColor"
            />
            {(filled || partial) && (
              <Star
                size={starSize}
                className="absolute inset-0 text-amber-400"
                fill="currentColor"
                style={partial ? { clipPath: `inset(0 ${100 - (rating % 1) * 100}% 0 0)` } : undefined}
              />
            )}
          </span>
        );
      })}
      {showValue && (
        <span className="ml-1 text-sm font-semibold text-[hsl(var(--foreground))]">
          {rating.toFixed(1)}
        </span>
      )}
    </div>
  );
}
