
import React from 'react';
import { Instagram, Twitter, Facebook, Mail, Phone, MapPin, Wind } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-neutral-900 text-white pt-20 pb-10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <Wind className="text-svara-taupe w-8 h-8" />
              <span className="serif text-2xl tracking-widest uppercase">Svara</span>
            </div>
            <p className="text-neutral-400 font-light leading-relaxed mb-8">
              A holistic movement studio dedicated to physical longevity and mindful living. Find your flow in our Santa Monica sanctuary.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-svara-taupe transition-colors"><Instagram className="w-4 h-4" /></a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-svara-taupe transition-colors"><Twitter className="w-4 h-4" /></a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-svara-taupe transition-colors"><Facebook className="w-4 h-4" /></a>
            </div>
          </div>

          <div>
            <h4 className="text-lg serif mb-8">Visit Us</h4>
            <ul className="space-y-4 text-neutral-400 font-light">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-svara-taupe flex-shrink-0" />
                <span>123 Harmony Way, <br />Santa Monica, CA 90401</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-svara-taupe flex-shrink-0" />
                <span>+1 (310) 555-0123</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-svara-taupe flex-shrink-0" />
                <span>hello@svaramovement.com</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg serif mb-8">Explore</h4>
            <ul className="space-y-4 text-neutral-400 font-light">
              <li><a href="#services" className="hover:text-white transition-colors">Class Types</a></li>
              <li><a href="#schedule" className="hover:text-white transition-colors">Class Schedule</a></li>
              <li><a href="#pricing" className="hover:text-white transition-colors">Memberships</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Private Training</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Workshops</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg serif mb-8">Newsletter</h4>
            <p className="text-neutral-400 font-light mb-6 text-sm">
              Receive movement tips and studio updates directly to your inbox.
            </p>
            <div className="flex">
              <input 
                type="email" 
                placeholder="Email Address"
                className="bg-white/5 border border-white/10 px-4 py-3 text-sm focus:outline-none focus:border-svara-taupe flex-grow rounded-l-lg"
              />
              <button className="bg-svara-taupe text-white px-4 py-3 text-xs uppercase tracking-widest rounded-r-lg hover:bg-white hover:text-neutral-900 transition-all">
                Join
              </button>
            </div>
          </div>
        </div>

        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] uppercase tracking-widest text-neutral-500">
          <p>© 2025 Svara Movement. All Rights Reserved.</p>
          <div className="flex gap-8">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">Liability Waiver</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
