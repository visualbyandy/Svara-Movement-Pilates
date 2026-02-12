
import React from 'react';
import { MapPin, Clock, Phone, Mail, ExternalLink } from 'lucide-react';
import { STUDIO_INFO } from '../constants';

const Location: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch">
        {/* Map Embed Section */}
        <div className="h-[400px] lg:h-auto min-h-[450px] rounded-[2.5rem] overflow-hidden border border-neutral-100 shadow-xl relative group">
          <iframe
            src={STUDIO_INFO.mapUrl}
            width="100%"
            height="100%"
            style={{ border: 0, filter: 'grayscale(0.2) contrast(1.1) brightness(1)' }}
            allowFullScreen={true}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Svara Movement Location"
            className="transition-all duration-700 group-hover:grayscale-0"
          ></iframe>
          
          <div className="absolute top-6 left-6 bg-white/90 backdrop-blur-md px-5 py-3 rounded-2xl shadow-lg border border-neutral-100 md:flex hidden items-center gap-3">
            <MapPin className="text-svara-taupe w-5 h-5" />
            <span className="text-xs uppercase tracking-widest font-medium text-neutral-800">Visit Our Sanctuary</span>
          </div>
        </div>

        {/* Info Section */}
        <div className="flex flex-col justify-center bg-white p-10 md:p-16 rounded-[2.5rem] border border-neutral-50 shadow-sm">
          <div className="mb-12">
            <h3 className="text-4xl md:text-5xl serif mb-6 text-neutral-900">Visit Us</h3>
            <p className="text-neutral-500 font-light leading-relaxed max-w-md">
              Located in the heart of Santa Monica, our studio is designed to be a peaceful retreat from the city's energy.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="bg-svara-beige p-3 rounded-full">
                  <MapPin className="w-5 h-5 text-svara-taupe" />
                </div>
                <div>
                  <h4 className="text-[10px] uppercase tracking-[0.2em] text-neutral-400 mb-1 font-semibold">Address</h4>
                  <p className="text-sm text-neutral-800 leading-relaxed font-light italic">
                    {STUDIO_INFO.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-svara-beige p-3 rounded-full">
                  <Clock className="w-5 h-5 text-svara-taupe" />
                </div>
                <div>
                  <h4 className="text-[10px] uppercase tracking-[0.2em] text-neutral-400 mb-1 font-semibold">Studio Hours</h4>
                  <div className="space-y-1">
                    {STUDIO_INFO.hours.map((item, idx) => (
                      <p key={idx} className="text-xs text-neutral-800 font-light">
                        <span className="font-medium">{item.days}:</span> {item.time}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="bg-svara-beige p-3 rounded-full">
                  <Phone className="w-5 h-5 text-svara-taupe" />
                </div>
                <div>
                  <h4 className="text-[10px] uppercase tracking-[0.2em] text-neutral-400 mb-1 font-semibold">Phone</h4>
                  <p className="text-sm text-neutral-800 font-light">{STUDIO_INFO.phone}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-svara-beige p-3 rounded-full">
                  <Mail className="w-5 h-5 text-svara-taupe" />
                </div>
                <div>
                  <h4 className="text-[10px] uppercase tracking-[0.2em] text-neutral-400 mb-1 font-semibold">Email</h4>
                  <p className="text-sm text-neutral-800 font-light">{STUDIO_INFO.email}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12">
            <a 
              href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(STUDIO_INFO.address)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-neutral-900 text-white px-10 py-4 rounded-full text-[11px] uppercase tracking-[0.2em] hover:bg-svara-taupe transition-all group"
            >
              Get Directions
              <ExternalLink className="w-4 h-4 opacity-50 group-hover:opacity-100 transition-opacity" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Location;
