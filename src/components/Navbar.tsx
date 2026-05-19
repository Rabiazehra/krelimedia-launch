import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setIsMenuOpen(false);
    }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 1.2, duration: 1, ease: [0.215, 0.61, 0.355, 1] }}
        className="fixed top-0 left-0 w-full z-50 bg-brand-green/80 backdrop-blur-md border-b border-white/5 py-4 px-6 md:px-12 flex items-center justify-between"
      >
        {/* Logo */}
        <div 
          className="flex items-center gap-3 cursor-pointer" 
          onClick={() => scrollToSection('home')}
        >
          <img 
            src="./logo-green.png" 
            alt="Krelimedia" 
            className="h-8 w-auto object-contain"
            referrerPolicy="no-referrer"
          />
        </div>

        {/* Desktop Links - FIXED: Added Services link here */}
        <div className="hidden md:flex items-center gap-10">
          <NavLink onClick={() => scrollToSection('home')} label="Home" active />
          <NavLink onClick={() => scrollToSection('services')} label="Services" />
          <NavLink onClick={() => scrollToSection('features')} label="Features" />
          <NavLink onClick={() => scrollToSection('about')} label="About" />
          <NavLink onClick={() => scrollToSection('team')} label="Team" />
        </div>

        {/* Button & Mobile Toggle */}
        <div className="flex items-center gap-4">
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => scrollToSection('contact')}
            className="hidden sm:block bg-brand-lime text-brand-green px-8 py-3 rounded-full font-bold text-sm tracking-tight hover:shadow-[0_0_20px_rgba(156,224,105,0.4)] transition-shadow"
          >
            Contact US
          </motion.button>
          
          <button 
            className="md:hidden text-pure-white p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="fixed inset-0 z-40 bg-black flex flex-col items-center justify-center gap-8 md:hidden"
          >
            {/* Mobile Links - FIXED: Included 'services' in the mapping array */}
            <div className="flex flex-col items-center gap-8">
              {['home', 'services', 'features', 'about', 'team'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className="text-5xl font-bebas text-pure-white tracking-widest hover:text-brand-lime transition-colors capitalize"
                >
                  {item}
                </button>
              ))}
              <button 
                onClick={() => scrollToSection('contact')}
                className="mt-8 bg-brand-lime text-brand-green px-12 py-4 rounded-full font-bold text-lg"
              >
                Contact US
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function NavLink({ onClick, label, active = false }: { onClick: () => void, label: string, active?: boolean }) {
  return (
    <button
      onClick={onClick}
      className={`relative text-sm font-semibold tracking-tight transition-colors ${active ? 'text-brand-lime' : 'text-pure-white hover:text-brand-lime'}`}
    >
      {label}
    </button>
  );
}