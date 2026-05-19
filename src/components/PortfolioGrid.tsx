import { motion } from "motion/react";
import { ArrowRight, TrendingUp, Target, Eye } from "lucide-react";

export default function PortfolioGrid() {
  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section className="py-32 px-6 max-w-7xl mx-auto space-y-24">
      
      {/* 1. SECTION INTRO HEADER */}
      <div className="text-center max-w-3xl mx-auto space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-lime/10 border border-brand-lime/20 font-mono text-[10px] uppercase tracking-widest text-brand-lime"
        >
          <TrendingUp size={12} />
          <span>Strategic Framework</span>
        </motion.div>
        
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-5xl md:text-7xl font-bebas tracking-tighter text-pure-white leading-tight uppercase"
        >
          Navigating the <span className="text-brand-mustard">Trends for Growth.</span>
        </motion.h2>
        
        <motion.p 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-pure-white/60 font-sans text-base md:text-lg max-w-2xl mx-auto leading-relaxed"
        >
          Explore how to navigate ever-changing trends, harness their potential, and drive meaningful growth for your brand or business.
        </motion.p>
      </div>

      {/* 2. THE NEW STREAMLINED CONTENT MATRIX */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* LEFT COLUMN: MISSION BLOCK (Takes 7 columns for a beautiful wide screen ratio) */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-7 bg-pure-white/[0.02] border border-white/5 rounded-[2.5rem] p-8 md:p-12 flex flex-col justify-between gap-12 group hover:border-brand-lime/20 transition-all duration-500"
        >
          <div className="space-y-6">
            <div className="w-12 h-12 rounded-2xl bg-brand-lime/10 border border-brand-lime/20 flex items-center justify-center">
              <Target className="text-brand-lime" size={22} />
            </div>
            <h3 className="text-3xl md:text-4xl font-bebas tracking-tight text-pure-white uppercase">
              Mission: Guide You Until Reach <br className="hidden sm:block" />
              The <span className="text-brand-lime">Next Level.</span>
            </h3>
            <p className="text-pure-white/50 font-sans text-sm md:text-base leading-relaxed max-w-xl">
              Our mission is to empower individuals and businesses to navigate evolving trends, unlock new opportunities, and achieve lasting growth by providing actionable insights and practical strategies.
            </p>
          </div>

          {/* Dual Stat Rows Breakdown */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-8 border-t border-white/5">
            <div className="space-y-2">
              <h4 className="text-5xl font-bebas text-brand-lime tracking-tight">567M</h4>
              <p className="font-sans text-xs font-bold text-pure-white/80 uppercase tracking-wider">Followers Gained</p>
              <p className="font-sans text-xs text-pure-white/40 leading-relaxed">
                The number of new followers gained over a specific period, reflecting audience growth and engagement.
              </p>
            </div>
            <div className="space-y-2">
              <h4 className="text-5xl font-bebas text-brand-mustard tracking-tight">98%+</h4>
              <p className="font-sans text-xs font-bold text-pure-white/80 uppercase tracking-wider">Engagement ROI</p>
              <p className="font-sans text-xs text-pure-white/40 leading-relaxed">
                Measures the return on investment from your engagement efforts, showing the value generated.
              </p>
            </div>
          </div>
        </motion.div>

        {/* RIGHT COLUMN: VISION BLOCK (Takes 5 columns) */}
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="lg:col-span-5 bg-pure-white/[0.02] border border-white/5 rounded-[2.5rem] p-8 md:p-12 flex flex-col justify-between gap-10 group hover:border-brand-mustard/20 transition-all duration-500"
        >
          <div className="space-y-6">
            <div className="w-12 h-12 rounded-2xl bg-brand-mustard/10 border border-brand-mustard/20 flex items-center justify-center">
              <Eye className="text-brand-mustard" size={22} />
            </div>
            <h3 className="text-3xl md:text-4xl font-bebas tracking-tight text-pure-white uppercase">
              Vision: Inspire Growth & <br />
              Empower <span className="text-brand-mustard">Excellence.</span>
            </h3>
            <div className="space-y-4 text-pure-white/50 font-sans text-sm leading-relaxed">
              <p>
                Our vision is to inspire individuals and businesses to embrace change, seize new opportunities, and thrive sustainably through innovation, adaptability, and strategic growth.
              </p>
              <p>
                We aim to create a future where adaptability and innovation drive success, empowering everyone to reach their full potential.
              </p>
            </div>
          </div>

          {/* Interactive Button Anchor Link CTA */}
          <div className="pt-6">
            <button 
              onClick={scrollToContact}
              className="inline-flex items-center gap-3 w-full sm:w-auto bg-brand-mustard text-brand-green font-bold font-sans text-sm px-8 py-4 rounded-full hover:bg-brand-lime transition-all transform hover:scale-105 group-hover:shadow-[0_0_25px_rgba(244,201,93,0.25)]"
            >
              <span>Work With Us</span>
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </motion.div>

      </div>
    </section>
  );
}