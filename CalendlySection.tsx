
import React, { useEffect, useRef } from 'react';

declare global {
  interface Window {
    Calendly: any;
  }
}

const CalendlySection: React.FC = () => {
  const calendlyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Load Calendly script if not already loaded
    const loadCalendly = () => {
      const script = document.createElement('script');
      script.src = 'https://assets.calendly.com/assets/external/widget.js';
      script.async = true;
      script.onload = () => {
        console.log('✅ Calendly script loaded');
        initializeCalendly();
      };
      document.head.appendChild(script);
    };

    // Initialize Calendly widget
    const initializeCalendly = () => {
      if (window.Calendly && calendlyRef.current) {
        window.Calendly.initInlineWidget({
          url: 'https://calendly.com/futuretech-ai/free-discovery-call?hide_event_type_details=1&hide_gdpr_banner=1',
          parentElement: calendlyRef.current,
          prefill: {},
          utm: {}
        });
        console.log('✅ Calendly widget initialized');
      }
    };

    // Check if Calendly is already loaded
    if (window.Calendly) {
      initializeCalendly();
    } else {
      loadCalendly();
    }
  }, []);

  return (
    <div className="max-w-5xl mx-auto px-6">
      <div className="text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-extrabold mb-4 tracking-tight">Ready to Revive Your Revenue?</h2>
        <p className="text-slate-400 max-w-2xl mx-auto text-lg leading-relaxed">
          Book a 15-minute discovery call. No pressure, just a transparent audit of your lead database potential and a live demo of the AI workflow.
        </p>
        
        <div className="mt-8 flex flex-wrap justify-center gap-6 text-sm font-medium text-slate-500">
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
            100% Free Consultation
          </div>
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
            No Credit Card Required
          </div>
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
            Zero Sales Pressure
          </div>
        </div>
      </div>
      
      <div className="relative glass rounded-[2.5rem] border border-white/10 overflow-hidden shadow-2xl bg-slate-900/40">
        {/* Calendly Inline Widget Container */}
        <div 
          ref={calendlyRef}
          className="calendly-inline-widget" 
          style={{ minWidth: '320px', height: '700px', width: '100%' }}
        ></div>
      </div>
      
      <div className="mt-12 p-8 glass rounded-3xl border border-blue-500/20 text-center max-w-2xl mx-auto">
        <p className="text-slate-300 font-medium italic">
          "The discovery call was eye-opening. They showed me exactly how much money I was leaving on the table. No pushy sales, just pure data."
        </p>
        <div className="mt-4 flex items-center justify-center gap-3">
          <img src="https://picsum.photos/seed/user-44/100/100" className="w-10 h-10 rounded-full border-2 border-blue-500/30" alt="Client" />
          <div className="text-left">
            <div className="text-white font-bold text-sm leading-none">Jameson R.</div>
            <div className="text-slate-500 text-xs mt-1">SaaS Founder</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CalendlySection;
