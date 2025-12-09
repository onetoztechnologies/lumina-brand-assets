import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Project } from '../types';
import { X, ArrowRight } from 'lucide-react';

const projects: Project[] = [
  // Wedding - curated high-end wedding shots
  { id: 1, title: 'Ethereal Vows', category: 'Wedding', imageUrl: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=2670&auto=format&fit=crop', width: 'md:col-span-1' },
  // Commercial - Architecture/Interior
  { id: 2, title: 'Urban Geometry', category: 'Commercial', imageUrl: 'https://images.unsplash.com/photo-1486718448742-163732cd1544?q=80&w=2669&auto=format&fit=crop', width: 'md:col-span-2' },
  // Editorial - Fashion/Portrait
  { id: 3, title: 'Neon Nights', category: 'Editorial', imageUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=2864&auto=format&fit=crop', width: 'md:col-span-1' },
  // Travel - Nature/Landscape
  { id: 4, title: 'Nordic Silence', category: 'Travel', imageUrl: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=2670&auto=format&fit=crop', width: 'md:col-span-1' },
  // Commercial - Product/Tech
  { id: 5, title: 'Silk & Stone', category: 'Commercial', imageUrl: 'https://welpix.com/wp-content/uploads/2024/08/What-is-Commercial-and-Advertising-Photography_.webp', width: 'md:col-span-1' },
  // Wedding - Close up/Ring or Couple
  { id: 6, title: 'Golden Hour', category: 'Wedding', imageUrl: 'https://images.squarespace-cdn.com/content/v1/537bac83e4b0462bc17bdf84/6b2d0fbf-46ae-4fc3-816f-6a88db61645b/Indian+Wedding+Photography+London14.jpg', width: 'md:col-span-1' },
  // Travel - Desert/Vast
  { id: 7, title: 'Desert Mirage', category: 'Travel', imageUrl: 'https://images.unsplash.com/photo-1473580044384-7ba9967e16a0?q=80&w=2670&auto=format&fit=crop', width: 'md:col-span-2' },
  // Editorial - High Fashion
  { id: 8, title: 'High Fashion', category: 'Editorial', imageUrl: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=2832&auto=format&fit=crop', width: 'md:col-span-1' },
];

const categories = ['All', ...Array.from(new Set(projects.map(p => p.category)))];

const Portfolio: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredProjects = selectedCategory === 'All'
    ? projects
    : projects.filter(project => project.category === selectedCategory);

  useEffect(() => {
    // Clean up old triggers
    ScrollTrigger.getAll().forEach(t => t.kill());

    const timer = setTimeout(() => {
      const ctx = gsap.context(() => {
        const items = gsap.utils.toArray('.portfolio-item');

        items.forEach((item: any) => {
          // 1. Entry Animation (Fade Up)
          gsap.fromTo(
            item,
            { y: 60, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 1,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: item,
                start: 'top 90%',
                end: 'bottom 10%',
                toggleActions: 'play reverse play reverse',
              },
            }
          );

          // 2. Parallax Image Effect
          // Target the image inside the container
          const img = item.querySelector('img');

          if (img) {
            gsap.fromTo(img,
              { yPercent: -15, scale: 1.15 }, // Start slightly pulled up and scaled
              {
                yPercent: 15, // Move down as we scroll
                ease: 'none',
                scrollTrigger: {
                  trigger: item,
                  start: 'top bottom', // Start when item enters viewport
                  end: 'bottom top',   // End when item leaves viewport
                  scrub: true,         // Link to scrollbar
                }
              }
            );
          }
        });
      }, containerRef);
    }, 100);

    return () => {
      clearTimeout(timer);
      // Clean up on unmount or category change
    };
  }, [selectedCategory, filteredProjects]);

  return (
    <section id="portfolio" ref={containerRef} className="relative w-full py-24 md:py-32 px-6 bg-slate-50">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12 md:flex justify-between items-end">
          <div>
            <h2 className="text-sm font-semibold text-brand-purple tracking-widest uppercase mb-4">Selected Works</h2>
            <h3 className="text-4xl md:text-5xl font-serif text-slate-900">Visual Poetry.</h3>
          </div>
          <div className="hidden md:block">
            <p className="text-slate-500 max-w-xs text-sm">A collection of moments frozen in time, designed to evoke emotion and inspire wonder.</p>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="mb-12 overflow-x-auto pb-4">
          <div className="flex gap-8 md:gap-12 min-w-max">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`text-sm tracking-widest uppercase transition-all duration-300 relative pb-2 ${selectedCategory === category
                  ? 'text-brand-purple font-semibold'
                  : 'text-slate-400 hover:text-slate-600'
                  }`}
              >
                {category}
                <span className={`absolute bottom-0 left-0 w-full h-0.5 bg-brand-purple transform origin-left transition-transform duration-300 ${selectedCategory === category ? 'scale-x-100' : 'scale-x-0'
                  }`} />
              </button>
            ))}
          </div>
        </div>

        {/* Masonry-style Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-auto min-h-[500px]">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className={`portfolio-item group relative overflow-hidden rounded-2xl cursor-pointer ${project.width || 'col-span-1'} h-[400px] md:h-[500px] shadow-sm hover:shadow-xl transition-shadow duration-500`}
              onClick={() => setSelectedProject(project)}
            >
              {/* REMOVED: animate-pulse placeholder (The blinking effect) */}
              {/* Background color placeholder instead, for non-blinking load */}
              <div className="absolute inset-0 bg-slate-100" />

              <img
                src={project.imageUrl}
                alt={project.title}
                // Removed 'transition-transform' here because GSAP handles scale/parallax now. 
                // We keep 'w-full h-full' but object-cover is key.
                // Actually for parallax, we usually need the image to be TALLER than container.
                // We'll set h-[120%] and positioning in style or class logic if needed, 
                // but GSAP scale: 1.15 in logic handles the 'extra pixels' needed for movement.
                className="w-full h-full object-cover will-change-transform"
                loading="lazy"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                <span className="text-brand-peach text-xs font-bold tracking-widest uppercase mb-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-75">
                  {project.category}
                </span>
                <h4 className="text-white text-2xl font-serif italic translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-100">
                  {project.title}
                </h4>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <button className="inline-flex items-center gap-2 text-slate-900 font-medium hover:gap-4 transition-all duration-300 border-b border-black pb-1">
            View Full Archive <ArrowRight size={18} />
          </button>
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-slate-900/95 backdrop-blur-sm transition-opacity duration-300"
            onClick={() => setSelectedProject(null)}
          ></div>
          <div className="relative w-full max-w-6xl max-h-[95vh] overflow-hidden rounded-lg shadow-2xl flex flex-col md:flex-row bg-white animate-fadeIn">
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-4 right-4 z-20 bg-white/20 hover:bg-white/40 backdrop-blur-md p-2 rounded-full text-white transition-colors"
            >
              <X size={24} />
            </button>

            <div className="w-full md:w-3/4 h-[50vh] md:h-auto bg-black flex items-center justify-center">
              <img
                src={selectedProject.imageUrl}
                className="max-w-full max-h-[90vh] object-contain"
                alt={selectedProject.title}
              />
            </div>
            <div className="w-full md:w-1/4 p-8 flex flex-col justify-center bg-white border-l border-slate-100">
              <span className="text-brand-purple font-bold tracking-widest text-xs uppercase mb-3">{selectedProject.category}</span>
              <h3 className="text-3xl font-serif mb-6 text-slate-900">{selectedProject.title}</h3>
              <p className="text-slate-600 leading-relaxed mb-8 text-sm">
                A stunning capture from our {selectedProject.category} collection. This piece highlights the interplay of light and emotion.
              </p>
              <div className="space-y-4 border-t border-slate-100 pt-6">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-400">Client</span>
                  <span className="font-medium text-slate-900">Agency Exclusive</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-400">Year</span>
                  <span className="font-medium text-slate-900">2024</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-400">Role</span>
                  <span className="font-medium text-slate-900">Photography</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes fadeIn {
            from { opacity: 0; transform: scale(0.98); }
            to { opacity: 1; transform: scale(1); }
        }
        .animate-fadeIn {
            animation: fadeIn 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>
    </section>
  );
};

export default Portfolio;