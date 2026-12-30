import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, X, ChevronLeft, ChevronRight } from "lucide-react";
import {
  getPortfolioItems,
  portfolioCategories,
  PORTFOLIO_UPDATED_EVENT,
  PortfolioItem,
} from "@/data/portfolio";

const categories = portfolioCategories;

const Portfolio = () => {
  const navigate = useNavigate();
  const [allImages, setAllImages] = useState<PortfolioItem[]>(() => getPortfolioItems());
  const [activeFilter, setActiveFilter] = useState("All");
  const [lightbox, setLightbox] = useState<number | null>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  useEffect(() => {
    const sync = () => setAllImages(getPortfolioItems());
    window.addEventListener(PORTFOLIO_UPDATED_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(PORTFOLIO_UPDATED_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const filtered = activeFilter === "All" ? allImages : allImages.filter((i) => i.category === activeFilter);

  const navigateLightbox = (dir: number) => {
    if (lightbox === null) return;
    const next = (lightbox + dir + filtered.length) % filtered.length;
    setLightbox(next);
  };

  return (
    <main className="bg-background min-h-screen pt-32 pb-24 px-6 lg:px-12 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/[0.03] rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-primary/[0.02] rounded-full blur-[100px] translate-y-1/2 -translate-x-1/3 pointer-events-none" />

      <div className="container mx-auto max-w-7xl">
        {/* Header and Back Button */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.button
              onClick={() => navigate("/")}
              whileHover={{ x: -5 }}
              className="flex items-center gap-2 text-primary hover:text-primary/80 transition-colors mb-8 group"
            >
              <ArrowLeft size={16} />
              <span className="font-body text-xs tracking-widest uppercase">Back to Home</span>
            </motion.button>
            <h1 className="font-display text-5xl md:text-7xl font-semibold text-foreground">
              Full <span className="italic text-gradient-gold">Portfolio</span>
            </h1>
            <p className="font-body text-muted-foreground mt-6 max-w-xl text-lg leading-relaxed">
              Explore the complete collection of our visual stories, from intimate portraits to sweeping Traditionals.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="flex flex-wrap gap-2"
          >
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`font-body text-[10px] tracking-[0.25em] uppercase px-6 py-3 rounded-full border transition-all duration-500 ${
                  activeFilter === cat
                    ? "bg-primary border-primary text-primary-foreground"
                    : "border-border text-muted-foreground hover:border-primary/50 hover:text-foreground"
                }`}
              >
                {cat}
              </button>
            ))}
          </motion.div>
        </div>

        {/* Masonry Grid */}
        <motion.div layout className="columns-2 lg:columns-3 gap-3 sm:gap-6 space-y-3 sm:space-y-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((image, index) => (
              <motion.div
                key={image.title}
                layout
                initial={{ opacity: 0, scale: 0.9, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="group relative overflow-hidden rounded-xl cursor-pointer break-inside-avoid shadow-2xl shadow-black/20"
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
                      scale: hoveredIndex === index ? 1.08 : 1,
                      filter: hoveredIndex === index ? "brightness(0.5)" : "brightness(1)",
                    }}
                    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                  />
                </div>

                <div className="absolute inset-0 flex flex-col justify-end p-8 pointer-events-none">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={hoveredIndex === index ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                    transition={{ duration: 0.4 }}
                  >
                    <span className="font-body text-[9px] tracking-[0.4em] uppercase text-primary border border-primary/30 px-3 py-1.5 rounded-full bg-background/40 backdrop-blur-md inline-block mb-4">
                      {image.category}
                    </span>
                    <h3 className="font-display text-3xl font-medium text-foreground">{image.title}</h3>
                  </motion.div>
                </div>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={hoveredIndex === index ? { opacity: 1 } : { opacity: 0 }}
                  className="absolute top-8 right-8 w-12 h-12 rounded-full bg-primary/20 backdrop-blur-md flex items-center justify-center border border-white/10"
                >
                  <ArrowUpRight size={20} className="text-primary" />
                </motion.div>
              </motion.div>
            ))}
          </AnimatePresence>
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
            className="fixed inset-0 z-50 bg-background/98 backdrop-blur-3xl flex items-center justify-center p-4"
            onClick={() => setLightbox(null)}
          >
            <motion.button
              initial={{ opacity: 0, rotate: -90 }}
              animate={{ opacity: 1, rotate: 0 }}
              className="absolute top-8 right-8 w-14 h-14 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary transition-colors z-50 bg-background/50 backdrop-blur-md"
              onClick={() => setLightbox(null)}
            >
              <X size={24} />
            </motion.button>

            <button
              className="absolute left-4 md:left-12 w-14 h-14 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary transition-colors z-10 bg-background/50 backdrop-blur-md"
              onClick={(e) => { e.stopPropagation(); navigateLightbox(-1); }}
            >
              <ChevronLeft size={24} />
            </button>
            <button
              className="absolute right-4 md:right-12 w-14 h-14 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary transition-colors z-10 bg-background/50 backdrop-blur-md"
              onClick={(e) => { e.stopPropagation(); navigateLightbox(1); }}
            >
              <ChevronRight size={24} />
            </button>

            <AnimatePresence mode="wait">
              <motion.div
                key={lightbox}
                initial={{ opacity: 0, scale: 0.9, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: -30 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col items-center max-w-5xl"
                onClick={(e) => e.stopPropagation()}
              >
                <img
                  src={filtered[lightbox].src}
                  alt={filtered[lightbox].title}
                  className="max-h-[75vh] object-contain rounded-xl shadow-[0_0_100px_rgba(var(--primary-rgb),0.1)]"
                />
                <div className="mt-12 text-center">
                  <h3 className="font-display text-3xl md:text-5xl text-foreground mb-4">{filtered[lightbox].title}</h3>
                  <div className="flex items-center justify-center gap-4">
                    <span className="font-body text-xs tracking-[0.4em] uppercase text-primary italic">{filtered[lightbox].category}</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-border" />
                    <span className="font-body text-xs text-muted-foreground tracking-widest">{lightbox + 1} of {filtered.length}</span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
};

export default Portfolio;
