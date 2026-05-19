import { motion } from "framer-motion";
import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", phone: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    // CHANGED: Added min-h-screen, flex, and justify-center to force full screen height
    <section id="contact" className="min-h-screen py-32 px-6 max-w-4xl mx-auto flex flex-col justify-center text-center">
      {/* Centered Heading Layout matching the screenshot */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mb-12"
      >
        <h2 className="text-5xl md:text-7xl font-serif italic text-pure-white mb-4">
          Get in Touch
        </h2>
        <p className="text-pure-white/60 text-base md:text-lg max-w-xl mx-auto font-sans">
          Have a vision or just want to share the creative love? Drop us a line.
        </p>
      </motion.div>

      {/* Form Container */}
      <motion.form
        onSubmit={handleSubmit}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="space-y-6 text-left max-w-3xl mx-auto w-full"
      >
        {/* Row 1: Name and Phone Number Side-by-Side */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex flex-col gap-2">
            <label htmlFor="name" className="text-[11px] font-bold tracking-widest text-pure-white uppercase pl-1">
              Name *
            </label>
            <input
              type="text"
              id="name"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="Enter your name"
              className="w-full bg-pure-white/[0.03] border border-white/10 rounded-2xl px-5 py-4 text-pure-white placeholder-pure-white/20 text-sm focus:outline-none focus:border-brand-lime focus:bg-pure-white/[0.05] transition-all"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="phone" className="text-[11px] font-bold tracking-widest text-pure-white uppercase pl-1">
              Phone Number
            </label>
            <input
              type="tel"
              id="phone"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              placeholder="Enter phone number"
              className="w-full bg-pure-white/[0.03] border border-white/10 rounded-2xl px-5 py-4 text-pure-white placeholder-pure-white/20 text-sm focus:outline-none focus:border-brand-lime focus:bg-pure-white/[0.05] transition-all"
            />
          </div>
        </div>

        {/* Row 2: Full Width Email */}
        <div className="flex flex-col gap-2">
          <label htmlFor="email" className="text-[11px] font-bold tracking-widest text-pure-white uppercase pl-1">
            E-mail *
          </label>
          <input
            type="email"
            id="email"
            required
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            placeholder="Enter your email"
            className="w-full bg-pure-white/[0.03] border border-white/10 rounded-2xl px-5 py-4 text-pure-white placeholder-pure-white/20 text-sm focus:outline-none focus:border-brand-lime focus:bg-pure-white/[0.05] transition-all"
          />
        </div>

        {/* Row 3: Full Width Message Block */}
        <div className="flex flex-col gap-2">
          <label htmlFor="message" className="text-[11px] font-bold tracking-widest text-pure-white uppercase pl-1">
            Message *
          </label>
          <textarea
            id="message"
            required
            rows={6}
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            placeholder="Write your message here..."
            className="w-full bg-pure-white/[0.03] border border-white/10 rounded-2xl px-5 py-4 text-pure-white placeholder-pure-white/20 text-sm focus:outline-none focus:border-brand-lime focus:bg-pure-white/[0.05] transition-all resize-none"
          />
        </div>

        {/* Submit Action Button */}
        <div className="pt-4">
          <button
            type="submit"
            className="w-full bg-brand-lime hover:bg-brand-lime/90 text-brand-green font-bold tracking-widest text-xs uppercase py-4 rounded-xl transition-all shadow-lg"
          >
            {submitted ? "Message Sent!" : "Send Message"}
          </button>
        </div>
      </motion.form>
    </section>
  );
}