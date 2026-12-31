import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import {
  getReviews,
  REVIEWS_UPDATED_EVENT,
  ReviewItem,
} from "@/data/reviews";

const ReviewCard = ({ review }: { review: ReviewItem }) => {
  const safeRating = Math.max(1, Math.min(5, Math.round(review.rating || 5)));

  return (
    <div className="w-[290px] sm:w-[350px] md:w-[450px] flex-shrink-0 p-6 sm:p-8 mx-2.5 sm:mx-4 rounded-2xl bg-gradient-card border border-border/50 hover:border-primary/30 transition-all duration-500 group relative overflow-hidden whitespace-normal">
      {/* Background Glow */}
      <div className="absolute -top-24 -right-24 w-48 h-48 bg-primary/5 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

      <div className="relative z-10 flex flex-col justify-between h-full">
        <div>
          <div className="flex gap-1 mb-5">
            {[...Array(safeRating)].map((_, i) => (
              <Star key={i} size={14} className="fill-primary text-primary" />
            ))}
          </div>

          <Quote className="text-primary/20 mb-4" size={28} />

          <p className="font-body text-foreground/80 text-sm sm:text-base md:text-lg leading-relaxed mb-6 sm:mb-8 italic">
            "{review.content}"
          </p>
        </div>

        <div className="flex items-center gap-3.5 sm:gap-4">
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-primary/10 flex items-center justify-center border border-primary/20 shrink-0">
            <span className="font-display text-primary font-bold text-base sm:text-lg">
              {review.name?.[0] || "M"}
            </span>
          </div>
          <div className="min-w-0">
            <h4 className="font-display text-base sm:text-lg font-semibold text-foreground group-hover:text-primary transition-colors duration-300 truncate">
              {review.name}
            </h4>
            <p className="font-body text-[11px] sm:text-xs tracking-widest uppercase text-muted-foreground truncate">
              {review.role}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

const ReviewSection = () => {
  const [reviews, setReviews] = useState<ReviewItem[]>(() => getReviews());

  useEffect(() => {
    const sync = () => setReviews(getReviews());
    window.addEventListener(REVIEWS_UPDATED_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(REVIEWS_UPDATED_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  if (reviews.length === 0) return null;

  return (
    <section
      id="reviews"
      className="py-20 sm:py-24 bg-background relative overflow-hidden"
    >
      {/* Section Header */}
      <div className="container mx-auto px-6 mb-12 sm:mb-16 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="h-[1px] bg-primary w-10 mx-auto mb-6" />
          <p className="font-body text-xs tracking-[0.5em] uppercase text-primary mb-4">
            Testimonials
          </p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold text-foreground">
            Voices of{" "}
            <span className="italic text-gradient-gold">Experience</span>
          </h2>
        </motion.div>
      </div>

      {/* Marquee Wrapper */}
      <div className="relative flex overflow-hidden py-6 sm:py-10 pause-on-hover">
        {/* Infinite scrolling marquee using CSS for easy pause on hover */}
        <div className="flex whitespace-nowrap animate-marquee">
          {/* Double the reviews for seamless looping */}
          {[...reviews, ...reviews].map((review, i) => (
            <ReviewCard key={`${review.id}-${i}`} review={review} />
          ))}
        </div>

        {/* Edge Fades for smoothness */}
        <div className="hidden sm:block absolute inset-y-0 left-0 w-24 md:w-32 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
        <div className="hidden sm:block absolute inset-y-0 right-0 w-24 md:w-32 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />
      </div>

      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/[0.02] rounded-full blur-[120px] pointer-events-none" />
    </section>
  );
};

export default ReviewSection;
