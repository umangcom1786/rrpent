import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

interface ReviewCardProps {
  name: string;
  review: string;
  rating: number;
  location?: string;
  className?: string;
  delay?: number;
}

const ReviewCard = ({ name, review, rating, location, className, delay = 0 }: ReviewCardProps) => {
  return (
    <div
      className={cn(
        "p-6 rounded-2xl bg-card border border-border shadow-soft hover:shadow-card transition-all duration-300 opacity-0 animate-fade-in-up",
        className
      )}
      style={{ animationDelay: `${delay}ms` }}
    >
      {/* Stars */}
      <div className="flex gap-0.5 mb-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={cn(
              "h-4 w-4",
              i < rating ? "text-amber-400 fill-amber-400" : "text-border"
            )}
          />
        ))}
      </div>
      
      {/* Review Text */}
      <p className="text-foreground/80 leading-relaxed mb-4 text-sm">
        "{review}"
      </p>
      
      {/* Author */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
          <span className="text-primary-foreground font-semibold text-sm">
            {name.split(" ").map(n => n[0]).join("")}
          </span>
        </div>
        <div>
          <p className="font-medium text-foreground text-sm">{name}</p>
          {location && (
            <p className="text-xs text-muted-foreground">{location}</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ReviewCard;
