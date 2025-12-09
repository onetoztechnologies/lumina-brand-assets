import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Send, Instagram, Twitter, Linkedin } from 'lucide-react';

const Contact: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
        gsap.from('.contact-anim', {
            y: 30,
            opacity: 0,
            duration: 0.8,
            stagger: 0.1,
            scrollTrigger: {
                trigger: containerRef.current,
                start: 'top 75%',
            }
        });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="contact" ref={containerRef} className="py-32 px-6 bg-slate-50 overflow-hidden">
      <div className="max-w-4xl mx-auto text-center mb-16 contact-anim">
        <h2 className="text-5xl md:text-7xl font-serif text-slate-900 mb-6">Let's talk.</h2>
        <p className="text-slate-500 text-lg">Tell us about your next project. We'd love to help.</p>
      </div>

      <div className="max-w-2xl mx-auto bg-white p-8 md:p-12 rounded-3xl shadow-xl shadow-slate-200/50 contact-anim relative">
         {/* Decorative blob */}
         <div className="absolute top-0 right-0 w-32 h-32 bg-brand-cyan/30 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>

         <form className="space-y-6 relative z-10" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="group">
                    <label className="block text-xs uppercase tracking-wider text-slate-400 mb-2 group-focus-within:text-brand-purple transition-colors">Name</label>
                    <input type="text" className="w-full bg-slate-50 border-b-2 border-slate-200 p-3 outline-none focus:border-brand-purple transition-colors" placeholder="Jane Doe" />
                </div>
                <div className="group">
                    <label className="block text-xs uppercase tracking-wider text-slate-400 mb-2 group-focus-within:text-brand-purple transition-colors">Email</label>
                    <input type="email" className="w-full bg-slate-50 border-b-2 border-slate-200 p-3 outline-none focus:border-brand-purple transition-colors" placeholder="jane@example.com" />
                </div>
            </div>
            <div className="group">
                <label className="block text-xs uppercase tracking-wider text-slate-400 mb-2 group-focus-within:text-brand-purple transition-colors">Message</label>
                <textarea rows={4} className="w-full bg-slate-50 border-b-2 border-slate-200 p-3 outline-none focus:border-brand-purple transition-colors resize-none" placeholder="Tell us about your vision..."></textarea>
            </div>
            
            <button className="w-full py-4 bg-slate-900 text-white rounded-full font-medium hover:bg-brand-purple hover:text-slate-900 transition-all duration-300 flex items-center justify-center gap-2 group">
                Send Message
                <Send size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
         </form>
      </div>

      <div className="mt-16 flex justify-center gap-8 contact-anim">
          {[Instagram, Twitter, Linkedin].map((Icon, i) => (
              <a key={i} href="#" className="w-12 h-12 rounded-full border border-slate-200 flex items-center justify-center text-slate-500 hover:bg-slate-900 hover:text-white hover:border-slate-900 transition-all duration-300">
                  <Icon size={20} />
              </a>
          ))}
      </div>
    </section>
  );
};

export default Contact;