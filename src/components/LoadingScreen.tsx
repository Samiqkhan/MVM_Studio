import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

const LoadingScreen = () => {
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setPercent((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 1;
      });
    }, 20); // Faster progress for smoother feel

    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{
        opacity: 0,
        scale: 1.1,
        transition: { duration: 0.8, ease: "easeInOut" },
      }}
      className="fixed inset-0 z-[9999] bg-background flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Camera Viewfinder Corners */}
      <div className="absolute inset-8 pointer-events-none">
        {/* Top Left */}
        <div className="absolute top-0 left-0 w-12 h-12 border-t-2 border-l-2 border-primary/40 rounded-tl-sm" />
        {/* Top Right */}
        <div className="absolute top-0 right-0 w-12 h-12 border-t-2 border-r-2 border-primary/40 rounded-tr-sm" />
        {/* Bottom Left */}
        <div className="absolute bottom-0 left-0 w-12 h-12 border-b-2 border-l-2 border-primary/40 rounded-bl-sm" />
        {/* Bottom Right */}
        <div className="absolute bottom-0 right-0 w-12 h-12 border-b-2 border-r-2 border-primary/40 rounded-br-sm" />
      </div>

      {/* Grid Lines (Visual interest) */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
        <div className="absolute top-1/3 w-full h-[1px] bg-foreground" />
        <div className="absolute top-2/3 w-full h-[1px] bg-foreground" />
        <div className="absolute left-1/3 h-full w-[1px] bg-foreground" />
        <div className="absolute left-2/3 h-full w-[1px] bg-foreground" />
      </div>

      {/* Center Focus Point */}
      <motion.div
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="relative w-24 h-24 border border-primary/20 rounded-full flex items-center justify-center mb-12"
      >
        <div className="w-1 h-1 bg-primary rounded-full" />
      </motion.div>

      {/* Meta Information (Camera Style) */}
      <div className="absolute bottom-12 left-12 font-mono text-[10px] tracking-widest text-muted-foreground uppercase flex flex-col gap-1">
        <div className="flex items-center gap-4">
          <span>f / 2.8</span>
          <span>1/250</span>
        </div>
        <div>ISO 100</div>
      </div>

      <div className="absolute bottom-12 right-12 font-mono text-[10px] tracking-widest text-muted-foreground uppercase">
        <div>35mm</div>
      </div>

      {/* Main Content */}
      <div className="flex flex-col items-center">
        <motion.h1
          initial={{ letterSpacing: "0.2em", opacity: 0 }}
          animate={{ letterSpacing: "0.5em", opacity: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="text-4xl md:text-5xl font-light text-foreground mb-4 tracking-[0.5em]"
        >
          MVM Studio
        </motion.h1>

        <div className="flex items-center gap-8 mt-4">
          <div className="w-48 h-[1px] bg-primary/20 relative overflow-hidden">
            <motion.div
              style={{ width: `${percent}%` }}
              className="absolute inset-y-0 left-0 bg-primary"
            />
          </div>
          <span className="font-mono text-xs text-muted-foreground w-8">
            {percent}%
          </span>
        </div>

        <motion.p
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="mt-8 text-[10px] tracking-[0.3em] uppercase text-muted-foreground font-medium"
        >
          Focusing lens...
        </motion.p>
      </div>

      {/* Battery/Storage Indicators */}
      <div className="absolute top-12 right-12 flex items-center gap-2">
        <div className="w-6 h-3 border border-primary/40 rounded-sm relative p-[1px]">
          <div className="h-full bg-primary/40 w-4/5" />
          <div className="absolute -right-1 top-1/2 -translate-y-1/2 w-[2px] h-1 bg-primary/40 rounded-r-sm" />
        </div>
        <span className="font-mono text-[10px] text-muted-foreground uppercase">
          RAW
        </span>
      </div>
    </motion.div>
  );
};

export default LoadingScreen;
