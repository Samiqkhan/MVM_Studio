import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Quote, Camera, Sparkles, Heart, Award } from "lucide-react";
import TeamSection from "@/components/TeamSection";
import heroImg from "@/assets/hero-bg.jpg";

const journeySections = [
  {
    title: "The Founder",
    subtitle: "Santhosh V — MBA Student & Visual Storyteller",
    content:
      "Meet Santhosh V, a passionate MBA student with a vision to transform moments into timeless memories through the art of photography. With a keen eye for detail and a commitment to excellence, Santhosh aspires to establish himself as a leading name in the world of photography.",
    icon: Award,
  },
  {
    title: "The Journey",
    subtitle: "From Freelancer to Signature Style",
    content:
      "Driven by his love for capturing life's beautiful moments, Santhosh embarked on his photography journey as a freelancer, honing his skills and cultivating his unique style. Through his lens, he seeks to encapsulate the essence of each moment — whether it's a joyful celebration, a tender embrace, or a captivating landscape.",
    icon: Camera,
  },
  {
    title: "The Approach",
    subtitle: "Business Acumen Meets Creative Flair",
    content:
      "Combining his business acumen from his MBA studies with his creative flair, Santhosh is dedicated to providing unparalleled photography services that exceed expectations. His goal is not only to deliver stunning photographs but also to create an unforgettable experience for his clients.",
    icon: Sparkles,
  },
  {
    title: "Our Promise",
    subtitle: "Weddings, Portraits, Events & Commercial",
    content:
      "With a portfolio that showcases versatility and artistry, MVM Studio Photography offers a range of services including weddings, portraits, events, and commercial photography. Whether it's capturing the magic of your special day or elevating your brand's image, we are committed to turning your vision into reality.",
    icon: Heart,
  },
];

const About = () => {
  const navigate = useNavigate();

  return (
    <main className="bg-background min-h-screen relative overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <motion.div
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.4 }}
          transition={{ duration: 1.5 }}
          className="absolute inset-0"
        >
          <img src={heroImg} alt="MVM Studio Photography" className="w-full h-full object-cover filter grayscale" />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-background/60 to-background" />

        <div className="container mx-auto px-6 relative z-10 text-center">
          <motion.button
            onClick={() => navigate("/")}
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors mb-8 group"
          >
            <ArrowLeft size={16} />
            <span className="font-body text-xs tracking-widest uppercase">Back to Home</span>
          </motion.button>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="font-display text-4xl sm:text-6xl md:text-7xl font-semibold text-foreground mb-6"
          >
            Welcome to <span className="italic text-gradient-gold">MVM Studio</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="font-body text-sm sm:text-lg text-muted-foreground tracking-[0.25em] sm:tracking-[0.3em] uppercase"
          >
            Founder: Santhosh V
          </motion.p>
        </div>
      </section>

      {/* Narrative Section */}
      <section className="py-20 sm:py-24 px-6 lg:px-12 relative">
        <div className="container mx-auto max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="mb-24 sm:mb-32 text-center"
          >
            <Quote className="text-primary/20 mx-auto mb-8 sm:mb-10" size={56} />
            <h2 className="font-display text-2xl sm:text-3xl md:text-5xl font-medium leading-[1.4] text-foreground italic">
              "Let MVM Studio Photography be your trusted partner in capturing life's most precious moments."
            </h2>
            <div className="h-[1px] bg-primary/30 w-24 mx-auto mt-10 sm:mt-12" />
          </motion.div>

          {/* Timeline-style Journey */}
          <div className="space-y-20 sm:space-y-28">
            {journeySections.map((section, i) => (
              <motion.div
                key={section.title}
                initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.15 }}
                viewport={{ once: true, margin: "-100px" }}
                className={`flex flex-col md:flex-row items-center gap-8 sm:gap-12 ${
                  i % 2 !== 0 ? "md:flex-row-reverse" : ""
                }`}
              >
                <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center shrink-0 border border-primary/20">
                  <section.icon size={32} className="text-primary" />
                </div>
                <div className={`text-center ${i % 2 === 0 ? "md:text-left" : "md:text-right"}`}>
                  <h3 className="font-display text-3xl sm:text-4xl font-semibold text-foreground mb-2">
                    {section.title}
                  </h3>
                  <p className="font-body text-xs tracking-[0.25em] uppercase text-primary mb-5">
                    {section.subtitle}
                  </p>
                  <p className="font-body text-muted-foreground text-base sm:text-lg leading-relaxed max-w-2xl mx-auto">
                    {section.content}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <div className="bg-secondary/20 py-10">
        <TeamSection />
      </div>

      {/* Footer CTA */}
      <section className="py-24 px-6 text-center border-t border-border/50">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="font-body text-xs tracking-[0.3em] uppercase text-primary mb-4">
            Experience Santhosh's Work Firsthand
          </p>
          <h3 className="font-display text-3xl sm:text-4xl font-semibold mb-6">
            Ready to bring your photographic dreams to life?
          </h3>
          <p className="font-body text-muted-foreground max-w-xl mx-auto mb-8 text-sm sm:text-base">
            Browse through our galleries to get inspired for your next photoshoot, or contact us today to discuss your celebration.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button
              onClick={() => navigate("/portfolio")}
              className="px-8 py-4 rounded-full border border-primary/40 text-primary font-body text-xs tracking-[0.25em] uppercase hover:bg-primary hover:text-primary-foreground transition-all duration-300"
            >
              Browse Galleries
            </button>
            <button
              onClick={() => {
                navigate("/");
                setTimeout(() => {
                  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
                }, 100);
              }}
              className="px-10 py-4 rounded-full bg-primary text-primary-foreground font-body text-xs tracking-[0.25em] uppercase hover:bg-primary/90 transition-all duration-300"
            >
              Contact Us Today
            </button>
          </div>
        </motion.div>
      </section>
    </main>
  );
};

export default About;
