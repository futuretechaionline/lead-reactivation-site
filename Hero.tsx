
import React, { useState, useRef, useEffect } from 'react';

const Hero: React.FC = () => {
  const VIDEO_ID = "zJcRxVLO51k"; 
  const YOUTUBE_URL = `https://www.youtube.com/embed/${VIDEO_ID}?autoplay=1&mute=1&loop=1&playlist=${VIDEO_ID}&playsinline=1&controls=0&rel=0&modestbranding=1&enablejsapi=1`;
  
  const [showPlayButton, setShowPlayButton] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    // Check if autoplay worked after a delay
    const timer = setTimeout(() => {
      // Show play button as fallback for browsers that block autoplay
      setShowPlayButton(true);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  const handlePlayClick = () => {
    setShowPlayButton(false);
    // Reload iframe with autoplay
    if (iframeRef.current) {
      iframeRef.current.src = YOUTUBE_URL;
    }
  };

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="pt-32 pb-20 px-6 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-600/10 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center relative z-10">
        <div className="text-center lg:text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold uppercase tracking-wider mb-6 shadow-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
            </span>
            Performance-Based Reactivation
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold leading-[1.1] mb-6 tracking-tight">
            Turn Your <span className="gradient-text">Dead Leads</span> Into New Sales.
          </h1>
          <p className="text-lg md:text-xl text-slate-400 mb-10 max-w-xl mx-auto lg:mx-0 leading-relaxed">
            Stop letting valuable opportunities rot in your database. We wake up dormant leads and convert them for a <span className="text-white font-bold">nominal $199 fee</span> only when we book a meeting.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start relative">
            <a 
              href="#automation" 
              onClick={(e) => scrollToSection(e, 'automation')}
              className="px-8 py-4 bg-white text-slate-950 rounded-xl font-bold text-lg hover:bg-slate-200 transition-all flex items-center justify-center gap-2 shadow-lg shadow-white/5 active:scale-95 cursor-pointer z-30"
            >
              Start Reactivation Portal
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6" /></svg>
            </a>
            <a 
              href="#pricing" 
              onClick={(e) => scrollToSection(e, 'pricing')}
              className="px-8 py-4 bg-slate-800 text-white rounded-xl font-bold text-lg hover:bg-slate-700 transition-all border border-slate-700 active:scale-95 cursor-pointer z-30"
            >
              View $199 Pricing
            </a>
          </div>
        </div>

        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl blur opacity-25 group-hover:opacity-40 transition duration-1000"></div>
          
          <div className="relative aspect-video rounded-2xl overflow-hidden glass shadow-2xl bg-black border border-white/5">
            {/* YouTube Embed */}
            <iframe
              ref={iframeRef}
              src={YOUTUBE_URL}
              className="absolute inset-0 w-full h-full"
              title="YouTube Background Video"
              frameBorder="0"
              allow="autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
            
            {/* Live Indicator Overlay */}
            <div className="absolute top-4 left-4 pointer-events-none z-10">
              <div className="bg-red-600 text-white text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-sm flex items-center gap-1.5 shadow-lg">
                <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse"></span>
                System Walkthrough
              </div>
            </div>

            {/* Play Button Overlay (for browsers that block autoplay) */}
            {showPlayButton && (
              <div 
                className="absolute inset-0 z-20 flex items-center justify-center bg-black/20 cursor-pointer backdrop-blur-sm"
                onClick={handlePlayClick}
              >
                <div className="w-20 h-20 bg-white/90 rounded-full flex items-center justify-center hover:bg-white hover:scale-110 transition-all shadow-2xl">
                  <svg className="w-10 h-10 text-blue-600 ml-1" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z"/>
                  </svg>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
