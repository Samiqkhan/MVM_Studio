import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, X, Send, User, Phone, Calendar, Camera, Check, IndianRupee, Sparkles } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { toast } from "sonner";
import { createLead } from "@/data/leads";

type Step =
  | "welcome"
  | "info_prices"
  | "info_services"
  | "info_team"
  | "duration"
  | "service"
  | "name"
  | "phone"
  | "date"
  | "confirm";

const durations = ["Full Day", "Half Day", "Custom Package"];
const services = [
  "Traditional Photography",
  "Traditional Videography",
  "Candid Photography",
  "Candid Videography",
  "Drone Shoot",
  "LCD Screen (12×8)",
  "360° Selfie Booth",
  "Album (with Bag)",
  "Plasma TV",
  "Photo Frames (6×4 to 40×60)",
];

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [step, setStep] = useState<Step>("welcome");
  const [formData, setFormData] = useState({
    duration: "",
    service: "",
    name: "",
    phone: "",
    date: "",
  });
  const [inputValue, setInputValue] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [step, isOpen]);

  const handleNext = (val?: string) => {
    if (step === "welcome") {
      setStep("duration");
    } else if (step === "duration" && val) {
      setFormData({ ...formData, duration: val });
      setStep("service");
    } else if (step === "service" && val) {
      setFormData({ ...formData, service: val });
      setStep("name");
    } else if (step === "name" && inputValue.trim()) {
      setFormData({ ...formData, name: inputValue.trim() });
      setInputValue("");
      setStep("phone");
    } else if (step === "phone" && inputValue.trim()) {
      setFormData({ ...formData, phone: inputValue.trim() });
      setInputValue("");
      setStep("date");
    } else if (step === "date" && inputValue.trim()) {
      const finalData = { ...formData, date: inputValue.trim() };
      setFormData(finalData);
      setInputValue("");
      setStep("confirm");

      const newLead = {
        id: crypto.randomUUID(),
        type: "Chatbot",
        name: finalData.name,
        email: "N/A",
        phone: finalData.phone,
        package: finalData.duration,
        service: finalData.service,
        message: `Booking request (${finalData.duration} - ${finalData.service}) for ${finalData.date}.`,
        timestamp: new Date().toISOString(),
        status: "New",
      };

      createLead(newLead).catch((err) =>
        console.warn("Failed to save chatbot lead to Firebase:", err)
      );

      toast.success("Booking inquiry received!");
    }
  };

  const handleReset = (closeAfter = false) => {
    setStep("welcome");
    setFormData({ duration: "", service: "", name: "", phone: "", date: "" });
    setInputValue("");
    if (closeAfter) setIsOpen(false);
  };

  const isBookingFlow = ["duration", "service", "name", "phone", "date", "confirm"].includes(step);

  return (
    <div className="fixed bottom-20 right-4 md:bottom-6 md:right-6 z-[50]">
      {/* FAB */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Open MVM Studio Assistant"
        className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-primary text-primary-foreground shadow-2xl flex items-center justify-center border border-primary/20"
      >
        {isOpen ? <X size={24} /> : <MessageSquare size={24} />}
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="absolute bottom-16 md:bottom-20 right-0 w-[360px] max-w-[calc(100vw-2rem)] max-h-[70vh] bg-card border border-border rounded-2xl shadow-2xl overflow-hidden flex flex-col"
          >
            {/* Header */}
            <div className="p-4 bg-primary text-primary-foreground flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-primary-foreground/20 flex items-center justify-center">
                  <Camera size={16} />
                </div>
                <div>
                  <h3 className="text-sm font-semibold leading-none">MVM Studio Assistant</h3>
                  <p className="text-[10px] opacity-80 mt-1">Founded by Santhosh V • Online</p>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="hover:opacity-70 transition-opacity">
                <X size={18} />
              </button>
            </div>

            {/* Content */}
            <div
              ref={scrollRef}
              className="p-4 h-[360px] overflow-y-auto space-y-4 scrollbar-hide flex flex-col pt-5"
            >
              <BotMessage>
                Welcome to <strong>MVM Studio Photography</strong>! How can we help you today?
              </BotMessage>

              {step === "welcome" && (
                <div className="flex flex-wrap gap-2 pt-1">
                  <Button size="sm" className="rounded-full text-[10px] h-8" onClick={() => setStep("duration")}>
                    Book a Session
                  </Button>
                  <Button variant="outline" size="sm" className="rounded-full text-[10px] h-8" onClick={() => setStep("info_prices")}>
                    View Prices
                  </Button>
                  <Button variant="outline" size="sm" className="rounded-full text-[10px] h-8" onClick={() => setStep("info_services")}>
                    Our Services
                  </Button>
                  <Button variant="outline" size="sm" className="rounded-full text-[10px] h-8" onClick={() => setStep("info_team")}>
                    Contact Team
                  </Button>
                </div>
              )}

              {/* Quick Info: Prices */}
              {step === "info_prices" && (
                <>
                  <UserMessage>Show me your Full Day &amp; Half Day prices.</UserMessage>
                  <BotMessage icon={<IndianRupee size={12} />}>
                    <div className="space-y-2">
                      <p className="font-semibold text-primary">Full Day Rates:</p>
                      <ul className="space-y-0.5 text-[10px]">
                        <li>• Traditional Photo / Video: ₹8,500 each</li>
                        <li>• Candid Photo / Video: ₹15,000 each</li>
                        <li>• Drone Shoot: ₹11,000</li>
                        <li>• LCD Screen (12×8): ₹15,000 (With Mixing: ₹30,000)</li>
                        <li>• 360° Selfie Booth: ₹8,000 | Plasma TV: ₹4,500</li>
                        <li>• Album (with Bag) &amp; Frames (6×4 to 40×60): Custom</li>
                      </ul>
                      <p className="font-semibold text-primary pt-1">Half Day Rates:</p>
                      <ul className="space-y-0.5 text-[10px]">
                        <li>• Traditional Photo / Video: ₹4,000 each</li>
                        <li>• Candid Photo / Video: ₹7,500 each</li>
                        <li>• Drone Shoot: ₹5,500</li>
                      </ul>
                    </div>
                  </BotMessage>
                  <div className="flex flex-wrap gap-2">
                    <Button size="sm" className="rounded-full text-[10px] h-8" onClick={() => setStep("duration")}>
                      Book Now
                    </Button>
                    <Button variant="outline" size="sm" className="rounded-full text-[10px] h-8" onClick={() => handleReset(false)}>
                      Main Menu
                    </Button>
                  </div>
                </>
              )}

              {/* Quick Info: Services */}
              {step === "info_services" && (
                <>
                  <UserMessage>What services do you provide?</UserMessage>
                  <BotMessage icon={<Sparkles size={12} />}>
                    <p className="font-semibold text-primary mb-1">Our 10 Studio Services:</p>
                    <p className="text-[10px] leading-relaxed">
                      1. Traditional Photography • 2. Traditional Videography • 3. Candid Photography • 4. Candid Videography • 5. Drone Shoot • 6. LCD Screen (12×8) • 7. 360° Selfie Booth • 8. Album (with Bag) • 9. Plasma TV • 10. Photo Frames (6×4 to 40×60).
                    </p>
                  </BotMessage>
                  <div className="flex flex-wrap gap-2">
                    <Button size="sm" className="rounded-full text-[10px] h-8" onClick={() => setStep("duration")}>
                      Book a Service
                    </Button>
                    <Button variant="outline" size="sm" className="rounded-full text-[10px] h-8" onClick={() => handleReset(false)}>
                      Main Menu
                    </Button>
                  </div>
                </>
              )}

              {/* Quick Info: Team Contact */}
              {step === "info_team" && (
                <>
                  <UserMessage>How can I contact your team?</UserMessage>
                  <BotMessage icon={<Phone size={12} />}>
                    <div className="space-y-1.5 text-[10px]">
                      <p className="font-semibold text-primary">MVM Studio Team:</p>
                      <p>
                        • <strong>Santhosh V</strong> (Founder):{" "}
                        <a href="tel:7094797597" className="underline text-primary">7094797597</a>
                      </p>
                      <p>
                        • <strong>Dinesh</strong>:{" "}
                        <a href="tel:+919047853566" className="underline text-primary">+91 90478 53566</a>
                      </p>
                      <p>
                        • <strong>Manikandan</strong>:{" "}
                        <a href="tel:+917708864298" className="underline text-primary">+91 77088 64298</a>
                      </p>
                    </div>
                  </BotMessage>
                  <div className="flex flex-wrap gap-2">
                    <a
                      href="https://wa.me/917094797597"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center px-3 h-8 rounded-full bg-emerald-500 text-black text-[10px] font-semibold"
                    >
                      WhatsApp Santhosh
                    </a>
                    <Button variant="outline" size="sm" className="rounded-full text-[10px] h-8" onClick={() => handleReset(false)}>
                      Main Menu
                    </Button>
                  </div>
                </>
              )}

              {/* Guided Booking Flow */}
              {isBookingFlow && <UserMessage>I'd like to book a session.</UserMessage>}

              {(step === "duration" || formData.duration) && (
                <>
                  <BotMessage>Which coverage duration are you looking for?</BotMessage>
                  {step === "duration" ? (
                    <div className="flex flex-wrap gap-2 pt-1">
                      {durations.map((d) => (
                        <Button
                          key={d}
                          variant="outline"
                          size="sm"
                          className="rounded-full text-[10px] h-8"
                          onClick={() => handleNext(d)}
                        >
                          {d}
                        </Button>
                      ))}
                    </div>
                  ) : (
                    <UserMessage>{formData.duration}</UserMessage>
                  )}
                </>
              )}

              {(step === "service" || formData.service) && (
                <>
                  <BotMessage>Which service would you like to book?</BotMessage>
                  {step === "service" ? (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {services.map((s) => (
                        <Button
                          key={s}
                          variant="outline"
                          size="sm"
                          className="rounded-full text-[10px] h-7 px-3"
                          onClick={() => handleNext(s)}
                        >
                          {s}
                        </Button>
                      ))}
                    </div>
                  ) : (
                    <UserMessage>{formData.service}</UserMessage>
                  )}
                </>
              )}

              {(step === "name" || formData.name) && (
                <>
                  <BotMessage icon={<User size={12} />}>Great choice! Who am I speaking with?</BotMessage>
                  {formData.name && <UserMessage>{formData.name}</UserMessage>}
                </>
              )}

              {(step === "phone" || formData.phone) && (
                <>
                  <BotMessage icon={<Phone size={12} />}>
                    Nice to meet you, {formData.name}! What's your phone / WhatsApp number?
                  </BotMessage>
                  {formData.phone && <UserMessage>{formData.phone}</UserMessage>}
                </>
              )}

              {(step === "date" || formData.date) && (
                <>
                  <BotMessage icon={<Calendar size={12} />}>
                    Perfect. Lastly, what event date are you planning for?
                  </BotMessage>
                  {formData.date && <UserMessage>{formData.date}</UserMessage>}
                </>
              )}

              {step === "confirm" && (
                <BotMessage icon={<Check size={12} />}>
                  Thank you, <strong>{formData.name}</strong>! We've noted your{" "}
                  <strong>{formData.duration}</strong> inquiry for{" "}
                  <strong>{formData.service}</strong> on <strong>{formData.date}</strong>. Santhosh &amp; team will reach out to{" "}
                  <strong>{formData.phone}</strong> shortly!
                  <Button
                    variant="link"
                    className="p-0 h-auto mt-2 text-primary font-bold block"
                    onClick={() => handleReset(false)}
                  >
                    Back to menu
                  </Button>
                </BotMessage>
              )}
            </div>

            {/* Input Area */}
            {["name", "phone", "date"].includes(step) && (
              <div className="p-4 border-t border-border bg-background/50 flex items-center gap-2">
                <Input
                  placeholder={
                    step === "name"
                      ? "Type your name..."
                      : step === "phone"
                      ? "Type your phone..."
                      : "Type the date..."
                  }
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleNext()}
                  className="flex-1 text-xs"
                />
                <Button size="icon" className="h-9 w-9" onClick={() => handleNext()}>
                  <Send size={16} />
                </Button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const BotMessage = ({ children, icon }: { children: React.ReactNode; icon?: React.ReactNode }) => (
  <motion.div
    initial={{ opacity: 0, x: -10 }}
    animate={{ opacity: 1, x: 0 }}
    className="flex items-start gap-2 max-w-[88%]"
  >
    <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-1 uppercase text-[9px] font-bold text-primary">
      {icon || "M"}
    </div>
    <div className="bg-muted rounded-2xl rounded-tl-none p-3 text-[11px] leading-relaxed text-foreground">
      {children}
    </div>
  </motion.div>
);

const UserMessage = ({ children }: { children: React.ReactNode }) => (
  <motion.div
    initial={{ opacity: 0, x: 10 }}
    animate={{ opacity: 1, x: 0 }}
    className="flex items-end flex-col gap-1 ml-auto max-w-[85%]"
  >
    <div className="bg-primary text-primary-foreground rounded-2xl rounded-tr-none p-3 text-[11px] leading-relaxed shadow-lg">
      {children}
    </div>
  </motion.div>
);

export default ChatBot;
