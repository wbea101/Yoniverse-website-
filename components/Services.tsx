import React from 'react';
import { Moon, Sun, Star, Eye } from 'lucide-react';

const Services: React.FC = () => {
  const services = [
    {
      title: "Womb Astrology",
      description: "Decode the celestial blueprint of your feminine energy. Understand your moon sign and venus placement through the lens of the womb.",
      icon: <Moon className="w-10 h-10 text-purple-200" />,
      color: "from-purple-900/40 to-stone-900"
    },
    {
      title: "Tarot & Oracle",
      description: "A private reading to illuminate your path. We use the cards to speak to your Spirit Guides and uncover hidden truths.",
      icon: <Eye className="w-10 h-10 text-emerald-200" />,
      color: "from-emerald-900/40 to-stone-900"
    },
    {
      title: "Human Design",
      description: "Discover your energetic blueprint. Learn how to make decisions correctly as your unique self using the God Body framework.",
      icon: <Sun className="w-10 h-10 text-amber-200" />,
      color: "from-amber-900/40 to-stone-900"
    }
  ];

  return (
    <section className="py-24 px-6 bg-[#261C19] relative">
      <div className="absolute top-0 inset-x-0 h-20 bg-gradient-to-b from-[#1f1614] to-transparent"></div>
      
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 relative z-10">
          <span className="text-purple-400 font-sans text-sm tracking-[0.3em] uppercase mb-2 block">Sacred Offerings</span>
          <h2 className="font-display text-4xl md:text-5xl text-amber-100 mb-6">Spiritual Readings</h2>
          <p className="text-[#aca19d] font-serif italic max-w-xl mx-auto">
            "I call myself the Fairy Oracle. I am here to help you navigate the mystery."
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {services.map((service, idx) => (
            <div key={idx} className={`group relative p-1 rounded-2xl bg-gradient-to-br ${service.color} hover:scale-[1.02] transition-all duration-500`}>
              <div className="absolute inset-0 bg-stone-950/80 rounded-2xl"></div>
              
              <div className="relative h-full p-8 flex flex-col items-center text-center rounded-xl border border-white/5 group-hover:border-white/10 transition-colors">
                <div className="mb-6 p-4 rounded-full bg-white/5 border border-white/10 shadow-lg group-hover:shadow-purple-500/20 transition-all duration-500">
                  {service.icon}
                </div>
                
                <h3 className="font-display text-2xl text-[#eaddcf] mb-4 group-hover:text-white transition-colors">
                    {service.title}
                </h3>
                
                <p className="text-[#aca19d] font-serif leading-relaxed mb-8 flex-grow">
                  {service.description}
                </p>
                
                <button className="w-full py-3 border border-stone-700 rounded-lg text-stone-300 font-sans text-xs uppercase tracking-widest hover:bg-white/5 hover:text-white hover:border-stone-500 transition-all">
                  Book Reading
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;