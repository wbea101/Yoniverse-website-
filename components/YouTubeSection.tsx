import React from 'react';
import { Youtube, ExternalLink, PlayCircle } from 'lucide-react';

const YouTubeSection: React.FC = () => {
  return (
    <section id="youtube-course" className="py-24 px-6 bg-[#1f1614] border-t border-purple-900/20 relative">
       {/* Decorative glow */}
       <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-1 bg-gradient-to-r from-transparent via-purple-900 to-transparent blur-sm"></div>

      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-12 items-center">
        
        <div className="lg:w-1/2 space-y-8">
          <div className="flex items-center gap-3 text-red-400">
            <Youtube className="w-6 h-6" />
            <span className="font-sans text-xs tracking-[0.2em] uppercase">Featured Course</span>
          </div>
          
          <h2 className="font-display text-4xl text-amber-100 leading-tight">
            Mind, Body & Soul <br/>
            <span className="text-purple-400 italic">Healing & Nourishment</span>
          </h2>
          
          <p className="font-serif text-stone-400 text-lg leading-relaxed">
            Dive deep into the <strong>Animal Body & God Body</strong> framework. 
            This free course guides you through the 3 steps of becoming a magical being.
            Unearth your intuition, heal your somatic vessel, and connect to the divine.
          </p>

          <a 
            href="http://www.youtube.com/@Beayonie" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-6 py-3 bg-red-900/20 border border-red-900/50 hover:bg-red-900/40 hover:border-red-800 text-red-100 rounded-lg transition-all group"
          >
            <span>Visit @Beayonie Channel</span>
            <ExternalLink className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        {/* Video Embed */}
        <div className="lg:w-1/2 w-full">
          <div className="relative aspect-video rounded-xl overflow-hidden shadow-2xl shadow-purple-900/20 border border-stone-800 bg-stone-900 group">
            <iframe 
              className="absolute inset-0 w-full h-full"
              src="https://www.youtube.com/embed/GVazRGmmRAc?si=uyVezy-L0ypu96-d" 
              title="Animal Body and God Body Course"
              frameBorder="0" 
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
              allowFullScreen
            ></iframe>
          </div>
          <div className="mt-4 flex justify-between items-center text-sm text-stone-500 font-sans">
            <span>Video Duration: 20 mins</span>
            <span className="flex items-center gap-1 text-emerald-600/60"><PlayCircle className="w-3 h-3" /> Healing Session</span>
          </div>
        </div>

      </div>
    </section>
  );
};

export default YouTubeSection;