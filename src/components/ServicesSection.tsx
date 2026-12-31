import { AnimatePresence, motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import {
  Camera,
  Video,
  Sparkles,
  Film,
  Navigation,
  Monitor,
  RotateCw,
  BookOpen,
  Tv,
  Frame,
  Eye,
  X,
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
} from "lucide-react";
import {
  SERVICE_DEFINITIONS,
  ServiceDefinition,
  getServiceImagesMap,
  SERVICE_IMAGES_UPDATED_EVENT,
  ServiceImagesMap,
} from "@/data/services";

const ICON_MAP = {
  Camera,
  Video,
  Sparkles,
  Film,
  Navigation,
  Monitor,
  RotateCw,
  BookOpen,
  Tv,
  Frame,
};

const ServicesSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [imagesMap, setImagesMap] = useState<ServiceImagesMap>(() => getServiceImagesMap());
  const [selectedService, setSelectedService] = useState<ServiceDefinition | null>(null);
  const [activeSampleIdx, setActiveSampleIdx] = useState(0);

  useEffect(() => {
    const sync = () => setImagesMap(getServiceImagesMap());
    window.addEventListener(SERVICE_IMAGES_UPDATED_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(SERVICE_IMAGES_UPDATED_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const openPreview = (service: ServiceDefinition, imgIdx = 0) => {
    setSelectedService(service);
    setActiveSampleIdx(imgIdx);
  };

  const closePreview = () => {
    setSelectedService(null);
  };

  const selectedImages = selectedService
    ? imagesMap[selectedService.id] || selectedService.defaultImages
    : [];

  return (
    <section
      id="services"
      ref={ref}
      className="py-20 sm:py-28 lg:py-32 px-4 sm:px-6 lg:px-12 bg-background relative overflow-hidden"
    >
      {/* Subtle ambient glow */}
      <div className="absolute top-1/3 left-0 w-[450px] h-[450px] bg-primary/[0.02] rounded-full blur-[120px] -translate-x-1/2 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-primary/[0.02] rounded-full blur-[120px] translate-x-1/3 pointer-events-none" />

      <div className="container mx-auto max-w-6xl relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 sm:mb-16 lg:mb-20"
        >
          <motion.div
            initial={{ width: 0 }}
            animate={isInView ? { width: 48 } : {}}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="h-[1px] bg-primary mx-auto mb-5 sm:mb-6"
          />
          <p className="font-body text-[11px] sm:text-xs tracking-[0.4em] sm:tracking-[0.5em] uppercase text-primary mb-3 sm:mb-4">
            Visual Showcase
          </p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-6xl font-semibold text-foreground">
            Our <span className="italic text-gradient-gold">Services</span>
          </h2>
          <p className="font-body text-muted-foreground mt-4 sm:mt-6 max-w-2xl mx-auto text-sm sm:text-base md:text-lg leading-relaxed">
            Explore real frames from each service — click any card or photo to preview how it looks up close.
          </p>
        </motion.div>

        {/* Services Grid with 3-Image Visual Previews */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-8">
          {SERVICE_DEFINITIONS.map((service, i) => {
            const IconComponent = ICON_MAP[service.iconName];
            const samples = imagesMap[service.id] || service.defaultImages;

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: 0.05 * i }}
                whileHover={{ y: -6 }}
                className="group relative rounded-2xl bg-gradient-card border border-border/60 hover:border-primary/40 transition-all duration-500 overflow-hidden flex flex-col justify-between"
              >
                <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10" />

                {/* 3-Image Bento Visual Preview */}
                <div className="p-3 pb-0 space-y-2">
                  {/* Primary Sample Image */}
                  <button
                    type="button"
                    onClick={() => openPreview(service, 0)}
                    className="relative w-full aspect-[16/10] rounded-xl overflow-hidden bg-black/40 block text-left"
                  >
                    <img
                      src={samples[0]}
                      alt={`${service.title} sample 1`}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                    <div className="absolute top-3 left-3 flex items-center gap-2">
                      <span className="w-8 h-8 rounded-lg bg-black/70 backdrop-blur-md border border-primary/30 flex items-center justify-center">
                        <IconComponent size={15} className="text-primary" />
                      </span>
                      <span className="px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/10 font-display text-xs text-primary">
                        {service.number}
                      </span>
                    </div>
                    <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/10 text-[10px] font-body uppercase tracking-wider text-white/90 group-hover:border-primary/50 group-hover:text-primary transition-colors">
                      <Eye size={11} />
                      3 Photos
                    </span>
                  </button>

                  {/* Two Secondary Sample Thumbnails */}
                  <div className="grid grid-cols-2 gap-2">
                    {[1, 2].map((idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => openPreview(service, idx)}
                        className="relative aspect-[16/10] rounded-lg overflow-hidden bg-black/40 block"
                      >
                        <img
                          src={samples[idx]}
                          alt={`${service.title} sample ${idx + 1}`}
                          className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-black/10 hover:bg-transparent transition-colors" />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Service Info */}
                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3
                      onClick={() => openPreview(service, 0)}
                      className="font-display text-xl font-semibold text-foreground mb-2 group-hover:text-primary transition-colors duration-300 cursor-pointer"
                    >
                      {service.title}
                    </h3>
                    <p className="font-body text-xs sm:text-sm text-muted-foreground leading-relaxed mb-4">
                      {service.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-3 border-t border-border/40">
                    <div className="flex flex-wrap gap-1.5">
                      {service.highlights.map((item) => (
                        <span
                          key={item}
                          className="font-body text-[9px] sm:text-[10px] tracking-[0.12em] uppercase px-2.5 py-1 rounded-full bg-secondary/70 text-foreground/80 border border-border/50"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={() => openPreview(service, 0)}
                      className="shrink-0 w-8 h-8 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-primary hover:bg-primary hover:text-black transition-colors"
                      title={`Preview ${service.title}`}
                    >
                      <ArrowUpRight size={14} />
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Interactive Service Visual Preview Modal */}
      <AnimatePresence>
        {selectedService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closePreview}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-end sm:items-center justify-center p-0 sm:p-4 overflow-y-auto"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 30 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl bg-[#111] border border-white/10 rounded-t-3xl sm:rounded-3xl overflow-hidden sm:my-auto max-h-[92vh] overflow-y-auto shadow-2xl"
            >
              {/* Modal Top Bar */}
              <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
                <div className="flex items-center gap-3">
                  <span className="px-2.5 py-1 rounded-full bg-primary/15 border border-primary/30 font-display text-xs text-primary">
                    {selectedService.number}
                  </span>
                  <h3 className="font-display text-xl sm:text-2xl font-semibold text-white">
                    {selectedService.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={closePreview}
                  className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-muted-foreground hover:text-white transition-colors"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Main Sample Image Viewer */}
              <div className="relative aspect-[16/9] bg-black">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={`${selectedService.id}-${activeSampleIdx}`}
                    src={selectedImages[activeSampleIdx]}
                    alt={`${selectedService.title} sample ${activeSampleIdx + 1}`}
                    initial={{ opacity: 0, scale: 1.02 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="w-full h-full object-cover"
                  />
                </AnimatePresence>

                <button
                  type="button"
                  onClick={() =>
                    setActiveSampleIdx((prev) => (prev - 1 + selectedImages.length) % selectedImages.length)
                  }
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/70 border border-white/15 flex items-center justify-center text-white hover:border-primary hover:text-primary transition-colors"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveSampleIdx((prev) => (prev + 1) % selectedImages.length)
                  }
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/70 border border-white/15 flex items-center justify-center text-white hover:border-primary hover:text-primary transition-colors"
                >
                  <ChevronRight size={18} />
                </button>

                <span className="absolute bottom-3 right-3 px-3 py-1 rounded-full bg-black/70 border border-white/10 text-[11px] font-body uppercase tracking-wider text-white/90">
                  Photo {activeSampleIdx + 1} of {selectedImages.length}
                </span>
              </div>

              {/* Bottom Details + 3 Sample Thumbnails */}
              <div className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="space-y-3 flex-1">
                  <p className="font-body text-sm text-muted-foreground leading-relaxed">
                    {selectedService.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {selectedService.highlights.map((h) => (
                      <span
                        key={h}
                        className="font-body text-[10px] tracking-[0.15em] uppercase px-3 py-1 rounded-full bg-white/5 border border-white/10 text-white/80"
                      >
                        {h}
                      </span>
                    ))}
                  </div>
                </div>

                {/* 3 Thumbnail Selectors */}
                <div className="flex items-center gap-2.5 shrink-0">
                  {selectedImages.map((img, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setActiveSampleIdx(idx)}
                      className={`w-20 aspect-[16/10] rounded-lg overflow-hidden border-2 transition-all ${
                        activeSampleIdx === idx
                          ? "border-primary scale-105"
                          : "border-white/10 opacity-60 hover:opacity-100"
                      }`}
                    >
                      <img
                        src={img}
                        alt={`Sample thumbnail ${idx + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default ServicesSection;
