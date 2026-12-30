import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    question: "How far in advance should we book our date?",
    answer:
      "For weddings and multi-day celebrations, we recommend booking 4 to 8 months in advance to secure your preferred dates. For portraits, pre-wedding sessions, and commercial shoots, 2 to 4 weeks' notice is usually sufficient.",
  },
  {
    question: "When will we receive our edited photos and films?",
    answer:
      "You'll receive a curated sneak peek within 48 hours of your event. Full high-resolution photo galleries are delivered within 2–3 weeks, and cinematic highlight films take 4–6 weeks.",
  },
  {
    question: "Do you travel for destination weddings and shoots?",
    answer:
      "Yes, we love traveling across India and internationally for destination weddings, pre-wedding expeditions, and editorial commissions. Travel and accommodation details are transparently planned alongside your booking.",
  },
  {
    question: "Can we customize our photography and videography coverage?",
    answer:
      "Every event is unique. We tailor coverage hours, second shooters, drone aerials, same-day edits, and handcrafted Italian leather albums to match your schedule and vision.",
  },
  {
    question: "How do we reserve our date and what is the booking process?",
    answer:
      "Simply reach out through the contact form below with your event date and requirements. Once we confirm availability and finalize your coverage plan, a 30% retainer locks your date on our calendar.",
  },
];

const FaqSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section id="faq" ref={ref} className="py-20 sm:py-28 lg:py-32 px-4 sm:px-6 lg:px-12 bg-background relative overflow-hidden">
      {/* Subtle ambient accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/[0.02] rounded-full blur-[130px] pointer-events-none" />

      <div className="container mx-auto max-w-4xl relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 sm:mb-16"
        >
          <motion.div
            initial={{ width: 0 }}
            animate={isInView ? { width: 48 } : {}}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="h-[1px] bg-primary mx-auto mb-5 sm:mb-6"
          />
          <p className="font-body text-[11px] sm:text-xs tracking-[0.4em] sm:tracking-[0.5em] uppercase text-primary mb-3 sm:mb-4">
            Quick Answers
          </p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-6xl font-semibold text-foreground">
            Questions &amp; <span className="italic text-gradient-gold">Answers</span>
          </h2>
          <p className="font-body text-muted-foreground mt-4 sm:mt-6 max-w-xl mx-auto text-sm sm:text-base leading-relaxed">
            Everything you need to know about booking, turnaround times, and how we work together.
          </p>
        </motion.div>

        {/* Accordion List */}
        <div className="space-y-3 sm:space-y-4">
          {faqs.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <motion.div
                key={faq.question}
                initial={{ opacity: 0, y: 24 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.1 + i * 0.08 }}
                className={`rounded-xl sm:rounded-2xl border transition-colors duration-300 overflow-hidden ${
                  isOpen
                    ? "bg-gradient-card border-primary/40"
                    : "bg-gradient-card/60 border-border/60 hover:border-primary/25"
                }`}
              >
                <button
                  onClick={() => toggle(i)}
                  aria-expanded={isOpen}
                  className="w-full px-5 sm:px-7 py-4 sm:py-5 flex items-center justify-between gap-4 text-left"
                >
                  <span className="font-display text-base sm:text-lg md:text-xl font-medium text-foreground">
                    {faq.question}
                  </span>
                  <span
                    className={`shrink-0 w-8 h-8 rounded-full border flex items-center justify-center transition-colors duration-300 ${
                      isOpen
                        ? "bg-primary text-primary-foreground border-primary"
                        : "bg-primary/10 text-primary border-primary/20"
                    }`}
                  >
                    {isOpen ? <Minus size={15} /> : <Plus size={15} />}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 sm:px-7 pb-5 sm:pb-6 pt-0 font-body text-xs sm:text-sm text-muted-foreground leading-relaxed border-t border-border/40 mt-1 pt-4">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FaqSection;
