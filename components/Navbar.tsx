import React, { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import gsap from 'gsap';
import { NavItem } from '../types';

const navItems: NavItem[] = [
  { label: 'Work', href: '#portfolio' },
  { label: 'Studio', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' }
];

interface NavbarProps {
  showLogo?: boolean;
}

const Navbar: React.FC<NavbarProps> = ({ showLogo = true }) => {
  const [isOpen, setIsOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      gsap.to(menuRef.current, {
        height: '100vh',
        opacity: 1,
        duration: 0.6,
        ease: 'power4.out',
        display: 'flex',
      });
      gsap.fromTo(
        '.mobile-link',
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, stagger: 0.1, delay: 0.2 }
      );
    } else {
      gsap.to(menuRef.current, {
        height: 0,
        opacity: 0,
        duration: 0.4,
        ease: 'power3.in',
        display: 'none',
      });
    }
  }, [isOpen]);

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault(); // Prevent standard jump/reload
    setIsOpen(false);

    if (href === '#') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const element = document.querySelector(href);
    if (element) {
      // Use Lenis scroll if available via window or just native smooth
      // Since we use Lenis in App, native scrollIntoView might be fighting it,
      // but usually 'behavior: smooth' works okay with Lenis hijacking.
      // Better:
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav
      ref={navRef}
      className="fixed top-0 left-0 w-full z-50 px-6 py-6 flex justify-between items-center transition-all duration-300"
    >
      <div
        className="relative z-50 mix-blend-difference text-slate-900 cursor-pointer transition-opacity duration-500"
        style={{ opacity: showLogo ? 1 : 0 }}
      >
        <a href="#" onClick={(e) => handleScroll(e, '#')}>
          <h1 className="text-2xl font-semibold tracking-tight">LUMINA.</h1>
        </a>
      </div>

      {/* Desktop Menu */}
      <div className="hidden md:flex gap-8 items-center bg-white/80 backdrop-blur-md px-8 py-3 rounded-full shadow-sm border border-white/40">
        {navItems.map((item) => (
          <a
            key={item.label}
            href={item.href}
            onClick={(e) => handleScroll(e, item.href)}
            className="text-sm font-medium text-slate-600 hover:text-black transition-colors relative group"
          >
            {item.label}
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-black transition-all duration-300 group-hover:w-full"></span>
          </a>
        ))}
      </div>

      {/* Mobile Menu Toggle */}
      <button
        className="md:hidden relative z-50 p-2 text-slate-800"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle menu"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Mobile Fullscreen Menu */}
      <div
        ref={menuRef}
        className="fixed top-0 left-0 w-full h-0 bg-white/95 backdrop-blur-xl hidden flex-col justify-center items-center gap-8 overflow-hidden z-40"
      >
        {navItems.map((item) => (
          <a
            key={item.label}
            href={item.href}
            onClick={(e) => handleScroll(e, item.href)}
            className="mobile-link text-4xl font-serif text-slate-800 hover:text-brand-purple transition-colors relative group"
          >
            {item.label}
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-black transition-all duration-300 group-hover:w-full"></span>
          </a>
        ))}
      </div>
    </nav>
  );
};

export default Navbar;