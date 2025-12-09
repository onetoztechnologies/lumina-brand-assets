import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Service } from '../types';
import { Check } from 'lucide-react';

const services: Service[] = [
  {
    id: 1,
    title: 'Brand Identity',
    description: 'Complete visual overhaul for modern brands.',
    price: '$2,500+',
    features: ['Art Direction', 'Logo & Assets', 'Social Media Kit', 'Brand Guidelines'],
    gradient: 'from-rose-100 to-rose-50'
  },
  {
    id: 2,
    title: 'Editorial Shoot',
    description: 'High-fashion and magazine quality photography.',
    price: '$1,800/day',
    features: ['Studio Rental', 'Professional Retouching', 'Stylist Coordination', '40+ Final Images'],
    gradient: 'from-cyan-100 to-cyan-50'
  },
  {
    id: 3,
    title: 'Product Campaign',
    description: 'Showcase your products in the best light.',
    price: '$3,200+',
    features: ['Set Design', '3D Integration', 'Commercial Licensing', 'Video Snippets'],
    gradient: 'from-purple-100 to-purple-50'
  }
];

const Services: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>, id: number) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -10; // Max rotation 10deg
    const rotateY = ((x - centerX) / centerX) * 10;

    gsap.to(card, {
      duration: 0.5,
      rotateX: rotateX,
      rotateY: rotateY,
      transformPerspective: 1000,
      ease: 'power2.out',
    });
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    gsap.to(e.currentTarget, {
      duration: 0.5,
      rotateX: 0,
      rotateY: 0,
      ease: 'power2.out',
    });
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.service-card', {
        y: 100,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 70%',
          end: 'bottom 20%',
          toggleActions: 'play reverse play reverse',
        }
      })
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="services" ref={containerRef} className="py-32 px-6 bg-white relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-yellow/30 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-sm font-bold tracking-widest uppercase text-slate-400 mb-2">Our Expertise</h2>
          <h3 className="text-4xl md:text-5xl font-serif text-slate-900">Services & Pricing</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service) => (
            <div
              key={service.id}
              className={`service-card relative p-8 rounded-3xl bg-gradient-to-b ${service.gradient} border border-white/50 shadow-xl shadow-slate-200/50 cursor-default group transition-shadow hover:shadow-2xl`}
              onMouseMove={(e) => handleMouseMove(e, service.id)}
              onMouseLeave={handleMouseLeave}
            >
              <div className="mb-6">
                <h4 className="text-2xl font-bold text-slate-800 mb-2">{service.title}</h4>
                <p className="text-slate-600 text-sm h-10">{service.description}</p>
              </div>
              <div className="mb-8">
                <span className="text-4xl font-serif italic text-slate-900">{service.price}</span>
              </div>
              <ul className="space-y-3 mb-8">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-sm text-slate-700">
                    <div className="w-6 h-6 rounded-full bg-white flex items-center justify-center shadow-sm text-green-500">
                      <Check size={14} />
                    </div>
                    {feature}
                  </li>
                ))}
              </ul>
              <button className="w-full py-3 bg-white/70 hover:bg-white text-slate-900 rounded-xl font-medium transition-colors duration-300">
                Book Consultation
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;