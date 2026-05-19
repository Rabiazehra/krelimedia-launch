import { motion } from "motion/react";
import FloatingAvatar from "./FloatingAvatar";
import FannedCards from "./FannedCards";

export default function MainHero() {
  return (
    <section className="relative min-h-[110vh] flex flex-col items-center justify-center pt-24 px-6 overflow-hidden">
      {/* Dynamic Ambient Background */}
      <div className="absolute inset-0 -z-10 bg-brand-green">
        <motion.div 
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.3, 0.1],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] bg-brand-lime/20 blur-[120px] rounded-full"
        />
        <motion.div 
          animate={{ 
            scale: [1.2, 1, 1.2],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-brand-mustard/20 blur-[120px] rounded-full"
        />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col items-center">
        <FloatingAvatar />

        <div className="mt-8 text-center space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5, duration: 0.8 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-pure-white/5 border border-pure-white/10 backdrop-blur-md"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-lime opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-lime"></span>
            </span>
            <span className="text-pure-white/60 font-mono text-[10px] uppercase tracking-widest">Available for projects</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.7, duration: 1, ease: [0.215, 0.61, 0.355, 1] }}
            className="text-6xl md:text-[9vw] font-bebas tracking-tighter leading-[0.85] mb-8"
          >
            Crafting <span className="text-pure-white/20">Unique</span> <br /> 
            Web <span className="text-brand-lime">Legacies.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.9, duration: 0.8 }}
            className="text-pure-white/40 text-lg md:text-2xl max-w-3xl mx-auto leading-tight"
          >
            Focused on creating high-end digital experiences that <br className="hidden md:block" /> 
            blend technical complexity with visual elegance.
          </motion.p>

          {/* BUTTON CONTAINER: Wrapped with isolate & relative to handle the background mesh */}
          <motion.div
             initial={{ opacity: 0, scale: 0.9 }}
             animate={{ opacity: 1, scale: 1 }}
             transition={{ delay: 2.1, duration: 0.8 }}
             className="relative isolate flex flex-wrap items-center justify-center gap-6 pt-10"
          >
            {/* Ambient Backdrop Mesh Glow */}
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.2, 0.35, 0.2],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -inset-10 bg-gradient-to-r from-brand-lime/40 via-brand-mustard/30 to-brand-lime/40 rounded-full blur-[60px] -z-10 pointer-events-none"
            />

             <button 
                onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
                className="h-14 md:h-16 px-8 md:px-10 bg-brand-mustard text-dark-text rounded-[2rem] font-bold text-base md:text-lg hover:bg-brand-lime transition-all transform hover:scale-105 active:scale-95 shadow-2xl"
             >
               Our Services
             </button>
             <button 
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
                className="h-14 md:h-16 px-8 md:px-10 bg-pure-white/5 border border-pure-white/10 text-pure-white rounded-[2rem] font-bold text-base md:text-lg hover:bg-pure-white/10 transition-all transform hover:scale-105 active:scale-95 backdrop-blur-md"
             >
               Get in Touch
             </button>
          </motion.div>

          <FannedCards />
        </div>
      </div>
      
      {/* Scroll Hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3, duration: 1 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
      >
        <div className="w-[1px] h-20 bg-gradient-to-b from-white/20 via-white/10 to-transparent" />
      </motion.div>
    </section>
  );
}