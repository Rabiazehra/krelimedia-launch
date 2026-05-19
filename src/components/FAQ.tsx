import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Plus, Minus } from "lucide-react";

const FAQS = [
  {
    question: "What industries do you specialize in?",
    answer: "We work across various sectors including Fintech, SaaS, E-commerce, and Creative Agencies. Our approach is tailored to the unique narrative of each brand."
  },
  {
    question: "How long does a typical project take?",
    answer: "Project timelines vary based on complexity, but most high-end landing pages are completed within 4-6 weeks from initial discovery to final deployment."
  },
  {
    question: "Do you offer post-launch support?",
    answer: "Absolutely. We provide strategic maintenance packages to ensure your digital experience remains performant, secure, and up-to-date with the latest technologies."
  },
  {
    question: "Can you help with brand identity as well?",
    answer: "Yes, our team includes award-winning brand strategists who can help define your visual identity, voice, and positioning from the ground up."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-32 px-6 max-w-4xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-5xl md:text-7xl font-bebas tracking-tighter mb-4 text-pure-white">Common Queries</h2>
        <p className="text-pure-white/40 font-medium">Everything you need to know about working with Krelimedia.</p>
      </div>

      <div className="space-y-4">
        {FAQS.map((faq, i) => (
          <div 
            key={i} 
            className="border-b border-pure-white/10 overflow-hidden"
          >
            <button
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
              className="w-full py-8 flex items-center justify-between text-left group"
            >
              <span className={`text-xl md:text-2xl font-bold transition-colors ${openIndex === i ? 'text-brand-lime' : 'text-pure-white/80 group-hover:text-pure-white'}`}>
                {faq.question}
              </span>
              <div className={`p-2 rounded-full border transition-all ${openIndex === i ? 'border-brand-lime bg-brand-lime text-brand-green rotate-180' : 'border-pure-white/10 text-pure-white'}`}>
                {openIndex === i ? <Minus size={20} /> : <Plus size={20} />}
              </div>
            </button>
            <AnimatePresence>
              {openIndex === i && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.4, ease: "easeInOut" }}
                >
                  <p className="pb-8 text-pure-white/50 leading-relaxed max-w-2xl">
                    {faq.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </section>
  );
}
