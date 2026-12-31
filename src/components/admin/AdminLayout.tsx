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
  const [isMobileDrawerOpen, setIsMobileDrawerOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const currentUser = getCurrentUser();

  const menuItems = [
    { label: "Portfolio Upload", shortLabel: "Portfolio", icon: Images, path: "/admin/portfolio" },
    { label: "Chatbot & Form Details", shortLabel: "Inquiries", icon: Inbox, path: "/admin/inquiries" },
  ];

  const handleLogout = () => {
    logoutSession();
    navigate("/admin/login");
  };

  const handleNavigate = (path: string) => {
    navigate(path);
    setIsMobileDrawerOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-foreground flex">
      {/* Desktop Sidebar */}
      <motion.aside
        initial={false}
        animate={{ width: isSidebarOpen ? 270 : 80 }}
        className="hidden lg:flex bg-[#111] border-r border-white/5 flex-col z-50 sticky top-0 h-screen print:hidden"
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
                onClick={() => handleNavigate(item.path)}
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

      {/* Mobile Slide-Over Drawer */}
      <AnimatePresence>
        {isMobileDrawerOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsMobileDrawerOpen(false)}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm lg:hidden"
          >
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 280 }}
              onClick={(e) => e.stopPropagation()}
              className="w-72 max-w-[85vw] h-full bg-[#111] border-r border-white/10 flex flex-col"
            >
              <div className="p-5 flex items-center justify-between border-b border-white/5">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                    <Camera size={18} className="text-black" />
                  </div>
                  <div>
                    <span className="font-display font-bold tracking-wider text-sm block uppercase">
                      MVM Studio
                    </span>
                    <span className="text-[10px] text-primary uppercase tracking-widest block">
                      Admin Panel
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => setIsMobileDrawerOpen(false)}
                  className="p-2 hover:bg-white/5 rounded-lg"
                >
                  <X size={20} />
                </button>
              </div>

              <nav className="flex-1 p-4 space-y-2">
                {menuItems.map((item) => {
                  const isActive = location.pathname === item.path;
                  return (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => handleNavigate(item.path)}
                      className={`w-full text-left flex items-center gap-3.5 p-3.5 rounded-xl transition-all ${
                        isActive
                          ? "bg-primary text-black font-semibold"
                          : "text-muted-foreground hover:bg-white/5 hover:text-foreground"
                      }`}
                    >
                      <item.icon size={18} />
                      <span className="font-body text-sm">{item.label}</span>
                    </button>
                  );
                })}
              </nav>

              <div className="p-4 border-t border-white/5 space-y-2">
                {currentUser && (
                  <div className="px-3 py-2 rounded-xl bg-black/40 border border-white/5">
                    <p className="text-xs font-semibold text-foreground truncate">{currentUser.name}</p>
                    <p className="text-[11px] text-muted-foreground truncate">{currentUser.email}</p>
                  </div>
                )}
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-3.5 p-3 rounded-xl text-red-400 hover:bg-red-500/10 transition-colors"
                >
                  <LogOut size={18} />
                  <span className="font-body text-sm font-medium">Logout</span>
                </button>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 bg-[#080808]">
        {/* Top Header */}
        <header className="h-16 sm:h-20 border-b border-white/5 flex items-center justify-between px-4 sm:px-6 lg:px-8 bg-[#0a0a0a]/70 backdrop-blur-xl sticky top-0 z-40 print:hidden">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setIsMobileDrawerOpen(true)}
              className="lg:hidden p-2 rounded-xl bg-white/5 border border-white/10 text-foreground hover:text-primary transition-colors"
              aria-label="Open admin menu"
            >
              <Menu size={18} />
            </button>
            <h1 className="font-display text-base sm:text-lg font-bold tracking-tight truncate">
              {menuItems.find((i) => i.path === location.pathname)?.label || "MVM Studio Admin"}
            </h1>
            {currentUser && (
              <span className="hidden sm:inline-block px-2.5 py-0.5 rounded-full bg-primary/15 border border-primary/30 text-[10px] font-body uppercase tracking-wider text-primary">
                {currentUser.role}
              </span>
            )}
          </div>
          <div className="flex items-center gap-3 shrink-0">
            {currentUser && (
              <div className="hidden sm:block text-right">
                <p className="text-xs font-medium text-foreground">{currentUser.name}</p>
                <p className="text-[11px] text-muted-foreground">{currentUser.phone}</p>
              </div>
            )}
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-primary/15 border border-primary/30 flex items-center justify-center text-primary font-display font-bold text-sm">
              {currentUser?.name?.charAt(0) || "M"}
            </div>
          </div>
        </header>

        {/* Content Area */}
        <div className="p-4 sm:p-6 lg:p-8 pb-24 lg:pb-8 flex-1">{children}</div>
      </main>

      {/* Mobile Bottom Tab Bar */}
      <nav
        aria-label="Mobile admin navigation"
        className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#111]/95 backdrop-blur-xl border-t border-white/10 px-3 py-2 print:hidden"
      >
        <div className="grid grid-cols-3 gap-2">
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <button
                key={item.path}
                type="button"
                onClick={() => handleNavigate(item.path)}
                className={`flex flex-col items-center justify-center gap-1 py-2 rounded-xl transition-colors ${
                  isActive
                    ? "bg-primary text-black font-semibold"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <item.icon size={17} />
                <span className="font-body text-[10px] uppercase tracking-wider">
                  {item.shortLabel}
                </span>
              </button>
            );
          })}
          <button
            type="button"
            onClick={handleLogout}
            className="flex flex-col items-center justify-center gap-1 py-2 rounded-xl text-red-400 hover:bg-red-500/10 transition-colors"
          >
            <LogOut size={17} />
            <span className="font-body text-[10px] uppercase tracking-wider">Logout</span>
          </button>
        </div>
      </nav>
    </div>
  );
};

export default AdminLayout;
