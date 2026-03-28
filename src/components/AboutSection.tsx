import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Camera, Award, Globe } from "lucide-react";

const stats = [
  { icon: Camera, value: "500+", label: "Projects" },
  { icon: Award, value: "12", label: "Awards" },
  { icon: Globe, value: "30+", label: "Countries" },
];

const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-32 px-6 lg:px-12" ref={ref}>
      <div className="container mx-auto max-w-5xl">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <p className="font-body text-sm tracking-[0.4em] uppercase text-primary mb-4">About</p>
            <h2 className="font-display text-4xl md:text-5xl font-semibold text-foreground mb-8">
              The Art of <span className="italic text-gradient-gold">Seeing</span>
            </h2>
            <div className="space-y-5 font-body text-muted-foreground leading-relaxed">
              <p>
                With over a decade behind the lens, I've dedicated my craft to finding extraordinary beauty in ordinary moments. Every frame is a deliberate composition of light, shadow, and emotion.
              </p>
              <p>
                From the bustling streets of Tokyo to the silent fjords of Norway, my work spans continents and genres — united by a commitment to authentic visual storytelling.
              </p>
            </div>
          </motion.div>

          {/* Right - Stats */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="grid grid-cols-3 gap-6"
          >
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.4 + i * 0.15, duration: 0.6 }}
                className="text-center p-6 bg-gradient-card rounded-sm border-glow"
              >
                <stat.icon size={24} className="mx-auto text-primary mb-4" />
                <div className="font-display text-3xl font-semibold text-foreground">{stat.value}</div>
                <div className="font-body text-xs tracking-[0.2em] uppercase text-muted-foreground mt-2">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
