import { motion } from "motion/react";
import { useEffect, useState } from "react";

const CARDS_DATA = [
  { id: 1, rotate: -15, x: -160, z: 0 },
  { id: 2, rotate: 0, x: 0, z: 10 },
  { id: 3, rotate: 15, x: 160, z: 0 },
];

export default function FannedCards() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return (
    <div className="relative w-full h-[350px] md:h-[500px] mt-16 md:mt-24 flex items-center justify-center">
      <div className="relative w-[200px] h-[280px] md:w-[300px] md:h-[400px]">
        {CARDS_DATA.map((card, i) => (
          <motion.div
            key={card.id}
            initial={{ opacity: 0, scale: 0.5, rotate: 0, x: 0 }}
            animate={{ 
              opacity: 1, 
              scale: 1, 
              rotate: card.rotate,
              x: isMobile ? card.x * 0.4 : card.x,
              transition: { delay: 2.5 + (i * 0.2), duration: 1.2, ease: [0.215, 0.61, 0.355, 1] }
            }}
            whileHover={{ 
              y: -40, 
              scale: 1.05,
              zIndex: 50,
              transition: { duration: 0.4 }
            }}
            className="absolute inset-0 bg-white rounded-2xl md:rounded-3xl shadow-[0_10px_30px_rgba(0,0,0,0.2)] md:shadow-[0_20px_50px_rgba(0,0,0,0.3)] overflow-hidden border-4 md:border-8 border-white group cursor-pointer"
            style={{ zIndex: card.z }}
          >
            <div className="w-full h-full relative">
               <div className="absolute top-4 left-4 flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-zinc-200 overflow-hidden">
                     <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${card.id}`} alt="User" />
                  </div>
                  <div className="text-[10px] space-y-0.5">
                     <p className="font-bold text-black leading-none uppercase">Social Influence</p>
                     <p className="text-black/40 leading-none">@krelimedia</p>
                  </div>
               </div>

               <img 
                  src="https://ais-pre-seddrxiu3vnq5v32osjtv5-788592646129.asia-east1.run.app/api/attachments/input_file_2.png" 
                  alt="Post" 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                  referrerPolicy="no-referrer"
               />
               
               <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <div className="flex gap-2">
                     <div className="w-2 h-2 rounded-full bg-red-500" />
                     <div className="w-2 h-2 rounded-full bg-zinc-300" />
                  </div>
                  <div className="text-[10px] font-bold text-black/40">INTERACT</div>
               </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
