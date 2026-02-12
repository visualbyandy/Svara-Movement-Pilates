
import React, { useState, useEffect, useCallback } from 'react';
import { Menu, X, Wind } from 'lucide-react';

interface NavbarProps {
  activeSection: string;
  onNavigateGallery: () => void;
  onNavigateHome: (target?: string) => void;
}

const Navbar: React.FC<NavbarProps> = ({ activeSection, onNavigateGallery, onNavigateHome }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.classList.add('fixed-nav-open');
    } else {
      document.body.classList.remove('fixed-nav-open');
    }
  }, [isOpen]);

  const navLinks = [
    { name: 'Home', href: 'home', type: 'scroll' },
    { name: 'Services', href: 'services', type: 'scroll' },
    { name: 'Gallery', href: 'gallery', type: 'view' },
    { name: 'Pricing', href: 'pricing', type: 'scroll' },
    { name: 'Schedule', href: 'schedule', type: 'scroll' },
    { name: 'Location', href: 'location', type: 'scroll' },
    { name: 'FAQ', href: 'faq', type: 'scroll' },
  ];

  const handleLinkClick = useCallback((link: { name: string, href: string, type: string }) => {
    setIsOpen(false);
    if (link.type === 'view') {
      onNavigateGallery();
    } else {
      onNavigateHome(link.href);
    }
  }, [onNavigateGallery, onNavigateHome]);

  const isDarkState = isScrolled || isOpen;

  return (
    <nav className="fixed top-0 w-full z-[100] transition-all duration-500 ease-in-out">
      {/* Background Layer - Solid and stable to prevent flickering */}
      <div className={`absolute inset-0 transition-all duration-500 ease-in-out ${
        isDarkState 
          ? 'bg-white/95 backdrop-blur-xl shadow-sm opacity-100' 
          : 'bg-transparent opacity-0'
      }`} />

      <div className={`container mx-auto px-5 md:px-8 flex justify-between items-center relative z-[110] transition-all duration-500 ${
        isDarkState ? 'py-4' : 'py-7'
      }`}>
        <button 
          className="flex items-center gap-2 group outline-none" 
          onClick={() => handleLinkClick({ name: 'Home', href: 'home', type: 'scroll' })}
        >
          <Wind className={`w-8 h-8 transition-colors duration-500 ${isDarkState ? 'text-svara-taupe' : 'text-white'}`} />
          <span className={`serif text-xl md:text-2xl tracking-[0.2em] uppercase transition-colors duration-500 ${isDarkState ? 'text-neutral-900' : 'text-white'}`}>
            Svara
          </span>
        </button>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => handleLinkClick(link)}
              className={`text-[11px] uppercase tracking-[0.25em] font-medium transition-all relative group/link py-1 ${
                activeSection === link.href
                  ? 'text-svara-taupe opacity-100' 
                  : isDarkState ? 'text-neutral-600 opacity-70 hover:opacity-100' : 'text-white/80 opacity-70 hover:opacity-100'
              }`}
            >
              {link.name}
              <span className={`absolute -bottom-1 left-0 h-[1px] bg-svara-taupe transition-all duration-300 ${
                activeSection === link.href ? 'w-full' : 'w-0 group-hover/link:w-full'
              }`} />
            </button>
          ))}
          <button className={`ml-4 px-8 py-2.5 text-[10px] uppercase tracking-[0.2em] rounded-full transition-all duration-500 font-semibold ${
            isDarkState 
              ? 'bg-neutral-900 text-white hover:bg-svara-taupe shadow-md' 
              : 'bg-white text-neutral-900 hover:bg-svara-taupe hover:text-white shadow-xl'
          }`}>
            Reserve
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="lg:hidden p-2 outline-none flex items-center justify-center min-w-[44px] min-h-[44px] relative" 
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle navigation menu"
        >
          <div className="relative w-6 h-6">
            <X className={`absolute inset-0 w-6 h-6 transition-all duration-500 transform ${
              isOpen ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 -rotate-90 scale-50'
            } text-neutral-900`} />
            <Menu className={`absolute inset-0 w-6 h-6 transition-all duration-500 transform ${
              isOpen ? 'opacity-0 rotate-90 scale-50' : 'opacity-100 rotate-0 scale-100'
            } ${isDarkState ? 'text-neutral-900' : 'text-white'}`} />
          </div>
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 bg-white transition-all duration-700 ease-in-out lg:hidden flex flex-col items-center justify-center z-[105] ${
        isOpen ? 'opacity-100 translate-y-0 visible' : 'opacity-0 -translate-y-full invisible pointer-events-none'
      }`}>
        <div className="flex flex-col items-center gap-8 md:gap-10 pt-10 px-6 text-center">
          <Wind className="w-12 h-12 text-svara-taupe mb-2 opacity-30" />
          <div className="space-y-6">
            {navLinks.map((link, idx) => (
              <button
                key={link.name}
                onClick={() => handleLinkClick(link)}
                style={{ transitionDelay: `${idx * 50}ms` }}
                className={`block w-full text-2xl md:text-3xl serif uppercase tracking-[0.3em] transition-all duration-500 transform ${
                  isOpen ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
                } ${
                  activeSection === link.href ? 'text-svara-taupe' : 'text-neutral-800 hover:text-svara-taupe'
                }`}
              >
                {link.name}
              </button>
            ))}
          </div>
          <button className={`bg-neutral-900 text-white px-10 py-4 text-sm md:text-base uppercase tracking-widest rounded-full shadow-2xl mt-10 font-medium transition-all duration-700 transform ${
            isOpen ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}>
            Join the Sanctuary
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
