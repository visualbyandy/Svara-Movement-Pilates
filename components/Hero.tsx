
import React, { useState, useEffect } from 'react';
import { ArrowDown } from 'lucide-react';
import { HERO_IMAGES } from '../constants';

const Hero: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 4500); // Change every 4,5 seconds

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative h-screen flex items-center justify-center overflow-hidden bg-neutral-900">
      {/* Background Carousel */}
      <div className="absolute inset-0 z-0">
        {HERO_IMAGES.map((img, index) => (
          <div 
            key={index}
            className={`absolute inset-0 bg-cover bg-center transition-opacity duration-[1500ms] ease-in-out transform scale-100 ${
              index === currentSlide ? 'opacity-100 scale-105' : 'opacity-0 scale-100'
            }`}
            style={{ 
              backgroundImage: `url("${img}")`,
              transitionProperty: 'opacity, transform'
            }}
          />
        ))}
      </div>
      
      {/* Enhanced Gradient Overlay for Text Readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/20 to-black/60 z-[1]" />
      
      <div className="container mx-auto px-6 relative z-10 text-center">
        <div className="inline-block px-5 py-2 mb-8 border border-white/20 rounded-full backdrop-blur-md bg-white/5 animate-fade-in">
          <span className="text-white text-[10px] md:text-xs uppercase tracking-[0.4em] font-light">Harmonizing Mind & Movement</span>
        </div>
        
        <h1 className="text-6xl sm:text-7xl md:text-9xl text-white mb-6 leading-[0.9] hero-text-shadow">
          Svara <br />
          <span className="italic font-light opacity-90">Movement</span>
        </h1>
        
        <p className="text-white/80 text-sm md:text-lg max-w-xl mx-auto mb-12 font-light leading-relaxed tracking-wide px-4">
          A sanctuary for conscious motion in Santa Monica. <br className="hidden md:block" />
          Reconnect with your rhythm through breath and purpose.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 md:gap-6 px-4">
          <button className="bg-white text-neutral-900 px-10 py-4 rounded-full text-[11px] uppercase tracking-[0.2em] hover:bg-svara-taupe hover:text-white transition-all duration-500 w-full sm:w-auto shadow-xl">
            Start Your Journey
          </button>
          <button className="backdrop-blur-md bg-white/10 border border-white/30 text-white px-10 py-4 rounded-full text-[11px] uppercase tracking-[0.2em] hover:bg-white/20 transition-all duration-500 w-full sm:w-auto">
            View Schedule
          </button>
        </div>
      </div>

      {/* Slide Indicators */}
      <div className="absolute bottom-20 left-1/2 -translate-x-1/2 z-10 flex gap-3">
        {HERO_IMAGES.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`h-1 transition-all duration-500 rounded-full ${
              index === currentSlide ? 'w-8 bg-white' : 'w-2 bg-white/30'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce text-white/40 z-10">
        <ArrowDown className="w-5 h-5" />
      </div>
    </div>
  );
};

export default Hero;
