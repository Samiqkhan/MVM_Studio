import { motion } from "framer-motion";
import { Instagram, Twitter, Youtube, Linkedin } from "lucide-react";

const socials = [
  { icon: Instagram, label: "Instagram", href: "#" },
  { icon: Twitter, label: "Twitter", href: "#" },
  { icon: Youtube, label: "YouTube", href: "#" },
  { icon: Linkedin, label: "LinkedIn", href: "#" },
];

const Footer = () => {
  return (
    <footer className="relative py-16 px-6 border-t border-border/50">
      {/* Top line accent */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-[1px] bg-gradient-to-r from-transparent via-primary/40 to-transparent" />

      <div className="container mx-auto">
        <div className="flex flex-col items-center gap-10">
          {/* Logo */}
          <motion.a
            href="#home"
            className="font-display text-3xl font-semibold tracking-[0.2em] text-gradient-gold"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 400 }}
          >
            MVM Studio
          </motion.a>

          {/* Social links */}
          <div className="flex items-center gap-4">
            {socials.map((social) => (
              <motion.a
                key={social.label}
                href={social.href}
                aria-label={social.label}
                whileHover={{ scale: 1.15, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/40 transition-colors duration-300"
              >
                <social.icon size={16} />
              </motion.a>
            ))}
          </div>

          {/* Copyright */}
          <div className="text-center space-y-2">
            <p className="font-body text-[10px] tracking-[0.3em] uppercase text-muted-foreground">
              © {new Date().getFullYear()} MVM Studio Photography
            </p>
            <p className="font-body text-[10px] text-muted-foreground/50">
              Crafted with passion & precision
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
