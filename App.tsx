
import React, { useState, useEffect, useCallback } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Pricing from './components/Pricing';
import Schedule from './components/Schedule';
import FAQ from './components/FAQ';
import Location from './components/Location';
import Footer from './components/Footer';
import Gallery from './components/Gallery';
import WellnessAssistant from './components/WellnessAssistant';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [currentView, setCurrentView] = useState<'home' | 'gallery'>('home');
  const [isNavigating, setIsNavigating] = useState(false);

  useEffect(() => {
    if (currentView !== 'home' || isNavigating) return;

    const observerOptions: IntersectionObserverInit = {
      root: null,
      rootMargin: '-30% 0px -30% 0px',
      threshold: [0, 0.1]
    };

    const handleIntersect = (entries: IntersectionObserverEntry[]) => {
      // Find the entry that is mostly in the center
      const visibleEntries = entries.filter(e => e.isIntersecting);
      if (visibleEntries.length > 0) {
        const topMost = visibleEntries.reduce((prev, current) => 
          current.intersectionRatio > prev.intersectionRatio ? current : prev
        );
        setActiveSection(topMost.target.id);
      }
    };

    const observer = new IntersectionObserver(handleIntersect, observerOptions);
    const sections = ['home', 'services', 'pricing', 'schedule', 'location', 'faq'];
    
    sections.forEach(id => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [currentView, isNavigating]);

  const handleNavigateToGallery = useCallback(() => {
    setCurrentView('gallery');
    setActiveSection('gallery');
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const handleNavigateHome = useCallback((targetSection?: string) => {
    setIsNavigating(true);
    setCurrentView('home');
    
    // Immediate state cleanup
    if (!targetSection || targetSection === 'home') {
      setActiveSection('home');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setActiveSection(targetSection);
      // Wait for React to render Home view before scrolling to hash
      setTimeout(() => {
        const element = document.getElementById(targetSection);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
        setIsNavigating(false);
      }, 100);
      return;
    }
    
    setTimeout(() => setIsNavigating(false), 800);
  }, []);

  return (
    <div className="relative min-h-screen selection:bg-svara-taupe/30">
      <Navbar 
        activeSection={activeSection} 
        onNavigateGallery={handleNavigateToGallery}
        onNavigateHome={handleNavigateHome}
      />
      
      <main className="relative">
        {currentView === 'home' ? (
          <>
            <section id="home" className="min-h-screen">
              <Hero />
            </section>

            <section id="services" className="py-20 md:py-32 bg-white">
              <div className="container mx-auto px-4 md:px-6">
                <div className="text-center max-w-2xl mx-auto mb-16 md:mb-20">
                  <span className="text-[10px] uppercase tracking-[0.4em] text-svara-taupe mb-4 block font-semibold">Our Universe</span>
                  <h2 className="text-4xl md:text-7xl text-neutral-900 mb-6">Movement Categories</h2>
                  <div className="w-12 h-0.5 bg-svara-taupe mx-auto opacity-30"></div>
                </div>
                <Services />
              </div>
            </section>

            <section id="pricing" className="py-20 md:py-32 bg-svara-beige">
              <div className="container mx-auto px-4 md:px-6">
                <div className="text-center max-w-2xl mx-auto mb-16 md:mb-20">
                  <span className="text-[10px] uppercase tracking-[0.4em] text-svara-taupe mb-4 block font-semibold">Memberships</span>
                  <h2 className="text-4xl md:text-7xl text-neutral-900 mb-6">Investment in Self</h2>
                  <p className="text-neutral-500 font-light tracking-wide italic">Tailored paths to your holistic evolution.</p>
                </div>
                <Pricing />
              </div>
            </section>

            <section id="schedule" className="py-20 md:py-32 bg-white">
              <div className="container mx-auto px-4 md:px-6">
                <div className="text-center max-w-2xl mx-auto mb-16 md:mb-20">
                  <span className="text-[10px] uppercase tracking-[0.4em] text-svara-taupe mb-4 block font-semibold">Timing</span>
                  <h2 className="text-4xl md:text-7xl text-neutral-900 mb-6">The Weekly Flow</h2>
                  <div className="w-12 h-0.5 bg-svara-taupe mx-auto opacity-30"></div>
                </div>
                <Schedule />
              </div>
            </section>

            <section id="location" className="py-20 md:py-32 bg-svara-beige">
              <div className="container mx-auto px-4 md:px-6">
                <div className="text-center max-w-2xl mx-auto mb-16 md:mb-20">
                  <span className="text-[10px] uppercase tracking-[0.4em] text-svara-taupe mb-4 block font-semibold">Sanctuary</span>
                  <h2 className="text-4xl md:text-7xl text-neutral-900 mb-6">Find Your Rhythm</h2>
                </div>
                <Location />
              </div>
            </section>

            <section id="faq" className="py-20 md:py-32 bg-white">
              <div className="container mx-auto px-4 md:px-6">
                <div className="text-center max-w-2xl mx-auto mb-16 md:mb-20">
                  <span className="text-[10px] uppercase tracking-[0.4em] text-svara-taupe mb-4 block font-semibold">Clarity</span>
                  <h2 className="text-4xl md:text-7xl text-neutral-900 mb-6">Common Curiosities</h2>
                </div>
                <FAQ />
              </div>
            </section>
          </>
        ) : (
          <Gallery onBack={() => handleNavigateHome('home')} />
        )}
      </main>

      <Footer />
      <WellnessAssistant />
      
      {/* Decorative Blur Elements - Hidden on small mobile to improve performance */}
      <div className="hidden lg:block fixed top-1/4 -left-32 w-64 h-64 bg-svara-taupe/10 rounded-full blur-[100px] pointer-events-none -z-10" />
      <div className="hidden lg:block fixed bottom-1/4 -right-32 w-64 h-64 bg-svara-taupe/10 rounded-full blur-[100px] pointer-events-none -z-10" />
    </div>
  );
};

export default App;
