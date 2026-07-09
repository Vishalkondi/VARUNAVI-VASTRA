import { Star } from "lucide-react";

export default function StarRating({
  rating,
  size = 14,
  showCount,
  count,
}: {
  rating: number;
  size?: number;
  showCount?: boolean;
  count?: number;
}) {
  return (
    <div className="flex items-center gap-1">
      <div className="flex">
        {[1, 2, 3, 4, 5].map((i) => (
          <Star
            key={i}
            size={size}
            className={i <= Math.round(rating) ? "fill-[var(--color-gold)] text-[var(--color-gold)]" : "text-black/20"}
          />
        ))}
      </div>
      {showCount && (
        <span className="text-xs text-black/50">
          {rating > 0 ? `${rating.toFixed(1)}` : "New"} {count !== undefined ? `(${count})` : ""}
        </span>
      )}
    </div>
  );
}
