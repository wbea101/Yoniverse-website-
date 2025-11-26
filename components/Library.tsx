import React from 'react';
import { BookOpen, Coffee, Sparkles, Calendar, Clock, Heart } from 'lucide-react';

const Library: React.FC = () => {
  const books = [
    { title: "Women Who Run With the Wolves", author: "Clarissa Pinkola Estés", spineColor: "bg-[#2e1a14]", gemColor: "bg-emerald-500" },
    { title: "The Body Keeps the Score", author: "Bessel van der Kolk", spineColor: "bg-[#1a142e]", gemColor: "bg-purple-500" },
    { title: "Sister Outsider", author: "Audre Lorde", spineColor: "bg-[#0f2214]", gemColor: "bg-amber-500" },
    { title: "All About Love", author: "bell hooks", spineColor: "bg-[#2d1b1b]", gemColor: "bg-rose-500" },
  ];

  return (
    <section className="py-24 px-6 bg-[#181210] relative overflow-hidden">
        {/* Deep texture */}
      <div className="absolute inset-0 opacity-10 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/black-linen.png')]"></div>
      
      <div className="max-w-6xl mx-auto relative z-10 flex flex-col md:flex-row gap-16 items-center">
        
        {/* Text Side */}
        <div className="md:w-1/2 space-y-8 order-2 md:order-1">
          <div className="flex items-center gap-4 text-emerald-600 mb-2 animate-pulse-slow">
            <Sparkles className="w-5 h-5" />
            <span className="text-sm font-bold tracking-widest uppercase">The Yoniverse Book Club</span>
          </div>
          <h2 className="font-display text-4xl md:text-5xl text-[#eaddcf] leading-tight drop-shadow-lg">
            Ancient Wisdom for the <br/> <span className="text-purple-400 italic">Modern Witch</span>
          </h2>
          <p className="font-serif text-[#aca19d] text-lg leading-relaxed border-l-2 border-purple-900/50 pl-6">
            Join our private sessions where we read to remember who we are. 
            We use the stories to unlock the <strong className="text-amber-200">Animal Body</strong> and <strong className="text-amber-200">God Body</strong> within.
          </p>

          <div className="flex flex-wrap gap-6 text-sm font-sans tracking-widest text-emerald-600/80 uppercase">
             <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <span>Monthly New Moon Gatherings</span>
             </div>
             <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                <span>90 Minute Sessions</span>
             </div>
          </div>
          
          <div className="bg-[#231815] p-6 rounded-xl border border-stone-800 shadow-inner relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-5">
                <BookOpen className="w-24 h-24" />
            </div>
            <h3 className="text-amber-200 font-display mb-4">Sanctuary Session Details:</h3>
            <ul className="space-y-4 font-serif text-stone-400">
                <li className="flex items-start gap-3">
                    <Heart className="w-5 h-5 text-rose-800 mt-1" />
                    <span><strong>Healing & Nourishment:</strong> A safe container to process the text through mind, body, and soul.</span>
                </li>
                <li className="flex items-start gap-3">
                    <Coffee className="w-5 h-5 text-amber-700 mt-1" />
                    <span><strong>Cozy Atmosphere:</strong> Bring your tea, your blanket, and your open heart.</span>
                </li>
                <li className="flex items-start gap-3">
                    <Sparkles className="w-5 h-5 text-purple-700 mt-1" />
                    <span><strong>Oracle Insights:</strong> Every session ends with a collective Tarot reading for the group.</span>
                </li>
            </ul>
          </div>
          
          <button className="px-8 py-4 bg-gradient-to-r from-purple-950 to-stone-900 border border-purple-700/50 text-purple-100 rounded-sm hover:scale-105 transition-transform duration-300 font-display shadow-lg w-full md:w-auto">
            Join the Circle
          </button>
        </div>

        {/* Books Visual */}
        <div className="md:w-1/2 w-full perspective-1000 order-1 md:order-2">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {books.map((book, idx) => (
            <div 
              key={idx} 
              className={`relative h-64 rounded-r-lg rounded-l-sm shadow-2xl transform transition-all duration-500 hover:-translate-y-2 hover:shadow-purple-900/20 ${book.spineColor} flex flex-col justify-between p-1 group border-l-2 border-stone-600`}
            >
              {/* Ornate Spine Pattern Overlay */}
              <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/arabesque.png')] mix-blend-overlay"></div>
              
              {/* Gold leaf styling */}
              <div className="absolute top-4 left-4 right-4 h-[1px] bg-gradient-to-r from-transparent via-amber-500/50 to-transparent"></div>
              <div className="absolute bottom-4 left-4 right-4 h-[1px] bg-gradient-to-r from-transparent via-amber-500/50 to-transparent"></div>

              {/* Gemstone */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-16 border-2 border-amber-600/40 rounded-full flex items-center justify-center bg-stone-950/50">
                <div className={`w-8 h-10 rounded-full ${book.gemColor} shadow-[0_0_15px_rgba(255,255,255,0.2)] opacity-80 group-hover:opacity-100 transition-opacity`}></div>
              </div>

              <div className="relative z-10 h-full flex flex-col justify-between p-4 bg-gradient-to-r from-black/60 to-transparent rounded-r-lg">
                <div className="font-display text-amber-100/90 text-lg font-bold text-center leading-tight drop-shadow-md pt-2">
                    {book.title}
                </div>
                <div className="font-sans text-stone-400 text-xs text-center uppercase tracking-widest pb-2">
                    {book.author}
                </div>
              </div>
            </div>
          ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Library;