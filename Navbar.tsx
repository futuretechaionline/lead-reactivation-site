
import React from 'react';

interface NavbarProps {
  isScrolled: boolean;
}

const Navbar: React.FC<NavbarProps> = ({ isScrolled }) => {
  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    if (id.startsWith('http')) return; // Allow external links
    e.preventDefault();
    const element = document.getElementById(id.replace('#', ''));
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-slate-950/90 backdrop-blur-md border-b border-white/10 py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-4 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          {/* Bright purple 'L' logo matching the screenshot */}
          <div className="w-10 h-10 bg-[#6366f1] rounded-lg flex items-center justify-center shadow-lg shadow-indigo-500/20">
            <span className="text-white font-bold text-xl">L</span>
          </div>
          {/* Logo text hidden or styled as placeholder if required, but usually present for UX */}
          <span className="text-xl font-bold tracking-tight text-white hidden sm:block">
            LeadReactivate
          </span>
        </div>

        <div className="flex items-center gap-8">
          <div className="hidden lg:flex items-center gap-8">
            <a href="#features" onClick={(e) => scrollToSection(e, '#features')} className="text-[15px] font-medium text-slate-300 hover:text-white transition-colors">Features</a>
            <a href="#pricing" onClick={(e) => scrollToSection(e, '#pricing')} className="text-[15px] font-medium text-slate-300 hover:text-white transition-colors">Pricing</a>
            <a href="#calculator" onClick={(e) => scrollToSection(e, '#calculator')} className="text-[15px] font-medium text-slate-300 hover:text-white transition-colors">ROI Calculator</a>
            <a href="https://futuretechai.great-site.net/about/" target="_blank" rel="noopener noreferrer" className="text-[15px] font-medium text-slate-300 hover:text-white transition-colors">About Us</a>
          </div>
          
          <a 
            href="#book-call" 
            onClick={(e) => scrollToSection(e, '#book-call')}
            className="px-6 py-2.5 bg-[#2563eb] hover:bg-blue-500 text-white rounded-full text-[15px] font-semibold transition-all shadow-lg shadow-blue-500/20 active:scale-95"
          >
            Book Discovery Call
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;