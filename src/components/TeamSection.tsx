import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Phone, MessageCircle } from "lucide-react";
import team1 from "../assets/team-1.png";
import team2 from "../assets/team-2.png";
import team3 from "../assets/team-3.png";

const teamMembers = [
  {
    name: "Santhosh V",
    role: "Founder & Lead Photographer",
    phone: "7094797597",
    tel: "tel:7094797597",
    whatsapp: "https://wa.me/917094797597",
    image: team1,
  },
  {
    name: "Dinesh",
    role: "Cinematographer & Drone Operator",
    phone: "+91 90478 53566",
    tel: "tel:+919047853566",
    whatsapp: "https://wa.me/919047853566",
    image: team3,
  },
  {
    name: "Manikandan",
    role: "Photographer & Creative Support",
    phone: "+91 77088 64298",
    tel: "tel:+917708864298",
    whatsapp: "https://wa.me/917708864298",
    image: team2,
  },
];

const TeamSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="team" className="py-24 sm:py-32 px-4 sm:px-6 lg:px-12 relative overflow-hidden" ref={ref}>
      {/* Background accent */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-primary/[0.03] rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-primary/[0.02] rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

      <div className="container mx-auto max-w-6xl">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16 sm:mb-20"
        >
          <motion.div
            initial={{ width: 0 }}
            animate={isInView ? { width: 40 } : {}}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="h-[1px] bg-primary mx-auto mb-6"
          />
          <p className="font-body text-xs tracking-[0.5em] uppercase text-primary mb-5">The Visionaries</p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-6xl font-semibold text-foreground">
            Meet Our <span className="italic text-gradient-gold">Creative Team</span>
          </h2>
          <p className="mt-6 font-body text-muted-foreground max-w-2xl mx-auto leading-relaxed text-sm sm:text-base">
            Our team is composed of passionate storytellers and visual artists dedicated to capturing the essence of every moment.
          </p>
        </motion.div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {teamMembers.map((member, i) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 + i * 0.15, duration: 0.8 }}
              whileHover={{ y: -10 }}
              className="group relative"
            >
              {/* Image Container */}
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden mb-5 shadow-xl shadow-black/5">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />

                {/* Overlay with Direct Contact */}
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                  <div className="flex gap-4 translate-y-6 group-hover:translate-y-0 transition-transform duration-500">
                    <a
                      href={member.tel}
                      aria-label={`Call ${member.name}`}
                      className="w-11 h-11 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-primary hover:text-black transition-colors duration-300"
                    >
                      <Phone size={18} />
                    </a>
                    <a
                      href={member.whatsapp}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`WhatsApp ${member.name}`}
                      className="w-11 h-11 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-emerald-500 hover:text-black transition-colors duration-300"
                    >
                      <MessageCircle size={18} />
                    </a>
                  </div>
                </div>
              </div>

              {/* Info Column */}
              <div className="text-center sm:text-left">
                <h3 className="font-display text-2xl font-semibold text-foreground">{member.name}</h3>
                <p className="font-body text-xs tracking-[0.2em] uppercase text-primary mt-1">{member.role}</p>
                <div className="flex items-center justify-center sm:justify-start gap-4 mt-3">
                  <a
                    href={member.tel}
                    className="inline-flex items-center gap-1.5 font-body text-xs text-muted-foreground hover:text-primary transition-colors"
                  >
                    <Phone size={12} className="text-primary" />
                    {member.phone}
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamSection;
