import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Eye } from "lucide-react";

import portfolio1 from "@/assets/portfolio-1.jpg";
import portfolio2 from "@/assets/portfolio-2.jpg";
import portfolio3 from "@/assets/portfolio-3.jpg";
import portfolio4 from "@/assets/portfolio-4.jpg";
import portfolio5 from "@/assets/portfolio-5.jpg";
import portfolio6 from "@/assets/portfolio-6.jpg";

const images = [
  { src: portfolio1, title: "Portraits", category: "Portrait", aspect: "aspect-[3/4]" },
  { src: portfolio2, title: "Urban Night", category: "Street", aspect: "aspect-[4/3]" },
  { src: portfolio3, title: "Coastal Light", category: "Landscape", aspect: "aspect-[4/3]" },
  { src: portfolio4, title: "Geometry", category: "Architecture", aspect: "aspect-[3/4]" },
  { src: portfolio5, title: "The Craftsman", category: "Documentary", aspect: "aspect-[4/3]" },
  { src: portfolio6, title: "Editorial", category: "Fashion", aspect: "aspect-[3/4]" },
];

const categories = ["All", "Portrait", "Street", "Landscape", "Architecture", "Documentary", "Fashion"];

const PortfolioGallery = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeFilter, setActiveFilter] = useState("All");
  const [lightbox, setLightbox] = useState<number | null>(null);

  const filtered = activeFilter === "All" ? images : images.filter((i) => i.category === activeFilter);

  return (
    <section id="portfolio" className="py-32 px-6 lg:px-12 bg-gradient-dark" ref={ref}>
      <div className="container mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="font-body text-sm tracking-[0.4em] uppercase text-primary mb-4">Portfolio</p>
          <h2 className="font-display text-4xl md:text-6xl font-semibold text-foreground">
            Selected <span className="italic text-gradient-gold">Works</span>
          </h2>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="flex flex-wrap justify-center gap-4 mb-16"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`font-body text-xs tracking-[0.2em] uppercase px-5 py-2.5 rounded-sm transition-all duration-300 ${
                activeFilter === cat
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-muted-foreground hover:text-foreground hover:bg-muted"
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Masonry Grid */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-5 space-y-5">
          {filtered.map((image, index) => (
            <motion.div
              key={image.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 * index, duration: 0.7 }}
              className="group relative overflow-hidden rounded-sm cursor-pointer break-inside-avoid"
              onClick={() => setLightbox(index)}
            >
              <div className={`${image.aspect} overflow-hidden`}>
                <img
                  src={image.src}
                  alt={image.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-background/0 group-hover:bg-background/70 transition-all duration-500 flex items-center justify-center">
                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-500 text-center">
                  <motion.div className="mb-3 flex justify-center">
                    <Eye size={28} className="text-primary" />
                  </motion.div>
                  <h3 className="font-display text-xl font-medium text-foreground">{image.title}</h3>
                  <p className="font-body text-xs tracking-[0.2em] uppercase text-primary mt-1">{image.category}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-background/95 backdrop-blur-xl flex items-center justify-center p-6 cursor-pointer"
          onClick={() => setLightbox(null)}
        >
          <motion.img
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            src={filtered[lightbox].src}
            alt={filtered[lightbox].title}
            className="max-w-full max-h-[85vh] object-contain rounded-sm"
          />
          <div className="absolute bottom-10 text-center">
            <h3 className="font-display text-2xl text-foreground">{filtered[lightbox].title}</h3>
            <p className="font-body text-xs tracking-[0.2em] uppercase text-primary mt-1">{filtered[lightbox].category}</p>
          </div>
        </motion.div>
      )}
    </section>
  );
};

export default PortfolioGallery;
