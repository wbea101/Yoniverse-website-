import React from 'react';
import { Brain, Heart, Sparkles } from 'lucide-react';

const Framework: React.FC = () => {
  const steps = [
    {
      id: 1,
      title: "Mind",
      subtitle: "Animal Body Awareness",
      description: "Understanding the primal instincts and patterns that govern our thoughts. Clearing the mental clutter to hear the intuition.",
      icon: <Brain className="w-8 h-8 text-emerald-300" />,
      color: "border-emerald-800 bg-emerald-950/30"
    },
    {
      id: 2,
      title: "Body",
      subtitle: "Somatic Healing",
      description: "Nourishing the vessel. Reconnecting with the womb, the cycles, and the physical sensations of existence.",
      icon: <Heart className="w-8 h-8 text-rose-300" />,
      color: "border-rose-900 bg-rose-950/30"
    },
    {
      id: 3,
      title: "Soul",
      subtitle: "God Body Connection",
      description: "Ascending to the divine self. Integrating the mind and body to embody your true magical nature.",
      icon: <Sparkles className="w-8 h-8 text-amber-300" />,
      color: "border-amber-800 bg-amber-950/30"
    }
  ];

  return (
    <section id="framework" className="py-24 px-6 bg-stone-950 relative">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 space-y-4">
          <h2 className="font-display text-4xl text-amber-100">The Framework</h2>
          <p className="font-serif text-purple-200 text-lg">Three steps to becoming a magical being</p>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-purple-800 to-transparent mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <div 
              key={step.id} 
              className={`relative group p-8 rounded-2xl border ${step.color} backdrop-blur-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-purple-900/20`}
            >
              <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 w-12 h-12 bg-stone-900 border border-stone-700 rounded-full flex items-center justify-center z-10 shadow-lg group-hover:scale-110 transition-transform">
                {step.icon}
              </div>
              
              <div className="mt-6 text-center space-y-4">
                <h3 className="font-display text-2xl text-stone-200">{step.title}</h3>
                <h4 className="font-sans text-sm uppercase tracking-widest text-stone-500">{step.subtitle}</h4>
                <p className="font-serif text-stone-400 leading-relaxed">
                  {step.description}
                </p>
              </div>

              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-[2px] bg-stone-800 z-0"></div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Framework;