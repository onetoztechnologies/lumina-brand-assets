import React, { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Portfolio from './components/Portfolio';
import About from './components/About';
import Services from './components/Services';
import Contact from './components/Contact';
import Footer from './components/Footer';
import IntroAnimation from './components/IntroAnimation';

// Register GSAP plugins globally
gsap.registerPlugin(ScrollTrigger);

const App: React.FC = () => {
  const lenisRef = useRef<Lenis | null>(null);
  const [isIntroComplete, setIsIntroComplete] = useState(false);
  // Separate state for hiding the "real" Navbar logo until Intro logo "lands"
  const [showNavbarLogo, setShowNavbarLogo] = useState(false);
  const [showIntro, setShowIntro] = useState(true);

  useEffect(() => {
    // Initialize Lenis for smooth scrolling
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      smoothWheel: true,
    });

    lenisRef.current = lenis;

    // Synchronize Lenis with GSAP ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(lenis.raf);
      lenis.destroy();
    };
  }, []);

  const handleIntroComplete = () => {
    // Intro animation timeline finished.
    // 1. Reveal main content (underneath)
    setIsIntroComplete(true);

    // 2. The Intro Logo is still there (top left).
    // We wait a tiny bit, then swap them.
    setTimeout(() => {
      setShowNavbarLogo(true); // Show real logo
      setShowIntro(false);     // Remove fake logo overlay
    }, 100);
  };

  return (
    <div className="relative w-full min-h-screen font-sans selection:bg-brand-peach selection:text-black">
      {/* Intro Overlay */}
      {showIntro && <IntroAnimation onComplete={handleIntroComplete} />}

      {/* Main Content */}
      <div
        className={`transition-opacity duration-1000 ease-out ${isIntroComplete ? 'opacity-100' : 'opacity-0'}`}
        // Prevent interaction and potentially hide from layout until ready
        style={{ visibility: isIntroComplete ? 'visible' : 'hidden' }}
      >
        <Navbar showLogo={showNavbarLogo} />
        <main className="relative z-10 overflow-hidden bg-white/50">
          <Hero startAnimation={showNavbarLogo} />
          <Portfolio />
          <About />
          <Services />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default App;