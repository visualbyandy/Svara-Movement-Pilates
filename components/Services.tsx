
import React from 'react';
import { SERVICES } from '../constants';

const Services: React.FC = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
      {SERVICES.map((service) => (
        <div key={service.id} className="group cursor-pointer">
          <div className="relative overflow-hidden aspect-[4/5] mb-6">
            <img 
              src={service.image} 
              alt={service.title}
              className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-neutral-900/10 group-hover:bg-neutral-900/20 transition-colors" />
            <div className="absolute top-6 left-6">
              <span className="bg-white/90 backdrop-blur-sm px-4 py-1 text-[10px] uppercase tracking-widest rounded-full">
                {service.category}
              </span>
            </div>
          </div>
          <h3 className="text-3xl mb-3 text-neutral-800 group-hover:text-svara-taupe transition-colors">{service.title}</h3>
          <p className="text-neutral-500 leading-relaxed font-light">
            {service.description}
          </p>
        </div>
      ))}
    </div>
  );
};

export default Services;
