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
        "p-6 rounded-2xl bg-card border border-border/50 shadow-card hover:shadow-elevated transition-all duration-300 opacity-0 animate-fade-in-up",
        className
      )}
      style={{ animationDelay: `${delay}ms` }}
    >
      {/* Stars */}
      <div className="flex gap-1 mb-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={cn(
              "h-5 w-5",
              i < rating ? "text-gold fill-gold" : "text-border"
            )}
          />
        ))}
      </div>
      
      {/* Review Text */}
      <p className="text-foreground/80 leading-relaxed mb-4 italic">
        "{review}"
      </p>
      
      {/* Author */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
          <span className="text-primary font-semibold text-sm">
            {name.split(" ").map(n => n[0]).join("")}
          </span>
        </div>
        <div>
          <p className="font-medium text-foreground">{name}</p>
          {location && (
            <p className="text-xs text-muted-foreground">{location}</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ReviewCard;
