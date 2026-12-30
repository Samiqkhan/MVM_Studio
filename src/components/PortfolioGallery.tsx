import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { Eye, ArrowUpRight, X, ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import {
  getPortfolioItems,
  portfolioCategories,
  PORTFOLIO_UPDATED_EVENT,
  PortfolioItem,
} from "@/data/portfolio";

const categories = portfolioCategories;

const PortfolioGallery = () => {
  const navigate = useNavigate();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [allItems, setAllItems] = useState<PortfolioItem[]>(() => getPortfolioItems());
  const [activeFilter, setActiveFilter] = useState("All");
  const [lightbox, setLightbox] = useState<number | null>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  useEffect(() => {
    const sync = () => setAllItems(getPortfolioItems());
    window.addEventListener(PORTFOLIO_UPDATED_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(PORTFOLIO_UPDATED_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const preferred = allItems.filter((item) => item.topPreferred);
  const images = preferred.length > 0 ? preferred : allItems.slice(0, 6);
  const filtered = activeFilter === "All" ? images : images.filter((i) => i.category === activeFilter);

  const navigateLightbox = (dir: number) => {
    if (lightbox === null) return;
    const next = (lightbox + dir + filtered.length) % filtered.length;
    setLightbox(next);
  };

  return (
    <section id="portfolio" className="py-20 sm:py-28 lg:py-32 px-4 sm:px-6 lg:px-12 relative overflow-hidden" ref={ref}>
      {/* Background decorative elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1px] h-32 bg-gradient-to-b from-transparent via-primary/20 to-transparent" />

      <div className="container mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ width: 0 }}
            animate={isInView ? { width: 40 } : {}}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="h-[1px] bg-primary mx-auto mb-6"
          />
          <p className="font-body text-xs tracking-[0.5em] uppercase text-primary mb-5">Portfolio</p>
          <h2 className="font-display text-4xl md:text-6xl lg:text-7xl font-semibold text-foreground">
            Selected <span className="italic text-gradient-gold">Works</span>
          </h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="font-body text-muted-foreground mt-5 max-w-md mx-auto text-sm leading-relaxed"
          >
            A curated collection of moments frozen in time, each telling its own unique story
          </motion.p>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="flex flex-wrap justify-center gap-2 mb-16"
        >
          {categories.map((cat) => (
            <motion.button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`relative font-body text-[10px] tracking-[0.25em] uppercase px-5 py-2.5 rounded-full transition-all duration-500 overflow-hidden ${
                activeFilter === cat
                  ? "text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {activeFilter === cat && (
                <motion.div
                  layoutId="activeFilter"
                  className="absolute inset-0 bg-primary rounded-full"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
              <span className="relative z-10">{cat}</span>
            </motion.button>
          ))}
        </motion.div>

        {/* Masonry Grid - 2-col on mobile, 3-col on desktop */}
        <motion.div layout className="columns-2 lg:columns-3 gap-3 sm:gap-5 space-y-3 sm:space-y-5">
          <AnimatePresence mode="popLayout">
            {filtered.map((image, index) => (
              <motion.div
                key={image.title}
                layout
                initial={{ opacity: 0, scale: 0.8, y: 50 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ delay: 0.05 * index, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="group relative overflow-hidden rounded-lg cursor-pointer break-inside-avoid"
                onClick={() => setLightbox(index)}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <div className={`${image.aspect} overflow-hidden`}>
                  <motion.img
                    src={image.src}
                    alt={image.title}
                    loading="lazy"
                    className="w-full h-full object-cover"
                    animate={{
                      scale: hoveredIndex === index ? 1.1 : 1,
                      filter: hoveredIndex === index ? "brightness(0.4)" : "brightness(1)",
                    }}
                    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  />
                </div>

                {/* Hover overlay with advanced animations */}
                <div className="absolute inset-0 flex flex-col justify-between p-6 pointer-events-none">
                  {/* Top: Category badge */}
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={hoveredIndex === index ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                    transition={{ duration: 0.4, delay: 0.1 }}
                    className="self-start"
                  >
                    <span className="font-body text-[9px] tracking-[0.3em] uppercase text-primary bg-background/60 backdrop-blur-sm px-3 py-1.5 rounded-full">
                      {image.category}
                    </span>
                  </motion.div>

                  {/* Bottom: Title and action */}
                  <div className="flex items-end justify-between">
                    <motion.div
                      initial={{ opacity: 0, y: 30 }}
                      animate={hoveredIndex === index ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                      transition={{ duration: 0.4, delay: 0.15 }}
                    >
                      <h3 className="font-display text-2xl font-medium text-foreground">{image.title}</h3>
                      <motion.div
                        initial={{ width: 0 }}
                        animate={hoveredIndex === index ? { width: "100%" } : { width: 0 }}
                        transition={{ duration: 0.5, delay: 0.25 }}
                        className="h-[1px] bg-primary mt-2"
                      />
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, scale: 0.5 }}
                      animate={hoveredIndex === index ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.5 }}
                      transition={{ duration: 0.3, delay: 0.2 }}
                      className="w-10 h-10 rounded-full bg-primary/20 backdrop-blur-sm flex items-center justify-center"
                    >
                      <ArrowUpRight size={16} className="text-primary" />
                    </motion.div>
                  </div>
                </div>

                {/* Corner decorative lines */}
                <motion.div
                  className="absolute top-3 left-3 w-6 h-6 border-t border-l border-primary/60"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={hoveredIndex === index ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }}
                  transition={{ duration: 0.3, delay: 0.1 }}
                />
                <motion.div
                  className="absolute bottom-3 right-3 w-6 h-6 border-b border-r border-primary/60"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={hoveredIndex === index ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }}
                  transition={{ duration: 0.3, delay: 0.1 }}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="mt-20 text-center"
        >
          <motion.button
            onClick={() => navigate("/portfolio")}
            whileHover={{ scale: 1.05, gap: "16px" }}
            whileTap={{ scale: 0.95 }}
            className="group inline-flex items-center gap-3 px-10 py-5 rounded-full border border-primary/30 font-body text-xs tracking-[0.3em] uppercase text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-500 overflow-hidden relative"
          >
            <span className="relative z-10">Explore Many Designs</span>
            <ArrowRight size={14} className="relative z-10 transition-transform group-hover:translate-x-1" />
            
            {/* Hover ripple background */}
            <div className="absolute inset-0 bg-gradient-to-r from-primary/80 to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-0" />
          </motion.button>
        </motion.div>
      </div>

      {/* Advanced Lightbox */}
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-50 bg-background/98 backdrop-blur-3xl flex items-center justify-center"
            onClick={() => setLightbox(null)}
          >
            {/* Close button */}
            <motion.button
              initial={{ opacity: 0, rotate: -90 }}
              animate={{ opacity: 1, rotate: 0 }}
              transition={{ delay: 0.3 }}
              className="absolute top-6 right-6 w-12 h-12 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary transition-colors z-10"
              onClick={() => setLightbox(null)}
            >
              <X size={18} />
            </motion.button>

            {/* Navigation */}
            <motion.button
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="absolute left-4 md:left-8 w-12 h-12 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary transition-colors z-10"
              onClick={(e) => { e.stopPropagation(); navigateLightbox(-1); }}
            >
              <ChevronLeft size={18} />
            </motion.button>
            <motion.button
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="absolute right-4 md:right-8 w-12 h-12 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary transition-colors z-10"
              onClick={(e) => { e.stopPropagation(); navigateLightbox(1); }}
            >
              <ChevronRight size={18} />
            </motion.button>

            {/* Image */}
            <AnimatePresence mode="wait">
              <motion.div
                key={lightbox}
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: -20 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col items-center"
                onClick={(e) => e.stopPropagation()}
              >
                <img
                  src={filtered[lightbox].src}
                  alt={filtered[lightbox].title}
                  className="max-w-[90vw] max-h-[75vh] object-contain rounded-lg"
                />
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="mt-8 text-center"
                >
                  <h3 className="font-display text-2xl md:text-3xl text-foreground">{filtered[lightbox].title}</h3>
                  <p className="font-body text-[10px] tracking-[0.3em] uppercase text-primary mt-2">{filtered[lightbox].category}</p>
                  <p className="font-body text-xs text-muted-foreground mt-3">{lightbox + 1} / {filtered.length}</p>
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default PortfolioGallery;
