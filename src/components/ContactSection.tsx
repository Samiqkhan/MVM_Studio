import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Send, CheckCircle } from "lucide-react";
import { z } from "zod";
import { toast } from "sonner";

const contactSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  email: z.string().trim().email("Please enter a valid email").max(255),
  phone: z.string().trim().max(20).optional(),
  service: z.string().min(1, "Please select a service"),
  message: z.string().trim().min(1, "Message is required").max(2000),
});

type ContactForm = z.infer<typeof contactSchema>;

const services = ["Portrait Session", "Wedding Photography", "Commercial / Brand", "Event Coverage", "Fine Art Print", "Other"];

const ContactSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [form, setForm] = useState<ContactForm>({ name: "", email: "", phone: "", service: "", message: "" });
  const [errors, setErrors] = useState<Partial<Record<keyof ContactForm, string>>>({});
  const [submitted, setSubmitted] = useState(false);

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
    toast.success("Message sent! We'll get back to you soon.");
  };

  const inputClasses =
    "w-full bg-secondary border border-border rounded-sm px-4 py-3.5 font-body text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all duration-300";

  if (submitted) {
    return (
      <section id="contact" className="py-32 px-6 lg:px-12 bg-gradient-dark" ref={ref}>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="container mx-auto max-w-lg text-center"
        >
          <CheckCircle size={56} className="mx-auto text-primary mb-6" />
          <h3 className="font-display text-3xl font-semibold text-foreground mb-4">Thank You</h3>
          <p className="font-body text-muted-foreground">Your message has been received. I'll respond within 24 hours.</p>
        </motion.div>
      </section>
    );
  }

  return (
    <section id="contact" className="py-32 px-6 lg:px-12 bg-gradient-dark" ref={ref}>
      <div className="container mx-auto max-w-2xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="font-body text-sm tracking-[0.4em] uppercase text-primary mb-4">Get in Touch</p>
          <h2 className="font-display text-4xl md:text-5xl font-semibold text-foreground">
            Let's <span className="italic text-gradient-gold">Create</span> Together
          </h2>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3, duration: 0.8 }}
          onSubmit={handleSubmit}
          className="space-y-6"
        >
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Your Name *"
                className={inputClasses}
              />
              {errors.name && <p className="text-destructive text-xs mt-1 font-body">{errors.name}</p>}
            </div>
            <div>
              <input
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Email Address *"
                className={inputClasses}
              />
              {errors.email && <p className="text-destructive text-xs mt-1 font-body">{errors.email}</p>}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <input
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="Phone (Optional)"
              className={inputClasses}
            />
            <div>
              <select
                name="service"
                value={form.service}
                onChange={handleChange}
                className={`${inputClasses} ${!form.service ? "text-muted-foreground" : ""}`}
              >
                <option value="">Select Service *</option>
                {services.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
              {errors.service && <p className="text-destructive text-xs mt-1 font-body">{errors.service}</p>}
            </div>
          </div>

          <div>
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="Tell me about your project *"
              rows={5}
              className={`${inputClasses} resize-none`}
            />
            {errors.message && <p className="text-destructive text-xs mt-1 font-body">{errors.message}</p>}
          </div>

          <motion.button
            type="submit"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full bg-primary text-primary-foreground font-body text-sm tracking-[0.2em] uppercase py-4 rounded-sm flex items-center justify-center gap-3 hover:opacity-90 transition-opacity"
          >
            <Send size={16} />
            Send Message
          </motion.button>
        </motion.form>
      </div>
    </section>
  );
};

export default ContactSection;
