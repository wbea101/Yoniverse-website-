import React from 'react';
import { ChevronDown, Sparkles } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay - Forest/Sanctuary vibe */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1511497584788-876760111969?q=80&w=2000&auto=format&fit=crop" 
          alt="Magical Forest Sanctuary" 
          className="w-full h-full object-cover opacity-30 filter sepia-[.2] contrast-125"
        />
        {/* Deep Mystical Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#1a0f0d] via-[#2d1b2e]/50 to-[#1a0f0d]"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto space-y-8 animate-in fade-in duration-1000">
        <div className="inline-flex items-center justify-center gap-3 animate-float mb-4">
            <span className="text-2xl md:text-3xl filter drop-shadow-glow">🌿</span>
            <span className="text-2xl md:text-3xl filter drop-shadow-glow">🦋</span>
            <span className="text-2xl md:text-3xl filter drop-shadow-glow">🔮</span>
        </div>
        
        <h1 className="font-display text-5xl md:text-7xl lg:text-8xl text-[#eaddcf] tracking-wider drop-shadow-2xl">
          The Yoniverse
          <span className="block text-3xl md:text-5xl mt-2 text-purple-300/80 font-serif italic">Sanctuary</span>
        </h1>

        <div className="w-24 h-1 bg-gradient-to-r from-transparent via-purple-600 to-transparent mx-auto my-6"></div>

        <p className="font-serif text-xl md:text-2xl text-[#d7ccc8] leading-relaxed max-w-2xl mx-auto">
          "A private, cozy, and mysterious space for the <span className="text-purple-300">Fairy Oracle</span> within you."
        </p>
        
        <p className="font-sans text-sm md:text-base text-emerald-100/60 tracking-widest uppercase">
          Teaching women the magic of their womb through <br/> 
          <span className="text-amber-200 font-bold">Animal Body</span> & <span className="text-amber-200 font-bold">God Body</span>
        </p>
        
        <div className="pt-10 flex flex-col md:flex-row gap-6 justify-center items-center">
           <a 
             href="#framework"
             className="px-8 py-3 border border-purple-500/30 bg-purple-900/20 backdrop-blur-sm rounded-full text-purple-100 hover:bg-purple-800/40 hover:border-purple-400 transition-all duration-300 font-sans tracking-widest text-sm uppercase shadow-[0_0_15px_rgba(88,28,135,0.3)]"
           >
             Discover the Magic
           </a>
           <a 
             href="#youtube-course"
             className="flex items-center gap-2 text-amber-200/80 hover:text-amber-100 transition-colors font-serif italic"
           >
             <Sparkles className="w-4 h-4" /> Watch the Course
           </a>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce text-stone-600">
        <ChevronDown className="w-8 h-8" />
      </div>
    </section>
  );
};

export default Hero;