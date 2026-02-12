
import React, { useEffect } from 'react';
import { Wind, ArrowLeft, Maximize2 } from 'lucide-react';
import { GALLERY_IMAGES } from '../constants';

interface GalleryProps {
  onBack: () => void;
}

const Gallery: React.FC<GalleryProps> = ({ onBack }) => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  return (
    <div className="min-h-screen bg-svara-beige pt-28 md:pt-40 pb-20 px-4 md:px-8">
      <div className="container mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 md:mb-20 gap-8">
          <div className="max-w-2xl animate-fade-in">
            <span className="text-[10px] uppercase tracking-[0.4em] text-svara-taupe mb-4 block font-semibold">Our Portfolio</span>
            <h1 className="text-5xl md:text-8xl text-neutral-900 mb-6 leading-tight">Studio <br/><span className="italic font-light">Atmosphere</span></h1>
            <p className="text-neutral-500 font-light max-w-sm leading-relaxed text-sm md:text-base">
              A visual journey through our Santa Monica sanctuary. Designed for focus, recovery, and serenity.
            </p>
          </div>
          <button 
            onClick={onBack}
            className="group flex items-center gap-3 bg-white px-6 py-3 md:px-8 md:py-4 rounded-full shadow-sm hover:shadow-xl transition-all border border-neutral-100 animate-fade-in"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            <span className="text-[10px] md:text-[11px] uppercase tracking-[0.2em] font-medium">Back Home</span>
          </button>
        </div>

        {/* Optimized Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10">
          {GALLERY_IMAGES.map((img, index) => (
            <div 
              key={index} 
              className={`group relative overflow-hidden rounded-[2.5rem] bg-white shadow-sm hover:shadow-2xl transition-all duration-700 animate-fade-in`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="aspect-[4/5] md:aspect-[3/4] overflow-hidden">
                <img 
                  src={img.url} 
                  alt={img.title} 
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-110"
                />
              </div>
              
              {/* Refined Overlay */}
              <div className="absolute inset-0 bg-neutral-900/40 opacity-0 group-hover:opacity-100 transition-all duration-700 flex flex-col justify-end p-8 md:p-12">
                <div className="translate-y-6 group-hover:translate-y-0 transition-transform duration-700 delay-100">
                  <h3 className="serif text-2xl md:text-3xl text-white mb-2">{img.title}</h3>
                  <p className="text-white/80 text-[10px] font-light tracking-[0.2em] uppercase">{img.caption}</p>
                </div>
                <div className="absolute top-6 right-6 md:top-10 md:right-10 text-white/40">
                  <Maximize2 className="w-4 h-4" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Decoration */}
        <div className="mt-24 md:mt-40 flex flex-col items-center opacity-10">
          <Wind className="w-12 h-12 md:w-16 md:h-16 text-svara-taupe mb-6" />
          <span className="serif text-2xl md:text-3xl tracking-[0.5em] uppercase text-center">Svara Sanctuary</span>
        </div>
      </div>
    </div>
  );
};

export default Gallery;
