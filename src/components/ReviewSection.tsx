import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const reviews = [
  {
    name: "Sarah Jenkins",
    role: "Bride",
    content:
      "The way they captured our wedding wasn't just photography; it was visual poetry. Every emotion was frozen in time perfectly.",
    rating: 5,
  },
  {
    name: "Marcus Chen",
    role: "Creative Director",
    content:
      "Unparalleled attention to detail. The lighting and composition in their portraits are truly world-class. A rare talent.",
    rating: 5,
  },
  {
    name: "Elena Rodriguez",
    role: "Candid Editor",
    content:
      "Working with MVM Studio was a revelation. They understand shadow and form better than any photographer I've collaborated with.",
    rating: 5,
  },
  {
    name: "David Thompson",
    role: "Architect",
    content:
      "They managed to capture the soul of my building designs. The geometry and symmetry in their architectural shots are flawless.",
    rating: 5,
  },
  {
    name: "Sophia Laurent",
    role: "Art Collector",
    content:
      "The fine art prints I ordered are breathtaking. The depth and texture of the prints make them the centerpiece of my home.",
    rating: 5,
  },
  {
    name: "James Wilson",
    role: "Event Planner",
    content:
      "Reliable, professional, and exceptionally gifted. They have a knack for being everywhere and nowhere at the same time.",
    rating: 5,
  },
];

const ReviewCard = ({ review }: { review: (typeof reviews)[0] }) => (
  <div className="w-[350px] md:w-[450px] flex-shrink-0 p-8 mx-4 rounded-2xl bg-gradient-card border border-border/50 hover:border-primary/30 transition-all duration-500 group relative overflow-hidden">
    {/* Background Glow */}
    <div className="absolute -top-24 -right-24 w-48 h-48 bg-primary/5 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

    <div className="relative z-10">
      <div className="flex gap-1 mb-6">
        {[...Array(review.rating)].map((_, i) => (
          <Star key={i} size={14} className="fill-primary text-primary" />
        ))}
      </div>

      <Quote className="text-primary/20 mb-4" size={32} />

      <p className="font-body text-foreground/80 text-lg leading-relaxed mb-8 italic">
        "{review.content}"
      </p>

      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center border border-primary/20">
          <span className="font-display text-primary font-bold text-lg">
            {review.name[0]}
          </span>
        </div>
        <div>
          <h4 className="font-display text-lg font-semibold text-foreground group-hover:text-primary transition-colors duration-300">
            {review.name}
          </h4>
          <p className="font-body text-xs tracking-widest uppercase text-muted-foreground">
            {review.role}
          </p>
        </div>
      </div>
    </div>
  </div>
);

const ReviewSection = () => {
  return (
    <section
      id="reviews"
      className="py-24 bg-background relative overflow-hidden"
    >
      {/* Section Header */}
      <div className="container mx-auto px-6 mb-16 text-center">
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
          <h2 className="font-display text-4xl md:text-5xl font-semibold text-foreground">
            Voices of{" "}
            <span className="italic text-gradient-gold">Experience</span>
          </h2>
        </motion.div>
      </div>

      {/* Marquee Wrapper */}
      <div className="relative flex overflow-hidden py-10 pause-on-hover">
        {/* Infinite scrolling marquee using CSS for easy pause on hover */}
        <div className="flex whitespace-nowrap animate-marquee">
          {/* Double the reviews for seamless looping */}
          {[...reviews, ...reviews].map((review, i) => (
            <ReviewCard key={i} review={review} />
          ))}
        </div>

        {/* Edge Fades for smoothness */}
        <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />
      </div>

      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/[0.02] rounded-full blur-[120px] pointer-events-none" />
    </section>
  );
};

export default ReviewSection;
