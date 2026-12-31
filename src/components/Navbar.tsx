import { useState, useEffect } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import { Menu, X, Home, Images, Sparkles, Mail } from "lucide-react";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

const mobileDockItems = [
  { label: "Home", href: "#home", icon: Home },
  { label: "Portfolio", href: "#portfolio", icon: Images },
  { label: "Services", href: "#services", icon: Sparkles },
  { label: "Contact", href: "#contact", icon: Mail },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      const sections = navItems.map((item) => item.href.slice(1));
      for (const section of sections.reverse()) {
        const el = document.getElementById(section);
        if (el && el.getBoundingClientRect().top <= 150) {
          setActiveSection(section);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
          scrolled
            ? "bg-background/80 backdrop-blur-2xl border-b border-primary/10"
            : "bg-transparent"
        }`}
      >
        {/* Scroll progress bar */}
        <motion.div
          style={{ scaleX, transformOrigin: "left" }}
          className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-primary via-primary/80 to-primary"
        />

        <div className="container mx-auto px-6 lg:px-12 flex items-center justify-between h-20">
          <motion.a
            href="#home"
            className="font-display text-2xl font-semibold tracking-[0.15em] text-gradient-gold relative"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 400 }}
          >
            MVM Studio
            <motion.span
              className="absolute -bottom-1 left-0 h-[1px] bg-primary"
              initial={{ width: "0%" }}
              whileHover={{ width: "100%" }}
              transition={{ duration: 0.3 }}
            />
          </motion.a>

          {/* Desktop */}
          <div className="hidden md:flex items-center gap-10">
            {navItems.map((item, i) => (
              <motion.a
                key={item.label}
                href={item.href}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + i * 0.1, duration: 0.6 }}
                className="relative font-body text-xs tracking-[0.25em] uppercase transition-colors duration-300 group"
              >
                <span
                  className={
                    activeSection === item.href.slice(1)
                      ? "text-primary"
                      : "text-muted-foreground group-hover:text-foreground"
                  }
                >
                  {item.label}
                </span>
                <motion.span
                  className="absolute -bottom-2 left-0 right-0 h-[1px] bg-primary"
                  initial={{ scaleX: 0 }}
                  animate={{
                    scaleX: activeSection === item.href.slice(1) ? 1 : 0,
                  }}
                  whileHover={{ scaleX: 1 }}
                  transition={{ duration: 0.3 }}
                  style={{ transformOrigin: "left" }}
                />
              </motion.a>
            ))}
          </div>

          {/* Mobile toggle */}
          <motion.button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden text-foreground relative w-10 h-10 flex items-center justify-center"
            whileTap={{ scale: 0.9 }}
          >
            <AnimatePresence mode="wait">
              {mobileOpen ? (
                <motion.div
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <X size={22} />
                </motion.div>
              ) : (
                <motion.div
                  key="menu"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <Menu size={22} />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>
        </div>
      </motion.nav>

      {/* Fullscreen mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ clipPath: "circle(0% at calc(100% - 40px) 40px)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 40px) 40px)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 40px) 40px)" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 bg-background/98 backdrop-blur-3xl md:hidden flex flex-col items-center justify-center px-6 pb-20"
          >
            <div className="flex flex-col items-center gap-7">
              {navItems.map((item, i) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + i * 0.08, duration: 0.5 }}
                  className={`font-display text-3xl font-medium transition-colors ${
                    activeSection === item.href.slice(1)
                      ? "text-primary italic"
                      : "text-foreground hover:text-primary"
                  }`}
                >
                  {item.label}
                </motion.a>
              ))}
              <motion.a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.55, duration: 0.5 }}
                className="mt-4 px-7 py-3 rounded-full bg-primary text-black font-body text-xs uppercase tracking-[0.2em] font-semibold"
              >
                Book a Shoot
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Floating Bottom Navigation Dock */}
      <nav
        aria-label="Mobile quick navigation"
        className="md:hidden fixed bottom-3 left-4 right-4 z-40"
      >
        <div className="bg-background/85 backdrop-blur-2xl border border-primary/20 rounded-2xl px-2 py-1.5 shadow-2xl shadow-black/60 grid grid-cols-4 gap-1">
          {mobileDockItems.map((item) => {
            const isActive = activeSection === item.href.slice(1);
            const Icon = item.icon;
            return (
              <a
                key={item.label}
                href={item.href}
                className={`flex flex-col items-center justify-center gap-1 py-2 rounded-xl transition-all duration-300 ${
                  isActive
                    ? "bg-primary/15 text-primary"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Icon size={16} />
                <span className="font-body text-[9px] uppercase tracking-[0.14em] font-medium">
                  {item.label}
                </span>
              </a>
            );
          })}
        </div>
      </nav>
    </>
  );
};

export default Navbar;
