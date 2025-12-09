import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const About: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const scrollWidth = sectionRef.current!.scrollWidth;
      const amountToScroll = scrollWidth - window.innerWidth;

      gsap.to(sectionRef.current, {
        x: -amountToScroll,
        ease: "none",
        scrollTrigger: {
          trigger: triggerRef.current,
          start: "top top",
          end: `+=${amountToScroll + 500}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
        }
      });
    }, triggerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={triggerRef} id="about" className="relative h-screen overflow-hidden bg-white">
      <div 
        ref={sectionRef} 
        className="flex h-full items-center pl-24 pr-24 w-max"
      >
        {/* Intro Card */}
        <div className="w-[80vw] md:w-[40vw] mr-24 shrink-0 flex flex-col justify-center">
            <span className="inline-block px-3 py-1 bg-brand-yellow rounded-full text-xs font-bold tracking-widest uppercase mb-6 w-fit">The Story</span>
            <h2 className="text-5xl md:text-7xl font-serif text-slate-900 mb-8 leading-tight">
                Not just <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-rose-400">photographers.</span>
            </h2>
            <p className="text-xl text-slate-500 leading-relaxed">
                We are visual architects. Founded in 2020, Lumina started with a simple belief: that every brand, person, and place has a soul waiting to be captured.
            </p>
        </div>

        {/* Image Card 1 */}
        <div className="w-[70vw] md:w-[35vw] h-[60vh] mr-12 shrink-0 relative rounded-3xl overflow-hidden group shadow-2xl">
            <img src="https://picsum.photos/seed/team1/600/900" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" alt="Team" />
            <div className="absolute bottom-0 left-0 p-8 text-white">
                <h4 className="text-2xl font-serif">The Process</h4>
                <p className="opacity-80 mt-2 text-sm">We listen before we shoot. Understanding your narrative is step one.</p>
            </div>
        </div>

        {/* Text Card */}
        <div className="w-[60vw] md:w-[30vw] mr-12 shrink-0 p-12 bg-slate-50 rounded-3xl flex flex-col justify-center border border-slate-100">
             <h3 className="text-3xl font-bold mb-4 text-slate-800">Global Reach</h3>
             <p className="text-slate-600 mb-8">From Paris to Tokyo, our lens has traveled the world to find the perfect light.</p>
             <div className="flex gap-4">
                 <div className="text-center">
                     <span className="block text-4xl font-bold text-brand-purple">50+</span>
                     <span className="text-xs uppercase text-slate-400">Countries</span>
                 </div>
                 <div className="text-center">
                     <span className="block text-4xl font-bold text-brand-cyan text-slate-900">200+</span>
                     <span className="text-xs uppercase text-slate-400">Projects</span>
                 </div>
             </div>
        </div>

        {/* Image Card 2 */}
        <div className="w-[70vw] md:w-[35vw] h-[60vh] mr-12 shrink-0 relative rounded-3xl overflow-hidden group shadow-2xl">
            <img src="https://picsum.photos/seed/studio/600/900" className="w-full h-full object-cover" alt="Studio" />
             <div className="absolute inset-0 bg-brand-purple/20 mix-blend-overlay"></div>
             <div className="absolute bottom-0 left-0 p-8 text-white">
                <h4 className="text-2xl font-serif">The Studio</h4>
                <p className="opacity-80 mt-2 text-sm">State of the art gear meeting artistic vision.</p>
            </div>
        </div>

        {/* Final CTA */}
        <div className="w-[80vw] md:w-[40vw] h-[60vh] shrink-0 flex items-center justify-center bg-slate-900 text-white rounded-3xl relative overflow-hidden">
             <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-orange-500/20"></div>
             <div className="relative z-10 text-center p-8">
                 <h2 className="text-4xl md:text-6xl font-serif mb-8">Let's create magic.</h2>
                 <button onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth'})} className="px-8 py-4 bg-white text-slate-900 rounded-full font-bold hover:scale-110 transition-transform">
                     Start Project
                 </button>
             </div>
        </div>

      </div>
    </section>
  );
};

export default About;