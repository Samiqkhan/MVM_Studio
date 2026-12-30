import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Camera, Lock, User, ArrowRight, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { loginWithCredentials, ROLE_PERMISSIONS } from "@/data/auth";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      const user = loginWithCredentials(username, password);
      if (user) {
        toast.success(`Welcome, ${user.name}`);
        navigate(ROLE_PERMISSIONS[user.role].defaultRoute);
      } else {
        toast.error("Invalid username or password");
      }
      setIsLoading(false);
    }, 500);
  };

  return (
    <div className="min-h-screen bg-[#050505] flex items-center justify-center p-4 sm:p-6 relative overflow-hidden font-body">
      <div className="absolute top-1/4 -left-24 w-96 h-96 bg-primary/10 rounded-full blur-[120px] animate-pulse" />
      <div className="absolute bottom-1/4 -right-24 w-96 h-96 bg-primary/5 rounded-full blur-[120px] animate-pulse delay-700" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <div className="bg-[#111] border border-white/5 rounded-[28px] p-8 md:p-10 shadow-2xl relative overflow-hidden flex flex-col justify-center">
          <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

          <div className="text-center mb-8">
            <div className="w-14 h-14 bg-primary rounded-2xl flex items-center justify-center mx-auto mb-5 shadow-xl shadow-primary/20">
              <Camera size={28} className="text-black" />
            </div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-white">MVM Studio Admin</h2>
            <p className="text-muted-foreground text-xs tracking-widest uppercase mt-2">
              Portfolio &amp; Inquiries Portal
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            <div className="space-y-2">
              <label className="text-[10px] tracking-widest uppercase text-muted-foreground ml-1">Username</label>
              <div className="relative group">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-primary transition-colors">
                  <User size={18} />
                </div>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl py-3.5 pl-12 pr-4 text-sm focus:border-primary/50 focus:bg-white/[0.08] transition-all outline-none text-white"
                  placeholder="Enter username"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] tracking-widest uppercase text-muted-foreground ml-1">Password</label>
              <div className="relative group">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-primary transition-colors">
                  <Lock size={18} />
                </div>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl py-3.5 pl-12 pr-4 text-sm focus:border-primary/50 focus:bg-white/[0.08] transition-all outline-none text-white"
                  placeholder="Enter password"
                  required
                />
              </div>
            </div>

            <button
              disabled={isLoading}
              className="w-full bg-primary text-black font-bold py-4 rounded-2xl flex items-center justify-center gap-3 transition-all hover:bg-primary/90 shadow-xl shadow-primary/10 mt-2 disabled:opacity-50 group"
            >
              {isLoading ? (
                <Loader2 size={20} className="animate-spin" />
              ) : (
                <>
                  <span>Sign In</span>
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;
