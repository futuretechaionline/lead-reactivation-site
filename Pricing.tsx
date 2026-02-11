
import React from 'react';

const Pricing: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-6">
      <div className="text-center mb-16">
        <div className="inline-block px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-bold uppercase tracking-widest mb-4">
          The Success-Only Economy
        </div>
        <h2 className="text-4xl md:text-5xl font-extrabold mb-6">No Bookings, No Charges.</h2>
        <p className="text-slate-400 max-w-2xl mx-auto text-lg leading-relaxed">
          Our success is tied to yours. We only win when you have a <span className="text-white font-bold">ready-to-buy lead</span> on your calendar.
        </p>
      </div>

      <div className="max-w-4xl mx-auto">
        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-[2.5rem] blur opacity-25 group-hover:opacity-40 transition duration-1000"></div>
          
          <div className="relative glass rounded-[2.5rem] p-10 md:p-16 border border-white/10 bg-slate-900/60 overflow-hidden">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-3xl font-bold mb-4">Performance Plan</h3>
                <p className="text-slate-400 mb-8 leading-relaxed">
                  Turn your "dead" database into gold. No more wasting budget on outreach that doesn't convert.
                </p>
                
                <ul className="space-y-4">
                  {[
                    "No response = No payout guaranteed",
                    "AI behavioral email sequences",
                    "Direct connectivity to your CRM/WhatsApp",
                    "Customized offer scripts",
                    "Full reactivation dashboard"
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-center gap-3 text-slate-200">
                      <div className="flex-shrink-0 w-5 h-5 bg-green-500/20 rounded-full flex items-center justify-center">
                        <svg className="w-3.5 h-3.5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                      </div>
                      <span className="text-sm font-medium">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="text-center p-8 bg-blue-600/10 rounded-3xl border border-blue-500/20 shadow-2xl relative">
                <div className="absolute top-0 right-0 bg-blue-500 text-[10px] font-black uppercase px-3 py-1 rounded-bl-xl tracking-tighter text-white">Value Model</div>
                <div className="text-slate-400 font-medium mb-2 uppercase tracking-tighter text-xs">Very Nominal Performance Fee</div>
                <div className="flex items-baseline justify-center gap-1 mb-4">
                  <span className="text-7xl font-black text-white">$199</span>
                  <span className="text-slate-400 font-semibold">/booking</span>
                </div>
                <div className="bg-blue-500/20 text-blue-400 text-xs font-bold py-1.5 px-4 rounded-full w-fit mx-auto mb-8 uppercase tracking-widest border border-blue-500/30">
                  Zero Risk Payout
                </div>
                
                <a 
                  href="#automation" 
                  className="block w-full py-4 bg-white text-slate-950 rounded-xl font-extrabold text-lg hover:bg-blue-50 transition-all shadow-lg active:scale-95"
                >
                  Start Your Campaign
                </a>
                <p className="mt-4 text-[10px] text-slate-500 leading-tight">
                  *No active lead or no response = no paidout. A nominal setup fee applies for custom domain warm-up and CRM syncing.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 text-center">
          <p className="text-slate-500 text-sm">
            Interested in high-volume whitelabeling? <a href="#book-call" className="text-blue-400 hover:underline font-bold">Book a call</a> to discuss enterprise rates.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Pricing;
