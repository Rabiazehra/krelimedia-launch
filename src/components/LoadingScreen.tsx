import { motion, AnimatePresence } from "motion/react";
import React, { useEffect, useState } from "react";

export default function LoadingScreen({ onComplete }: { onComplete: () => void, key?: string }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(onComplete, 1200);
          return 100;
        }
        return prev + 2;
      });
    }, 30);
    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ 
        y: "-100%", 
        transition: { 
          duration: 1.2, 
          ease: [0.76, 0, 0.24, 1] 
        } 
      }}
      // CHANGED: Background color switched from bg-black to bg-brand-lime
      className="fixed inset-0 z-50 flex items-center justify-center bg-brand-lime overflow-hidden"
    >
      {/* Dynamic Grid Background for Loader - CHANGED: opacity and circle color adjusted for green background */}
      <div className="absolute inset-0 opacity-15 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
      
      <div className="flex flex-col items-center relative">
        <motion.div
           initial={{ scale: 0.8, opacity: 0 }}
           animate={{ scale: 1, opacity: 1 }}
           className="mb-12 flex flex-col items-center"
        >
           {/* CHANGED: Swapped src to your logo path & added white inversion filter + a text fallback if image fails */}
           <img 
              src="/avatar.png" 
              alt="Krelimedia Logo" 
              className="h-16 w-auto object-contain filter brightness-0 invert"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
                const fallback = document.getElementById('loading-logo-fallback');
                if (fallback) fallback.style.display = 'block';
              }}
           />
           <span id="loading-logo-fallback" className="hidden font-bebas text-4xl tracking-wider text-pure-white">
             KRELIMEDIA
           </span>
        </motion.div>

        <div className="relative h-24 overflow-hidden mb-4">
           <AnimatePresence mode="wait">
             <motion.div
               key={Math.floor(progress / 25)}
               initial={{ y: 50, opacity: 0 }}
               animate={{ y: 0, opacity: 1 }}
               exit={{ y: -50, opacity: 0 }}
               className="text-pure-white font-bebas text-5xl md:text-7xl tracking-widest text-center"
             >
                {progress < 25 && "EXPERIENCE"}
                {progress >= 25 && progress < 50 && "INNOVATION"}
                {progress >= 50 && progress < 75 && "CREATIVITY"}
                {progress >= 75 && "KRELIMEDIA"}
             </motion.div>
           </AnimatePresence>
        </div>

        {/* CHANGED: Progress track background changed to white opacity */}
        <div className="relative w-80 h-[2px] bg-pure-white/20 overflow-hidden rounded-full">
           <motion.div 
              initial={{ width: "0%" }}
              animate={{ width: `${progress}%` }}
              // CHANGED: Inner bar changed to solid pure-white so it stands out against the lime green
              className="absolute left-0 top-0 h-full bg-pure-white"
           />
        </div>

        <motion.div 
           initial={{ opacity: 0 }}
           animate={{ opacity: 1 }}
           className="mt-8 font-bebas text-8xl md:text-[10vw] text-pure-white opacity-90 select-none"
        >
          {progress}
          {/* CHANGED: Swapped percent sign color to pure-white for clean visual contrast */}
          <span className="text-pure-white/60 text-3xl md:text-5xl ml-1">%</span>
        </motion.div>
      </div>

      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 overflow-hidden flex flex-col items-center">
         <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="flex items-center gap-3"
         >
            {/* CHANGED: Pulse indicator circle changed to pure white */}
            <div className="w-1.5 h-1.5 rounded-full bg-pure-white animate-pulse" />
            <span className="text-[10px] font-mono tracking-[0.4em] text-white/60 uppercase">System Initializing</span>
         </motion.div>
      </div>
    </motion.div>
  );
}