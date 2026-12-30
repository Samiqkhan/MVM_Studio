import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  Inbox,
  LogOut,
  Menu,
  X,
  ChevronRight,
  Camera,
  Images,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { getCurrentUser, logoutSession } from "@/data/auth";

const AdminLayout = ({ children }: { children: React.ReactNode }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const location = useLocation();
  const navigate = useNavigate();
  const currentUser = getCurrentUser();

  const menuItems = [
    { label: "Portfolio Upload", icon: Images, path: "/admin/portfolio" },
    { label: "Chatbot & Form Details", icon: Inbox, path: "/admin/inquiries" },
  ];

  const handleLogout = () => {
    logoutSession();
    navigate("/admin/login");
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-foreground flex">
      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{ width: isSidebarOpen ? 270 : 80 }}
        className="bg-[#111] border-r border-white/5 flex flex-col z-50 sticky top-0 h-screen print:hidden"
      >
        <div className="p-6 flex items-center justify-between">
          <AnimatePresence mode="wait">
            {isSidebarOpen && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex items-center gap-3"
              >
                <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center shrink-0">
                  <Camera size={18} className="text-black" />
                </div>
                <div className="min-w-0">
                  <span className="font-display font-bold tracking-wider text-sm block truncate uppercase">
                    MVM Studio
                  </span>
                  <span className="text-[10px] text-primary uppercase tracking-widest block truncate">
                    Admin Panel
                  </span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          <button
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="p-2 hover:bg-white/5 rounded-lg transition-colors"
          >
            {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        <nav className="flex-1 px-4 py-3 space-y-1.5 overflow-y-auto">
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => navigate(item.path)}
                className={`w-full text-left flex items-center gap-4 p-3 rounded-xl transition-all duration-300 group ${
                  isActive
                    ? "bg-primary text-black"
                    : "text-muted-foreground hover:bg-white/5 hover:text-foreground"
                }`}
              >
                <item.icon size={19} className={isActive ? "text-black" : "group-hover:text-primary"} />
                {isSidebarOpen && (
                  <span className="font-body text-sm font-medium tracking-wide truncate">
                    {item.label}
                  </span>
                )}
                {isActive && isSidebarOpen && (
                  <motion.div layoutId="sidebar-active" className="ml-auto">
                    <ChevronRight size={16} />
                  </motion.div>
                )}
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/5 space-y-2">
          {isSidebarOpen && currentUser && (
            <div className="px-3 py-2 rounded-xl bg-black/40 border border-white/5">
              <p className="text-xs font-semibold text-foreground truncate">{currentUser.name}</p>
              <p className="text-[11px] text-muted-foreground truncate">{currentUser.email}</p>
            </div>
          )}
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-4 p-3 rounded-xl text-muted-foreground hover:bg-red-500/10 hover:text-red-500 transition-all duration-300 group"
          >
            <LogOut size={20} />
            {isSidebarOpen && <span className="font-body text-sm font-medium">Logout</span>}
          </button>
        </div>
      </motion.aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 bg-[#080808]">
        {/* Top Header */}
        <header className="h-20 border-b border-white/5 flex items-center justify-between px-6 sm:px-8 bg-[#0a0a0a]/50 backdrop-blur-xl sticky top-0 z-40 print:hidden">
          <div className="flex items-center gap-3">
            <h1 className="font-display text-lg font-bold tracking-tight">
              {menuItems.find((i) => i.path === location.pathname)?.label || "MVM Studio Admin"}
            </h1>
            {currentUser && (
              <span className="px-2.5 py-0.5 rounded-full bg-primary/15 border border-primary/30 text-[10px] font-body uppercase tracking-wider text-primary">
                {currentUser.role}
              </span>
            )}
          </div>
          <div className="flex items-center gap-3">
            {currentUser && (
              <div className="hidden sm:block text-right">
                <p className="text-xs font-medium text-foreground">{currentUser.name}</p>
                <p className="text-[11px] text-muted-foreground">{currentUser.phone}</p>
              </div>
            )}
            <div className="w-10 h-10 rounded-full bg-primary/15 border border-primary/30 flex items-center justify-center text-primary font-display font-bold text-sm">
              {currentUser?.name?.charAt(0) || "M"}
            </div>
          </div>
        </header>

        {/* Content Area */}
        <div className="p-6 sm:p-8 flex-1">{children}</div>
      </main>
    </div>
  );
};

export default AdminLayout;
