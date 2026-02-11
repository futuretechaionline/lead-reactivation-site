
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 border-t border-white/5 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-sm">L</span>
              </div>
              <span className="text-xl font-bold tracking-tight">LeadReactivate</span>
            </div>
            <p className="text-slate-400 max-w-sm mb-6 leading-relaxed">
              We specialize in turning dormant data into active revenue. Our AI-driven systems are designed for high-growth agencies and service providers who demand maximum ROI.
            </p>
            <div className="flex gap-4">
              <a href="https://futuretechai.great-site.net/about/" target="_blank" rel="noopener noreferrer" className="text-blue-400 text-sm hover:underline font-medium">Learn more about FutureTech AI →</a>
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-6">Platform</h4>
            <ul className="space-y-4 text-slate-400 text-sm">
              <li><a href="#features" className="hover:text-blue-400 transition-colors">Features</a></li>
              <li><a href="#pricing" className="hover:text-blue-400 transition-colors">Pricing</a></li>
              <li><a href="#calculator" className="hover:text-blue-400 transition-colors">ROI Calculator</a></li>
              <li><a href="https://futuretechai.great-site.net/about/" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 transition-colors">About FutureTech AI</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6">Company</h4>
            <ul className="space-y-4 text-slate-400 text-sm">
              <li><a href="https://futuretechai.great-site.net/about/" className="hover:text-blue-400 transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Terms of Service</a></li>
              <li><a href="mailto:hello@leadreactivate.pro" className="hover:text-blue-400 transition-colors">Contact Support</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 text-center text-slate-500 text-xs">
          © {new Date().getFullYear()} LeadReactivate Pro by FutureTech AI. Built with performance in mind.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
