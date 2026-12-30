import { motion, useInView, useMotionValue, useTransform, animate } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Camera, Award, Globe, Aperture, Focus, Sparkles } from "lucide-react";

const stats = [
  { icon: Camera, value: 500, suffix: "+", label: "Photos" },
  { icon: Award, value: 40, suffix: "", label: "events" },
];

const skills = [
  { icon: Aperture, label: "Portrait", level: 99 },
  { icon: Focus, label: "Traditional", level: 95 },
  { icon: Sparkles, label: "Editorial", level: 90 },
];

const Counter = ({ target, suffix, inView }: { target: number; suffix: string; inView: boolean }) => {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const duration = 2000;
    const start = Date.now();
    const timer = setInterval(() => {
      const elapsed = Date.now() - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress >= 1) clearInterval(timer);
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target]);
  return <>{count}{suffix}</>;
};

const AboutSection = () => {
  const navigate = useNavigate();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="about" className="py-20 sm:py-28 lg:py-32 px-4 sm:px-6 lg:px-12 relative overflow-hidden" ref={ref}>
      {/* Background accent */}
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-primary/[0.02] rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />

      <div className="container mx-auto max-w-6xl">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ width: 0 }}
            animate={isInView ? { width: 40 } : {}}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="h-[1px] bg-primary mx-auto mb-6"
          />
          <p className="font-body text-xs tracking-[0.5em] uppercase text-primary mb-5">About</p>
          <h2 className="font-display text-4xl md:text-6xl font-semibold text-foreground">
            MVM Studio <span className="italic text-gradient-gold">Photography</span>
          </h2>
          <p className="font-body text-xs tracking-[0.3em] uppercase text-muted-foreground mt-4">
            Founded by <span className="text-primary font-medium">Santhosh V</span>
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-16 items-start">
          {/* Left - Bio (3 cols) */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-3 space-y-8"
          >
            <div className="space-y-5 font-body text-muted-foreground leading-[1.8] text-[15px]">
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.4, duration: 0.6 }}
              >
                Welcome to <span className="text-foreground font-medium">MVM Studio Photography</span>! Founded by <span className="text-foreground font-medium">Santhosh V</span>, a passionate MBA student with a vision to transform moments into timeless memories through the art of photography.
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.6, duration: 0.6 }}
              >
                Combining business acumen with creative flair, MVM Studio Photography delivers unforgettable experiences across weddings, portraits, events, and commercial shoots — turning your vision into reality.
              </motion.p>
            </div>

            {/* Skill bars */}
            <div className="space-y-5 pt-4">
              {skills.map((skill, i) => (
                <motion.div
                  key={skill.label}
                  initial={{ opacity: 0, x: -30 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.7 + i * 0.15, duration: 0.6 }}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <skill.icon size={14} className="text-primary" />
                      <span className="font-body text-xs tracking-[0.2em] uppercase text-foreground">{skill.label}</span>
                    </div>
                    <span className="font-body text-xs text-primary">{skill.level}%</span>
                  </div>
                  <div className="h-[2px] bg-secondary rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={isInView ? { width: `${skill.level}%` } : {}}
                      transition={{ delay: 0.9 + i * 0.15, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                      className="h-full bg-gradient-to-r from-primary to-primary/60 rounded-full"
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right - Stats (2 cols) */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="lg:col-span-2 grid grid-cols-2 lg:grid-cols-1 gap-3.5 sm:gap-5"
          >
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 40, rotateX: -15 }}
                animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
                transition={{ delay: 0.5 + i * 0.15, duration: 0.7 }}
                whileHover={{ scale: 1.03, y: -4 }}
                className="group relative p-4 sm:p-8 rounded-xl bg-gradient-card border border-border hover:border-primary/30 transition-all duration-500 overflow-hidden"
              >
                {/* Glow effect on hover */}
                <div className="absolute inset-0 bg-primary/[0.03] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="relative flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-6">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-500">
                    <stat.icon size={18} className="text-primary sm:w-5 sm:h-5" />
                  </div>
                  <div>
                    <div className="font-display text-2xl sm:text-4xl font-semibold text-foreground">
                      <Counter target={stat.value} suffix={stat.suffix} inView={isInView} />
                    </div>
                    <div className="font-body text-[10px] tracking-[0.25em] sm:tracking-[0.3em] uppercase text-muted-foreground mt-1">{stat.label}</div>
                  </div>
                </div>
              </motion.div>
            ))}

            {/* CTAs */}
            <div className="col-span-2 lg:col-span-1 flex flex-col sm:flex-row gap-4 pt-2 sm:pt-4">
              <motion.button
                onClick={() => navigate("/about")}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 1, duration: 0.6 }}
                whileHover={{ scale: 1.02, x: 5 }}
                whileTap={{ scale: 0.98 }}
                className="flex-1 text-center py-4 rounded-xl bg-primary text-primary-foreground font-body text-xs tracking-[0.25em] uppercase hover:bg-primary/90 transition-all duration-500 shadow-lg shadow-primary/10"
              >
                View My Journey
              </motion.button>
              
              <motion.a
                href="#contact"
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 1.1, duration: 0.6 }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex-1 text-center py-4 rounded-xl border border-primary/30 font-body text-xs tracking-[0.25em] uppercase text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-500"
              >
                Let's Work Together
              </motion.a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
