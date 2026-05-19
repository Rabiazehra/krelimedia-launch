import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

export default function Footer() {
  return (
    // Fixed background to your green brand color
    <footer className="bg-[#044340] pt-32 pb-12 px-6 border-t border-white/10">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 mb-32">
          <div>
             <h2 className="text-6xl md:text-[9vw] font-bebas tracking-tighter leading-[0.85] text-white mb-12">
               LET'S CREATE <br /> <span className="text-[#9ce069]">THE FUTURE.</span>
             </h2>
             <motion.button 
               whileHover={{ x: 20 }}
               onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
               className="flex items-center gap-6 group text-left"
             >
               <div className="w-16 h-16 md:w-24 md:h-24 rounded-full bg-[#f4c95d] flex items-center justify-center group-hover:bg-[#9ce069] transition-colors shrink-0">
                  <ArrowUpRight size={24} className="text-[#044340]" />
               </div>
               <span className="text-3xl md:text-5xl font-bebas text-white tracking-widest leading-none">START A PROJECT</span>
             </motion.button>
          </div>

          <div className="grid grid-cols-2 gap-12 pt-12">
            <div>
               <h4 className="text-[#9ce069] font-mono text-xs uppercase tracking-[0.4em] mb-8">Navigation</h4>
               <ul className="space-y-4">
                 <li><a href="#home" className="text-white/60 hover:text-white transition-colors uppercase font-bold text-xs tracking-widest">Home</a></li>
                 <li><a href="#services" className="text-white/60 hover:text-white transition-colors uppercase font-bold text-xs tracking-widest">Services</a></li>
                 <li><a href="#features" className="text-white/60 hover:text-white transition-colors uppercase font-bold text-xs tracking-widest">Features</a></li>
                 <li><a href="#about" className="text-white/60 hover:text-white transition-colors uppercase font-bold text-xs tracking-widest">About</a></li>
                 <li><a href="#team" className="text-white/60 hover:text-white transition-colors uppercase font-bold text-xs tracking-widest">Team</a></li>
               </ul>
            </div>
            <div>
               <h4 className="text-[#f4c95d] font-mono text-xs uppercase tracking-[0.4em] mb-8">Contact</h4>
               <ul className="space-y-4">
                 <li className="text-white font-bebas text-2xl tracking-tight">info@krelimedia.com</li>
                 <li className="text-white/60 font-mono text-xs uppercase tracking-widest">Islamabad, Pakistan</li>
                 <li className="text-white/60 font-mono text-xs uppercase tracking-widest">051 2751107</li>
               </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-8 border-t border-white/10 pt-12">
           <div className="flex items-center gap-3">
             <span className="font-bebas text-xl text-white/50 tracking-widest uppercase">KRELIMEDIA</span>
           </div>

           <p className="text-white/30 font-mono text-[10px] uppercase tracking-[0.3em]">
             © 2026 KRELIMEDIA — ALL RIGHTS RESERVED. 
           </p>

           <div className="flex gap-8">
             <a href="https://www.instagram.com/krelimedia?igsh=cDJ0NXF0dG5jZHo1&utm_source=qr" target="_blank" rel="noreferrer" className="text-white/40 hover:text-white transition-colors uppercase font-mono text-[10px] tracking-widest">Instagram</a>
             <a href="https://www.facebook.com/krelimedia" target="_blank" rel="noreferrer" className="text-white/40 hover:text-white transition-colors uppercase font-mono text-[10px] tracking-widest">Facebook</a>
             <a href="https://www.tiktok.com/@krelimedia?_r=1&_t=ZS-96LwrH6Xhah" target="_blank" rel="noreferrer" className="text-white/40 hover:text-white transition-colors uppercase font-mono text-[10px] tracking-widest">TikTok</a>
           </div>
        </div>
      </div>
    </footer>
  );
}