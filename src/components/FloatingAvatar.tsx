import { motion } from "motion/react";

export default function FloatingAvatar() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      className="relative z-10 w-72 h-72 md:w-96 md:h-96 mx-auto mb-8"
    >
      {/* The Floating Avatar Box */}
      <motion.div
        animate={{ 
          y: [0, -20, 0],
          rotateX: [0, 5, 0],
          rotateY: [0, -5, 0],
        }}
        transition={{ 
          duration: 6, 
          repeat: Infinity, 
          ease: "easeInOut" 
        }}
        style={{ perspective: 1000 }}
        className="w-full h-full relative"
      >
        {/* Main Character Body (Marshmallow Astronaut) */}
        <div className="w-full h-full flex items-center justify-center overflow-visible">
           <img 
              src="./avatar.png" 
              alt="Avatar" 
              className="w-full h-full object-contain filter drop-shadow-2xl"
              referrerPolicy="no-referrer"
           />
        </div>

        {/* The Welcome Board - Held by the avatar */}
        <motion.div
          initial={{ rotate: -15, x: -30, y: 0 }}
          animate={{ 
             rotate: [-15, -10, -15],
             y: [0, 5, 0]
          }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-6 -right-8 z-20"
        >
          <div className="bg-brand-mustard text-dark-text px-10 py-6 rounded-3xl shadow-2xl border-[3px] border-dark-text transform-gpu">
             <span className="font-bebas text-5xl tracking-tighter">WELCOME!</span>
             
             {/* Board Stick */}
             <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-3 h-10 bg-dark-text/20 rounded-full z-[-1] border-2 border-dark-text/40" />
          </div>
        </motion.div>

        {/* Floating Accents */}
        <motion.div 
           animate={{ y: [0, -15, 0] }}
           transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
           className="absolute -bottom-4 -left-4 w-12 h-12 bg-brand-lime rounded-full blur-xl opacity-30"
        />
        <motion.div 
           animate={{ y: [0, 15, 0] }}
           transition={{ duration: 4, repeat: Infinity, delay: 1 }}
           className="absolute top-1/2 -right-10 w-16 h-16 bg-brand-mustard rounded-full blur-2xl opacity-20"
        />
      </motion.div>
    </motion.div>
  );
}
