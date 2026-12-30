import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Send, CheckCircle, Mail, MapPin, Phone, ArrowRight } from "lucide-react";
import { z } from "zod";
import { toast } from "sonner";
import { createLead } from "@/data/leads";

const contactSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  email: z.string().trim().email("Please enter a valid email").max(255),
  phone: z.string().trim().max(20).optional(),
  package: z.string().min(1, "Please select a package"),
  service: z.string().min(1, "Please select a category"),
  message: z.string().trim().min(1, "Message is required").max(2000),
});

type ContactForm = z.infer<typeof contactSchema>;

const packages = ["Essential", "Signature", "Elite", "Other"];
const categories = ["Portrait Session", "Wedding Photography", "Commercial / Brand", "Event Coverage", "Other"];

const contactInfo = [
  { icon: Mail, label: "Email", value: "[EMAIL_ADDRESS]" },
  { icon: MapPin, label: "Location", value: "Salem, TN" },
  { icon: Phone, label: "Phone", value: "+91 90923 85001" },
];

const FloatingInput = ({
  name, label, value, onChange, error, type = "text",
}: {
  name: string; label: string; value: string; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void; error?: string; type?: string;
}) => {
  const [focused, setFocused] = useState(false);
  const isActive = focused || value.length > 0;
  return (
    <div className="relative">
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        className={`w-full bg-transparent border-b ${error ? "border-destructive" : focused ? "border-primary" : "border-border"} px-0 py-4 font-body text-sm text-foreground focus:outline-none transition-colors duration-500`}
      />
      <motion.label
        animate={{
          y: isActive ? -24 : 0,
          scale: isActive ? 0.75 : 1,
          color: focused ? "hsl(var(--primary))" : "hsl(var(--muted-foreground))",
        }}
        transition={{ duration: 0.3 }}
        className="absolute left-0 top-4 font-body text-sm pointer-events-none origin-left"
      >
        {label}
      </motion.label>
      <motion.div
        className="absolute bottom-0 left-0 h-[1px] bg-primary"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: focused ? 1 : 0 }}
        transition={{ duration: 0.4 }}
        style={{ transformOrigin: "left" }}
      />
      {error && <p className="text-destructive text-xs mt-1.5 font-body">{error}</p>}
    </div>
  );
};

const ContactSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [form, setForm] = useState<ContactForm>({ name: "", email: "", phone: "", package: "", service: "", message: "" });
  const [errors, setErrors] = useState<Partial<Record<keyof ContactForm, string>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [focused, setFocused] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: undefined });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = contactSchema.safeParse(form);
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      result.error.errors.forEach((err) => {
        if (err.path[0]) fieldErrors[err.path[0] as string] = err.message;
      });
      setErrors(fieldErrors);
      return;
    }
    setSubmitted(true);
    
    // Save to Firebase & localStorage for Admin access
    const newLead = {
      id: crypto.randomUUID(),
      type: "Form",
      ...form,
      timestamp: new Date().toISOString(),
      status: "New"
    };
    
    createLead(newLead).catch((err) =>
      console.warn("Failed to save contact lead to Firebase:", err)
    );
    
    toast.success("Message sent! We'll get back to you soon.");
  };

  if (submitted) {
    return (
      <section id="contact" className="py-32 px-6 lg:px-12 relative" ref={ref}>
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="container mx-auto max-w-lg text-center"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-8"
          >
            <CheckCircle size={36} className="text-primary" />
          </motion.div>
          <h3 className="font-display text-4xl font-semibold text-foreground mb-4">Thank You</h3>
          <p className="font-body text-muted-foreground leading-relaxed">Your message has been received. I'll respond within 24 hours.</p>
        </motion.div>
      </section>
    );
  }

  return (
    <section id="contact" className="py-32 px-6 lg:px-12 relative overflow-hidden" ref={ref}>
      {/* Background */}
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-primary/[0.02] rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

      <div className="container mx-auto max-w-6xl">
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
          <p className="font-body text-xs tracking-[0.5em] uppercase text-primary mb-5">Get in Touch</p>
          <h2 className="font-display text-4xl md:text-6xl font-semibold text-foreground">
            Let's <span className="italic text-gradient-gold">Create</span> Together
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-16">
          {/* Left - Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="lg:col-span-2 space-y-8"
          >
            <p className="font-body text-muted-foreground text-sm leading-relaxed">
              Ready to bring your vision to life? Reach out and let's discuss your next project. Every great image starts with a conversation.
            </p>

            <div className="space-y-6 pt-4">
              {contactInfo.map((info, i) => (
                <motion.div
                  key={info.label}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.5 + i * 0.1, duration: 0.6 }}
                  className="group flex items-center gap-4"
                >
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                    <info.icon size={16} className="text-primary" />
                  </div>
                  <div>
                    <p className="font-body text-[10px] tracking-[0.2em] uppercase text-muted-foreground">{info.label}</p>
                    <p className="font-body text-sm text-foreground">{info.value}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right - Form */}
          <motion.form
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.4, duration: 0.8 }}
            onSubmit={handleSubmit}
            className="lg:col-span-3 space-y-8"
          >
            <div className="grid md:grid-cols-2 gap-8">
              <FloatingInput name="name" label="Your Name *" value={form.name} onChange={handleChange} error={errors.name} />
              <FloatingInput name="email" label="Email Address *" value={form.email} onChange={handleChange} error={errors.email} type="email" />
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <FloatingInput name="phone" label="Phone (Optional)" value={form.phone || ""} onChange={handleChange} />
              <div className="relative">
                <select
                  name="package"
                  value={form.package}
                  onChange={handleChange}
                  onFocus={() => setFocused("package")}
                  onBlur={() => setFocused(null)}
                  className={`w-full bg-transparent border-b ${errors.package ? "border-destructive" : focused === "package" ? "border-primary" : "border-border"} px-0 py-4 font-body text-sm ${form.package ? "text-foreground" : "text-muted-foreground"} focus:outline-none transition-colors duration-500 appearance-none cursor-pointer`}
                >
                  <option value="">Select Package *</option>
                  {packages.map((p) => (
                    <option key={p} value={p} className="bg-card text-foreground">{p}</option>
                  ))}
                </select>
                {errors.package && <p className="text-destructive text-xs mt-1.5 font-body">{errors.package}</p>}
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="relative">
                <select
                  name="service"
                  value={form.service}
                  onChange={handleChange}
                  onFocus={() => setFocused("service")}
                  onBlur={() => setFocused(null)}
                  className={`w-full bg-transparent border-b ${errors.service ? "border-destructive" : focused === "service" ? "border-primary" : "border-border"} px-0 py-4 font-body text-sm ${form.service ? "text-foreground" : "text-muted-foreground"} focus:outline-none transition-colors duration-500 appearance-none cursor-pointer`}
                >
                  <option value="">Select Category *</option>
                  {categories.map((c) => (
                    <option key={c} value={c} className="bg-card text-foreground">{c}</option>
                  ))}
                </select>
                {errors.service && <p className="text-destructive text-xs mt-1.5 font-body">{errors.service}</p>}
              </div>
            </div>

            <div className="relative">
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                onFocus={() => setFocused("message")}
                onBlur={() => setFocused(null)}
                placeholder="Tell me about your project *"
                rows={4}
                className={`w-full bg-transparent border-b ${errors.message ? "border-destructive" : focused === "message" ? "border-primary" : "border-border"} px-0 py-4 font-body text-sm text-foreground placeholder:text-muted-foreground focus:outline-none transition-colors duration-500 resize-none`}
              />
              {errors.message && <p className="text-destructive text-xs mt-1.5 font-body">{errors.message}</p>}
            </div>

            <motion.button
              type="submit"
              whileHover={{ scale: 1.01, gap: "16px" }}
              whileTap={{ scale: 0.99 }}
              className="group relative w-full py-5 rounded-xl bg-primary text-primary-foreground font-body text-xs tracking-[0.25em] uppercase flex items-center justify-center gap-3 overflow-hidden transition-all duration-500"
            >
              <span className="relative z-10">Send Message</span>
              <motion.div className="relative z-10" animate={{ x: [0, 4, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
                <ArrowRight size={14} />
              </motion.div>
              <div className="absolute inset-0 bg-gradient-to-r from-primary via-accent to-primary bg-[length:200%_100%] group-hover:animate-[shimmer_2s_infinite] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </motion.button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
