import { useState, useEffect } from "react";
import AdminLayout from "@/components/admin/AdminLayout";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Search, 
  Filter, 
  Trash2, 
  Mail, 
  Phone, 
  Calendar, 
  Package, 
  Tag, 
  MessageSquare,
  ChevronRight,
  ChevronLeft,
  MoreVertical,
  ArrowUpDown
} from "lucide-react";
import { toast } from "sonner";
import {
  Lead,
  subscribeToLeads,
  updateLeadStatus,
  deleteLeadById,
} from "@/data/leads";

const Inquiries = () => {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState<"All" | "Form" | "Chatbot">("All");
  const [mobileShowDetail, setMobileShowDetail] = useState(false);

  useEffect(() => {
    const unsubscribe = subscribeToLeads((nextLeads) => {
      setLeads(nextLeads);
      setSelectedLead((prev) => {
        if (prev && nextLeads.some((l) => l.id === prev.id)) {
          return nextLeads.find((l) => l.id === prev.id) || null;
        }
        return nextLeads[0] || null;
      });
    });
    return unsubscribe;
  }, []);

  const filteredLeads = leads
    .filter(l => activeFilter === "All" || l.type === activeFilter)
    .filter(l => 
      l.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      l.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      l.service.toLowerCase().includes(searchQuery.toLowerCase())
    );

  const handleDelete = async (id: string) => {
    try {
      await deleteLeadById(id);
      toast.success("Inquiry deleted successfully");
    } catch {
      toast.error("Failed to delete inquiry");
    }
  };

  const updateStatus = async (id: string, status: string) => {
    try {
      await updateLeadStatus(id, status);
      toast.success(`Status updated to ${status}`);
    } catch {
      toast.error("Failed to update status");
    }
  };

  return (
    <AdminLayout>
      <div className="lg:h-[calc(100vh-14rem)] flex flex-col lg:flex-row gap-6 lg:gap-8 font-body">
        {/* Left Column: List */}
        <div className={`w-full lg:w-[400px] flex-col gap-5 lg:gap-6 ${mobileShowDetail ? "hidden lg:flex" : "flex"}`}>
          {/* Controls */}
          <div className="space-y-4">
            <div className="relative group">
              <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-primary transition-colors" />
              <input 
                type="text" 
                placeholder="Search leads..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#111] border border-white/5 rounded-2xl py-3.5 pl-12 pr-4 text-xs font-medium focus:border-primary/50 transition-all outline-none"
              />
            </div>
            <div className="flex gap-2">
              {(["All", "Form", "Chatbot"] as const).map(f => (
                <button
                  key={f}
                  onClick={() => setActiveFilter(f)}
                  className={`px-4 py-2 rounded-xl text-[10px] tracking-widest uppercase font-bold border transition-all ${
                    activeFilter === f ? "bg-primary text-black border-primary" : "text-muted-foreground border-white/5 bg-white/[0.02] hover:border-white/20"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          {/* List Area */}
          <div className="flex-1 overflow-y-auto space-y-3 pr-2 custom-scrollbar">
            {filteredLeads.map((lead) => (
              <motion.div
                key={lead.id}
                layout
                onClick={() => {
                  setSelectedLead(lead);
                  setMobileShowDetail(true);
                }}
                className={`p-5 rounded-2xl border cursor-pointer transition-all duration-300 relative group overflow-hidden ${
                  selectedLead?.id === lead.id 
                    ? "bg-primary/5 border-primary/40" 
                    : "bg-[#111] border-white/5 hover:border-white/20"
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <span className={`px-2 py-0.5 rounded text-[9px] font-bold tracking-widest uppercase border ${
                    lead.type === "Form" ? "text-blue-400 border-blue-400/20 bg-blue-500/5" : "text-pink-400 border-pink-400/20 bg-pink-500/5"
                  }`}>
                    {lead.type}
                  </span>
                  <span className="text-[10px] text-muted-foreground font-mono">
                    {new Date(lead.timestamp).toLocaleDateString()}
                  </span>
                </div>
                <h4 className="text-sm font-semibold truncate text-white">{lead.name}</h4>
                <div className="flex items-center gap-2 mt-2">
                  <Tag size={12} className="text-primary/60" />
                  <p className="text-[11px] text-muted-foreground truncate uppercase tracking-widest">{lead.service}</p>
                </div>
                {selectedLead?.id === lead.id && (
                  <motion.div 
                    layoutId="active-indicator" 
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-primary"
                  >
                    <ChevronRight size={18} />
                  </motion.div>
                )}
              </motion.div>
            ))}
            {filteredLeads.length === 0 && (
              <div className="text-center py-20 bg-white/[0.01] rounded-3xl border border-dashed border-white/5">
                <p className="text-xs text-muted-foreground italic uppercase tracking-widest">No inquiries found</p>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Details */}
        <div className={`flex-1 bg-[#111] border border-white/5 rounded-3xl lg:rounded-[40px] overflow-hidden flex-col relative group ${mobileShowDetail ? "flex" : "hidden lg:flex"}`}>
          {/* Mobile Back Button */}
          <div className="lg:hidden px-5 pt-4 pb-2 border-b border-white/5 flex items-center justify-between z-10">
            <button
              type="button"
              onClick={() => setMobileShowDetail(false)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-primary"
            >
              <ChevronLeft size={16} />
              Back to Inquiries
            </button>
          </div>
          {/* Decorative background logo */}
          <div className="absolute -bottom-20 -right-20 opacity-[0.02] transform rotate-12 group-hover:rotate-0 transition-transform duration-1000">
            <Tag size={400} />
          </div>

          <AnimatePresence mode="wait">
            {selectedLead ? (
              <motion.div
                key={selectedLead.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4 }}
                className="flex-1 overflow-y-auto flex flex-col z-10"
              >
                {/* Detail Header */}
                <div className="p-5 sm:p-8 lg:p-10 border-b border-white/5 flex items-start justify-between gap-4">
                  <div className="flex gap-4 sm:gap-6 items-center min-w-0">
                    <div className="w-14 h-14 sm:w-20 sm:h-20 rounded-2xl sm:rounded-[28px] bg-primary flex items-center justify-center text-black shadow-2xl shadow-primary/20 shrink-0">
                      <span className="font-display text-2xl sm:text-4xl font-bold">{selectedLead.name[0]}</span>
                    </div>
                    <div className="min-w-0">
                      <h2 className="font-display text-xl sm:text-3xl font-bold mb-2 sm:mb-3 truncate">{selectedLead.name}</h2>
                      <div className="flex flex-wrap gap-3">
                        <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] uppercase font-bold tracking-widest text-muted-foreground flex items-center gap-2">
                          <div className={`w-1.5 h-1.5 rounded-full ${selectedLead.status === "New" ? "bg-green-500" : "bg-blue-500"}`} />
                          {selectedLead.status}
                        </span>
                        <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] uppercase font-bold tracking-widest text-muted-foreground">
                          {selectedLead.type} Source
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button 
                      onClick={() => handleDelete(selectedLead.id)}
                      className="p-3 rounded-2xl bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white transition-all duration-300"
                      title="Delete Inquiry"
                    >
                      <Trash2 size={20} />
                    </button>
                    <button className="p-3 rounded-2xl bg-white/5 text-muted-foreground hover:text-white transition-all">
                      <MoreVertical size={20} />
                    </button>
                  </div>
                </div>

                {/* Detail Content */}
                <div className="p-5 sm:p-8 lg:p-10 grid md:grid-cols-2 gap-8 lg:gap-12">
                  {/* Left info column */}
                  <div className="space-y-10">
                    <div>
                      <label className="text-[10px] tracking-widest uppercase text-primary font-bold mb-5 block">Contact Information</label>
                      <div className="space-y-4">
                        <div className="flex items-center gap-4 group cursor-pointer">
                          <div className="w-10 h-10 rounded-xl bg-white/[0.03] flex items-center justify-center group-hover:bg-primary transition-colors">
                            <Mail size={16} className="group-hover:text-black" />
                          </div>
                          <div>
                            <p className="text-[9px] uppercase tracking-widest text-muted-foreground mb-1">Email</p>
                            <p className="text-sm font-medium text-white">{selectedLead.email}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-4 group cursor-pointer">
                          <div className="w-10 h-10 rounded-xl bg-white/[0.03] flex items-center justify-center group-hover:bg-primary transition-colors">
                            <Phone size={16} className="group-hover:text-black" />
                          </div>
                          <div>
                            <p className="text-[9px] uppercase tracking-widest text-muted-foreground mb-1">Phone Number</p>
                            <p className="text-sm font-medium text-white">{selectedLead.phone}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-4 group cursor-pointer">
                          <div className="w-10 h-10 rounded-xl bg-white/[0.03] flex items-center justify-center group-hover:bg-primary transition-colors">
                            <Calendar size={16} className="group-hover:text-black" />
                          </div>
                          <div>
                            <p className="text-[9px] uppercase tracking-widest text-muted-foreground mb-1">Submission Date</p>
                            <p className="text-sm font-medium text-white">{new Date(selectedLead.timestamp).toLocaleString()}</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="text-[10px] tracking-widest uppercase text-primary font-bold mb-5 block">Booking Details</label>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="bg-white/[0.02] border border-white/5 p-4 rounded-2xl">
                          <Package size={16} className="text-primary mb-3" />
                          <p className="text-[9px] uppercase tracking-widest text-muted-foreground mb-1">Package</p>
                          <p className="text-sm font-semibold text-white">{selectedLead.package}</p>
                        </div>
                        <div className="bg-white/[0.02] border border-white/5 p-4 rounded-2xl">
                          <Tag size={16} className="text-primary mb-3" />
                          <p className="text-[9px] uppercase tracking-widest text-muted-foreground mb-1">Category</p>
                          <p className="text-sm font-semibold text-white uppercase tracking-widest truncate">{selectedLead.service}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Right message column */}
                  <div className="flex flex-col">
                    <label className="text-[10px] tracking-widest uppercase text-primary font-bold mb-5 block">User Message</label>
                    <div className="flex-1 bg-white/[0.02] border border-white/5 rounded-3xl p-8 relative">
                      <MessageSquare size={24} className="text-primary/20 absolute top-6 right-6" />
                      <p className="text-foreground/80 leading-[1.8] text-[15px] italic">
                        "{selectedLead.message}"
                      </p>
                    </div>
                    {selectedLead.status === "New" && (
                      <button 
                        onClick={() => updateStatus(selectedLead.id, "Followed Up")}
                        className="mt-8 w-full py-4 rounded-2xl bg-white text-black font-bold text-[10px] tracking-widest uppercase hover:bg-primary transition-all shadow-xl shadow-white/5 flex items-center justify-center gap-3"
                      >
                        <Check size={14} />
                        Mark as Handled
                      </button>
                    )}
                  </div>
                </div>
              </motion.div>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center text-center p-10">
                <div className="w-20 h-20 rounded-full bg-white/[0.03] flex items-center justify-center mb-6">
                  <Inbox size={32} className="text-muted-foreground" />
                </div>
                <h3 className="font-display text-xl font-bold mb-2">No inquiry selected</h3>
                <p className="text-sm text-muted-foreground max-w-xs uppercase tracking-widest">Select an item from the left to view full details and contact information.</p>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </AdminLayout>
  );
};

const Check = ({ size }: { size?: number }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="3" 
    strokeLinecap="round" 
    strokeLinejoin="round"
  >
    <path d="M20 6 9 17l-5-5" />
  </svg>
);

const Inbox = ({ size, className }: { size?: number; className?: string }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <polyline points="22 12 16 12 14 15 10 15 8 12 2 12" />
    <path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z" />
  </svg>
);

export default Inquiries;
