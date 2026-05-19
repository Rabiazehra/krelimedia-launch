import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import LoadingScreen from "./components/LoadingScreen";
import Navbar from "./components/Navbar";
import MainHero from "./components/MainHero";
import ServicesPage from "./components/ServicesPage";
import PortfolioGrid from "./components/PortfolioGrid";
import About from "./components/About";
import Team from "./components/Team";
import FAQ from "./components/FAQ";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <div className="min-h-screen bg-brand-green text-pure-white selection:bg-brand-mustard/30 selection:text-brand-lime scroll-smooth">
      <AnimatePresence mode="wait">
        {isLoading ? (
          <LoadingScreen key="loader" onComplete={() => setIsLoading(false)} />
        ) : (
          <motion.div
            key="main"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.215, 0.61, 0.355, 1] }}
            className="relative"
          >
            {/* Fixed Global Navigation */}
            <Navbar />

            <main className="relative">
              {/* Hero Section */}
              <section id="home">
                <MainHero />
              </section>

              {/* Dedicated Full-Scale Services Deep Dive */}
              <div id="services">
                <ServicesPage />
              </div>

              {/* Portfolio / Features Section */}
              <section id="features" className="py-24 bg-pure-white/5">
                <PortfolioGrid />
              </section>

              {/* About Section */}
              <section id="about" className="bg-brand-green">
                <About />
              </section>

              {/* Team Section */}
              <section id="team">
                <Team />
              </section>

              {/* FAQ Section */}
              <section id="faq" className="bg-pure-white/5">
                <FAQ />
              </section>

              {/* Contact Form Section */}
              <section id="contact" className="bg-brand-green">
                <Contact />
              </section>
            </main>

            {/* Global Footer */}
            <Footer />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}