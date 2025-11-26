import React from 'react';
import { createRoot } from 'react-dom/client';
import Hero from './components/Hero';
import Framework from './components/Framework';
import Services from './components/Services';
import Library from './components/Library';
import YouTubeSection from './components/YouTubeSection';
import OracleChat from './components/OracleChat';

const App = () => {
  return (
    <div className="bg-[#1a1412] min-h-screen text-[#eaddcf] selection:bg-purple-900 selection:text-white overflow-x-hidden">
      <Hero />
      <Framework />
      <Services />
      <Library />
      <YouTubeSection />
      <OracleChat />
      
      <footer className="py-12 bg-[#15100e] text-center border-t border-white/5">
        <p className="font-display text-amber-200/50 text-lg mb-2">The Yoniverse Sanctuary</p>
        <p className="font-sans text-xs tracking-widest uppercase text-stone-600">
          &copy; {new Date().getFullYear()} Beayonie. All rights reserved.
        </p>
      </footer>
    </div>
  );
};

const container = document.getElementById('root');
if (container) {
  const root = createRoot(container);
  root.render(<App />);
}