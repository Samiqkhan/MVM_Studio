import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useRef, useEffect, useState } from "react";
import { getHeroSlides, HERO_SLIDES_UPDATED_EVENT } from "@/data/heroSlides";

const FloatingParticle = ({ delay, x, y, size }: { delay: number; x: string; y: string; size: number }) => (
  <motion.div
    className="absolute rounded-full bg-primary/20"
    style={{ left: x, top: y, width: size, height: size }}
    animate={{
      y: [0, -30, 0],
      opacity: [0, 0.6, 0],
      scale: [0.5, 1, 0.5],
    }}
    transition={{
      duration: 4 + Math.random() * 3,
      delay,
      repeat: Infinity,
      ease: "easeInOut",
    }}
  />
);

const particles = Array.from({ length: 20 }, (_, i) => ({
  delay: i * 0.3,
  x: `${Math.random() * 100}%`,
  y: `${Math.random() * 100}%`,
  size: 2 + Math.random() * 4,
}));

const SplitText = ({ text, className, delay = 0 }: { text: string; className?: string; delay?: number }) => (
  <span className={className}>
    {text.split("").map((char, i) => (
      <motion.span
        key={i}
        initial={{ opacity: 0, y: 80, rotateX: -90 }}
        animate={{ opacity: 1, y: 0, rotateX: 0 }}
        transition={{
          delay: delay + i * 0.04,
          duration: 0.8,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="inline-block"
        style={{ transformOrigin: "bottom" }}
      >
        {char === " " ? "\u00A0" : char}
      </motion.span>
    ))}
  </span>
);

const HeroSection = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.2]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const contentY = useTransform(scrollYProgress, [0, 0.5], [0, -100]);

  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [slides, setSlides] = useState<string[]>(() => getHeroSlides());
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const syncSlides = () => setSlides(getHeroSlides());
    window.addEventListener(HERO_SLIDES_UPDATED_EVENT, syncSlides);
    window.addEventListener("storage", syncSlides);
    return () => {
      window.removeEventListener(HERO_SLIDES_UPDATED_EVENT, syncSlides);
      window.removeEventListener("storage", syncSlides);
    };
  }, []);

  useEffect(() => {
    if (slides.length <= 1) return;
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 4500);
    return () => clearInterval(interval);
  }, [slides.length]);

  useEffect(() => {
    const handleMouse = (e: MouseEvent) => {
      setMousePos({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      });
    };
    window.addEventListener("mousemove", handleMouse);
    return () => window.removeEventListener("mousemove", handleMouse);
  }, []);

  return (
    <section id="home" ref={containerRef} className="relative h-screen overflow-hidden">
      {/* Parallax Auto-Swiping Background */}
      <motion.div className="absolute inset-0" style={{ y: bgY, scale: bgScale }}>
        <AnimatePresence initial={false} mode="sync">
          <motion.img
            key={`${activeSlide}-${slides[activeSlide]}`}
            src={slides[activeSlide]}
            alt={`Hero background slide ${activeSlide + 1}`}
            width={1920}
            height={1080}
            className="absolute inset-0 w-full h-full object-cover"
            style={{ x: mousePos.x * 0.5, y: mousePos.y * 0.5 }}
            initial={{ opacity: 0, x: "8%", scale: 1.08 }}
            animate={{ opacity: 1, x: "0%", scale: 1 }}
            exit={{ opacity: 0, x: "-8%", scale: 1.02 }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/20 to-background" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/40 via-transparent to-background/40" />
      </motion.div>

      {/* Slide Indicators */}
      <div className="absolute bottom-24 md:bottom-8 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
        {slides.map((_, idx) => (
          <button
            key={idx}
            type="button"
            aria-label={`Show hero slide ${idx + 1}`}
            onClick={() => setActiveSlide(idx)}
            className={`h-1.5 rounded-full transition-all duration-500 ${
              idx === activeSlide
                ? "w-8 bg-primary"
                : "w-2 bg-white/30 hover:bg-white/60"
            }`}
          />
        ))}
      </div>

      {/* Floating Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {particles.map((p, i) => (
          <FloatingParticle key={i} {...p} />
        ))}
      </div>

      {/* Animated grid lines */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03]">
        <div className="w-full h-full" style={{
          backgroundImage: "linear-gradient(hsl(var(--primary)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--primary)) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }} />
      </div>

      {/* Cinematic bars */}
      <motion.div
        initial={{ scaleX: 1 }}
        animate={{ scaleX: 0 }}
        transition={{ delay: 0.5, duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 bg-background z-20 origin-left"
      />

      {/* Content */}
      <motion.div
        style={{ opacity: contentOpacity, y: contentY }}
        className="relative z-10 h-full flex flex-col items-center justify-center px-6 text-center"
      >
        {/* Decorative ring */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 1.8, duration: 1.5 }}
          className="absolute w-[500px] h-[500px] md:w-[700px] md:h-[700px] rounded-full border border-primary/10"
        />
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 2, duration: 1.5 }}
          className="absolute w-[600px] h-[600px] md:w-[850px] md:h-[850px] rounded-full border border-primary/5"
          style={{ rotate: 45 }}
        />

        <motion.div
          initial={{ width: 0 }}
          animate={{ width: 60 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="h-[1px] bg-primary mb-8"
        />

        <motion.p
          initial={{ opacity: 0, letterSpacing: "0.1em" }}
          animate={{ opacity: 1, letterSpacing: "0.4em" }}
          transition={{ delay: 1, duration: 1.2 }}
          className="font-body text-xs md:text-sm uppercase text-primary mb-8"
        >
          Visual Storytelling
        </motion.p>

        <h1 className="font-display text-4xl sm:text-6xl md:text-7xl lg:text-[6.5rem] font-semibold leading-[0.95] sm:leading-[0.9] tracking-tight">
          <SplitText text="Capturing" className="text-foreground block" delay={1.2} />
          <SplitText text="Moments" className="text-gradient-gold italic block my-2 md:my-4" delay={1.6} />
          <SplitText text="in Light" className="text-foreground block" delay={2} />
        </h1>

        <motion.div
          initial={{ width: 0 }}
          animate={{ width: 120 }}
          transition={{ delay: 2.6, duration: 1 }}
          className="h-[1px] bg-gradient-to-r from-transparent via-primary to-transparent mt-10"
        />

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.8, duration: 1 }}
          className="font-body text-muted-foreground text-base md:text-lg max-w-lg mt-8 leading-relaxed"
        >
          Where shadows meet light, stories come alive through the lens.
        </motion.p>

        <motion.a
          href="#portfolio"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3.2, duration: 1 }}
          className="mt-14 group flex flex-col items-center gap-3 text-primary hover:text-foreground transition-colors cursor-pointer"
        >
          <motion.span
            className="font-body text-[10px] tracking-[0.4em] uppercase"
            whileHover={{ letterSpacing: "0.6em" }}
            transition={{ duration: 0.3 }}
          >
            Explore Work
          </motion.span>
          <motion.div
            className="w-[1px] h-12 bg-gradient-to-b from-primary to-transparent"
            animate={{ scaleY: [1, 0.5, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <ChevronDown size={16} />
          </motion.div>
        </motion.a>
      </motion.div>

      {/* Side text decorations */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.3 }}
        transition={{ delay: 3, duration: 1 }}
        className="absolute left-6 top-1/2 -translate-y-1/2 hidden lg:block"
      >
        <p className="font-body text-[10px] tracking-[0.3em] uppercase text-muted-foreground [writing-mode:vertical-lr] rotate-180">
          Photography Portfolio — 2026
        </p>
      </motion.div>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.3 }}
        transition={{ delay: 3, duration: 1 }}
        className="absolute right-6 top-1/2 -translate-y-1/2 hidden lg:block"
      >
        <p className="font-body text-[10px] tracking-[0.3em] uppercase text-muted-foreground [writing-mode:vertical-lr]">
          Scroll to Discover
        </p>
      </motion.div>
    </section>
  );
};

export default HeroSection;
