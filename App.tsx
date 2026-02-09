
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import ROICalculator from './components/ROICalculator';
import LeadUpload from './components/LeadUpload';
import CalendlySection from './components/CalendlySection';
import Pricing from './components/Pricing';
import Footer from './components/Footer';
import AIChatConsultant from './components/AIChatConsultant';

const App: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 overflow-x-hidden selection:bg-blue-500/30">
      <Navbar isScrolled={isScrolled} />
      
      <main>
        <Hero />
        
        <section id="features" className="py-24 bg-slate-900/50">
          <Features />
        </section>

        <section id="pricing" className="py-24 relative">
          <Pricing />
        </section>

        <section id="calculator" className="py-24 relative overflow-hidden bg-slate-900/30">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-blue-600/5 blur-[120px] rounded-full pointer-events-none" />
          <ROICalculator />
        </section>

        <section id="automation" className="py-24">
          <LeadUpload />
        </section>

        <section id="book-call" className="py-24 bg-slate-900/50">
          <CalendlySection />
        </section>
      </main>

      <Footer />
      <AIChatConsultant />
    </div>
  );
};

export default App;
