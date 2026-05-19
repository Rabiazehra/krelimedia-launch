/// <reference types="react" />
import { motion } from "framer-motion";
import { Sparkles, Zap, Shield } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-32 px-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
        <motion.div
           initial={{ opacity: 0, x: -50 }}
           whileInView={{ opacity: 1, x: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 1, ease: [0.215, 0.61, 0.355, 1] }}
        >
           <span className="text-brand-mustard font-mono text-xs uppercase tracking-[0.4em] mb-4 block">Our Origin</span>
           <h2 className="text-5xl md:text-8xl font-bebas tracking-tighter text-pure-white leading-[0.85] mb-8">
             Crafting clarity <br /> <span className="text-brand-lime">from digital chaos.</span>
           </h2>
           <p className="text-pure-white/60 text-lg md:text-xl leading-relaxed mb-10 max-w-xl">
              Krelimedia was founded on a simple principle: digital experiences should be as visceral as they are functional. We blend high-fidelity motion with robust engineering.
           </p>

           <div className="space-y-8">
              <div className="flex gap-6">
                 <div className="w-14 h-14 rounded-full bg-brand-lime/10 flex items-center justify-center shrink-0">
                    <Sparkles size={24} className="text-brand-lime" />
                 </div>
                 <div>
                    <h4 className="text-xl font-bold text-pure-white mb-2">Aesthetic Precision</h4>
                    <p className="text-pure-white/40 text-sm">Every pixel is deliberate, every motion serves a narrative purpose.</p>
                 </div>
              </div>
              <div className="flex gap-6">
                 <div className="w-14 h-14 rounded-full bg-brand-mustard/10 flex items-center justify-center shrink-0">
                    <Zap size={24} className="text-brand-mustard" />
                 </div>
                 <div>
                    <h4 className="text-xl font-bold text-pure-white mb-2">Performance First</h4>
                    <p className="text-pure-white/40 text-sm">We optimize for speed without compromising on visual complexity.</p>
                 </div>
              </div>
           </div>
        </motion.div>

        <motion.div 
           initial={{ opacity: 0, y: 50 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="relative aspect-square"
        >
           <div className="absolute inset-0 bg-brand-lime/10 rounded-[4rem] rotate-3" />
           <div className="absolute inset-0 bg-brand-mustard/10 rounded-[4rem] -rotate-3" />
           <div className="relative w-full h-full bg-nav-white/5 backdrop-blur-3xl rounded-[4rem] border border-white/10 flex items-center justify-center overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1558655146-d09347e92766?q=80&w=800&auto=format&fit=crop" 
                alt="Architecture" 
                className="w-full h-full object-cover grayscale opacity-20 filter"
                referrerPolicy="no-referrer"
              />
              <div className="absolute flex flex-col items-center">
                 <Shield size={64} className="text-brand-lime mb-4" />
                 <span className="text-pure-white font-bebas text-4xl tracking-widest">EST. 2026</span>
              </div>
           </div>
        </motion.div>
      </div>
    </section>
  );
}
