import React from "react";
import { motion } from "motion/react";
import { Terminal, Layers, Sparkles, BarChart3, ArrowRight, CheckCircle2, Cpu, Globe, Zap, ShieldCheck } from "lucide-react";

const DETAILED_SERVICES = [
  {
    icon: <Terminal className="text-brand-lime" size={32} />,
    title: "High-End Web Development",
    tag: "01 / CODE ARCHITECTURE",
    desc: "We engineer lightning-fast, secure, and infinitely scalable frontend environments. No templates, no bloated plugins—just clean, handcrafted engineering optimized for flawless user journeys.",
    deliverables: ["Custom React & Next.js Setup", "Fluid Framer Motion Interactions", "Pristine Responsive Layouts", "Headless CMS Integrations"],
    accent: "from-brand-lime/20 to-transparent"
  },
  {
    icon: <Layers className="text-brand-mustard" size={32} />,
    title: "Digital Asset Infrastructure",
    tag: "02 / ECOSYSTEMS",
    desc: "Turn creative property into high-yield transactional engines. We build specialized digital storefronts, member portals, and optimized asset delivery networks tailored to premium products.",
    deliverables: ["Automated Asset Delivery Networks", "Secure E-Commerce Checkouts", "Subscription & Membership Portals", "Custom API Orchestration"],
    accent: "from-brand-mustard/20 to-transparent"
  },
  {
    icon: <Sparkles className="text-brand-lime" size={32} />,
    title: "Premium Brand Identity",
    tag: "03 / VISUAL SYSTEMS",
    desc: "A great layout requires a powerful narrative. We design robust structural visual ecosystems, pristine typographic hierarchies, and conceptual brand directions that command authority.",
    deliverables: ["Typography & System Design", "Interactive Style Guidelines", "Vector Asset Asset Kits", "Visual Positioning Frameworks"],
    accent: "from-brand-lime/20 to-transparent"
  },
  {
    icon: <BarChart3 className="text-brand-mustard" size={32} />,
    title: "Performance & SEO Engine",
    tag: "04 / OPTIMIZATION",
    desc: "Visibility is binary—you are either ranking or you are invisible. We perform absolute code-level modifications to maximize structural search index rankings and retain top-tier speed metrics.",
    deliverables: ["100% Core Web Vitals Optimization", "Semantic HTML & Schema Markup", "Strategic Search Engine Mapping", "Server-Side Rendering Configurations"],
    accent: "from-brand-mustard/20 to-transparent"
  }
];

const PROCESS_STEPS = [
  { step: "01", title: "Discovery & Blueprint", desc: "We map out the system architecture, component structures, and user flow maps before a single line of production code is initiated." },
  { step: "02", title: "Design & Interaction Strategy", desc: "Crafting bespoke design system frames and wireframes that align strictly with your brand positioning goals." },
  { step: "03", title: "Production Grade Code", desc: "Transforming layouts into exceptionally clean, component-driven React architectures built for raw speed." },
  { step: "04", title: "Flawless Deployment", desc: "Rigorous system optimization checks, multi-device audits, and global hosting setup for instant delivery." }
];

export default function ServicesPage() {
  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="bg-brand-green min-h-screen text-pure-white pt-32 pb-24 overflow-hidden">
      
      {/* Editorial Page Hero Header */}
      <section className="relative max-w-7xl mx-auto px-6 mb-32 z-10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-lime/10 rounded-full blur-[120px] -z-10 pointer-events-none" />
        <div className="max-w-4xl">
          <motion.span 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-brand-lime font-mono text-xs uppercase tracking-[0.5em] block mb-6"
          >
            Krelimedia Services Catalog
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.8 }}
            className="text-6xl md:text-9xl font-bebas tracking-tighter leading-[0.9] mb-8"
          >
            Next-Gen Digital <br />
            <span className="text-brand-mustard">Capabilities.</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-pure-white/50 text-lg md:text-2xl font-sans max-w-2xl leading-relaxed"
          >
            We bridge the gap between heavy technical code optimization and elite, luxury design layout principles to build digital legacies.
          </motion.p>
        </div>
      </section>

      {/* Deep Dive Service Block Section */}
      <section className="max-w-7xl mx-auto px-6 space-y-16 mb-40">
        {DETAILED_SERVICES.map((service, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative group bg-pure-white/[0.01] border border-white/5 hover:border-white/10 rounded-[2.5rem] p-8 md:p-16 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center overflow-hidden transition-all duration-500"
          >
            {/* Ambient Background Glow Effect on Hover */}
            <div className={`absolute inset-0 bg-gradient-to-br ${service.accent} opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none -z-10`} />

            {/* Left Content Column */}
            <div className="lg:col-span-7 space-y-6">
              <span className="font-mono text-xs text-brand-lime tracking-widest block font-bold">
                {service.tag}
              </span>
              <div className="inline-flex p-4 bg-pure-white/[0.03] border border-white/10 rounded-2xl">
                {service.icon}
              </div>
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-pure-white">
                {service.title}
              </h2>
              <p className="text-pure-white/60 font-sans text-base md:text-lg leading-relaxed">
                {service.desc}
              </p>
            </div>

            {/* Right Deliverables Checklist Column */}
            <div className="lg:col-span-5 bg-pure-white/[0.02] border border-white/5 rounded-3xl p-6 md:p-8 space-y-4">
              <h4 className="text-[11px] font-mono tracking-widest text-pure-white/40 uppercase font-bold">
                Key Production Modules
              </h4>
              <ul className="space-y-3">
                {service.deliverables.map((item, dIdx) => (
                  <li key={dIdx} className="flex items-start gap-3 text-sm md:text-base text-pure-white/80 font-sans">
                    <CheckCircle2 size={18} className="text-brand-lime shrink-0 mt-1" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </section>

      {/* Production Workflow Process Section */}
      <section className="bg-pure-white/[0.02] border-y border-white/5 py-32 px-6 mb-40 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-20">
            <span className="text-brand-mustard font-mono text-xs uppercase tracking-widest block mb-4">ENGINEERING TIMELINE</span>
            <h2 className="text-5xl md:text-7xl font-bebas tracking-tighter text-pure-white">Our Execution Framework</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {PROCESS_STEPS.map((step, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className="relative bg-brand-green border border-white/10 rounded-3xl p-8 flex flex-col justify-between group hover:border-brand-lime/30 transition-colors"
              >
                <div>
                  <span className="text-6xl font-bebas tracking-tight text-pure-white/10 group-hover:text-brand-lime/20 transition-colors block mb-6">
                    {step.step}
                  </span>
                  <h3 className="text-xl font-bold text-pure-white mb-3 tracking-tight">
                    {step.title}
                  </h3>
                  <p className="text-pure-white/50 font-sans text-sm leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* conversion Action Call Block */}
      <section className="max-w-5xl mx-auto px-6 text-center">
        <div className="bg-gradient-to-b from-pure-white/[0.03] to-transparent border border-white/10 rounded-[3rem] p-12 md:p-20 relative overflow-hidden isolate">
          <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-brand-mustard/10 rounded-full blur-[80px] -z-10 pointer-events-none" />
          <div className="absolute -top-20 -right-20 w-64 h-64 bg-brand-lime/10 rounded-full blur-[80px] -z-10 pointer-events-none" />

          <h2 className="text-4xl md:text-7xl font-bebas tracking-tighter mb-6 text-pure-white">
            Ready to Build Your <span className="text-brand-lime">Web Legacy?</span>
          </h2>
          <p className="text-pure-white/50 text-base md:text-lg font-sans max-w-xl mx-auto mb-10 leading-relaxed">
            Drop us a message with your project goals, and let's craft a secure, ultra-performant framework that positions your ecosystem at the top.
          </p>
          <button 
            onClick={scrollToContact}
            className="inline-flex items-center gap-3 bg-brand-lime text-brand-green font-bold px-10 py-5 rounded-full text-base tracking-tight hover:bg-brand-lime/90 hover:scale-105 active:scale-95 transition-all shadow-xl shadow-brand-lime/10"
          >
            <span>Initiate Project Setup</span>
            <ArrowRight size={18} />
          </button>
        </div>
      </section>

    </div>
  );
}