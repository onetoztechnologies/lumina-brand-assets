import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register ScrollTrigger to avoid missing plugin errors
gsap.registerPlugin(ScrollTrigger);

interface HeroProps {
  startAnimation: boolean;
}

const Hero: React.FC<HeroProps> = ({ startAnimation }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const shapesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Only run animation if intro is done
    if (!startAnimation) return;

    const ctx = gsap.context(() => {
      // Intro Animations Timeline
      const tl = gsap.timeline();

      // Animate Shapes (Background)
      gsap.to('.hero-shape', {
        y: 'random(-50, 50)',
        x: 'random(-50, 50)',
        rotation: 'random(-20, 20)',
        duration: 'random(6, 10)',
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        stagger: {
          amount: 2,
          from: 'random',
        },
      });

      // Parallax on scroll for shapes
      gsap.to('.hero-shape', {
        yPercent: -30,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
      });

      // Text Entrance with Scroll Replay
      // We use a ScrollTrigger on the timeline to allow it to reverse when scrolling back up.
      // However, since this is the Hero (at the top), "scrolling up" usually means hitting the top.
      // We set 'toggleActions' to 'play reverse play reverse' or 'play none none reverse' depending on preference.
      // 'play reverse play reverse' = Play on enter, reverse on leave, play on enter back, reverse on leave back.

      tl.fromTo(
        '.hero-line',
        { y: 100, opacity: 0, rotateX: 20 },
        {
          y: 0,
          opacity: 1,
          rotateX: 0,
          duration: 1.5,
          stagger: 0.2,
          ease: 'power4.out',
          // delay: 0.2, // Move delay to the ScrollTrigger or timeline logic if specific timing needed relative to intro
        }
      )
        .fromTo(
          '.hero-sub',
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 1, ease: 'power2.out' },
          '-=0.8'
        );

      // Create a ScrollTrigger that controls the timeline or the elements
      // For Hero, we want it to trigger when we are essentially at the top.
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: 'top 60%', // Trigger when top of hero hits 60% of viewport (which is immediately on load usually)
        end: 'bottom top', // End when bottom of hero hits top of viewport
        toggleActions: 'play reverse play reverse', // Play, Reverse, Play, Reverse
        animation: tl,
      });

    }, containerRef);

    return () => ctx.revert();
  }, [startAnimation]); // Re-run when startAnimation becomes true

  return (
    <section
      ref={containerRef}
      id="hero" // Added ID for semantics
      className="relative w-full h-screen flex flex-col justify-center items-center overflow-hidden bg-white"
    >
      {/* Background Gradient Mesh */}
      <div ref={shapesRef} className="absolute inset-0 w-full h-full pointer-events-none opacity-60">
        <div className="hero-shape absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-brand-peach rounded-full blur-[100px] mix-blend-multiply filter" />
        <div className="hero-shape absolute top-[20%] right-[-10%] w-[40vw] h-[40vw] bg-brand-cyan rounded-full blur-[100px] mix-blend-multiply filter" />
        <div className="hero-shape absolute bottom-[-10%] left-[20%] w-[45vw] h-[45vw] bg-brand-purple rounded-full blur-[100px] mix-blend-multiply filter" />
        <div className="hero-shape absolute bottom-[30%] right-[30%] w-[30vw] h-[30vw] bg-brand-yellow rounded-full blur-[80px] mix-blend-multiply filter" />
      </div>

      {/* Content */}
      <div ref={textRef} className="relative z-10 text-center px-6 max-w-5xl mx-auto perspective-1000">
        <div className="overflow-hidden mb-2">
          <h1 className="hero-line text-5xl md:text-8xl lg:text-9xl font-semibold tracking-tighter text-slate-900 leading-[1.1]">
            Capturing Stories.
          </h1>
        </div>
        <div className="overflow-hidden mb-8">
          <h1 className="hero-line text-5xl md:text-8xl lg:text-9xl font-serif italic text-slate-800 leading-[1.1]">
            Crafting Emotions.
          </h1>
        </div>

        <p className="hero-sub text-lg md:text-xl text-slate-500 max-w-2xl mx-auto font-light leading-relaxed">
          We are a premium creative studio blending visual storytelling with modern aesthetics.
          Every shot is a carefully curated piece of art.
        </p>

        <div className="hero-sub mt-12 flex justify-center gap-6">
          <button
            onClick={() => document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-8 py-4 bg-slate-900 text-white rounded-full text-sm font-medium hover:scale-105 transition-transform duration-300 shadow-lg shadow-purple-500/20"
          >
            View Work
          </button>
          <button
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-8 py-4 bg-white text-slate-900 border border-slate-200 rounded-full text-sm font-medium hover:bg-slate-50 transition-colors duration-300"
          >
            Get in Touch
          </button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="hero-sub absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50">
        <span className="text-[10px] uppercase tracking-widest">Scroll</span>
        <div className="w-[1px] h-12 bg-slate-300 overflow-hidden">
          <div className="w-full h-full bg-slate-900 animate-slideDown"></div>
        </div>
      </div>

      <style>{`
        @keyframes slideDown {
            0% { transform: translateY(-100%); }
            100% { transform: translateY(100%); }
        }
        .animate-slideDown {
            animation: slideDown 2s cubic-bezier(0.77, 0, 0.175, 1) infinite;
        }
      `}</style>
    </section>
  );
};

export default Hero;