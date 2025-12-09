import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

interface IntroAnimationProps {
    onComplete: () => void;
}

const IntroAnimation: React.FC<IntroAnimationProps> = ({ onComplete }) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const textRef = useRef<HTMLHeadingElement>(null);
    const particlesRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline({
                onComplete: () => {
                    onComplete();
                }
            });

            // 0. Setup: Center everything
            gsap.set(textRef.current, {
                opacity: 0,
                scale: 0.8,
                filter: 'blur(10px)',
                y: 20
            });

            // 1. Create and Animate Particles
            const particleCount = 40;
            const particleContainer = particlesRef.current;

            if (particleContainer) {
                // Clear previous if any
                particleContainer.innerHTML = '';

                for (let i = 0; i < particleCount; i++) {
                    const p = document.createElement('div');
                    p.classList.add('absolute', 'bg-slate-200', 'rounded-full', 'opacity-0');

                    // Random size
                    const size = Math.random() * 3 + 1;
                    p.style.width = `${size}px`;
                    p.style.height = `${size}px`;

                    // Random starting position (spread out)
                    const angle = Math.random() * Math.PI * 2;
                    const radius = Math.random() * 300 + 100; // 100-400px radius
                    const startX = Math.cos(angle) * radius;
                    const startY = Math.sin(angle) * radius;

                    gsap.set(p, { x: startX, y: startY, opacity: 0 });
                    particleContainer.appendChild(p);

                    // Animate to center
                    tl.to(p, {
                        x: 0,
                        y: 0,
                        opacity: Math.random() * 0.5 + 0.2,
                        duration: 1.5 + Math.random(),
                        ease: 'power3.inOut'
                    }, 0); // Start together
                }

                // Fade out particles as text appears
                tl.to(particleContainer.children, {
                    opacity: 0,
                    scale: 0,
                    duration: 0.5,
                    stagger: 0.01
                }, '-=0.5');
            }

            // 2. Reveal Text "LUMINA"
            tl.to(textRef.current, {
                opacity: 1,
                scale: 1,
                filter: 'blur(0px)',
                y: 0,
                duration: 1.5,
                ease: 'power4.out',
            }, '-=0.8');

            // 3. Shimmer Effect (Light Sweep)
            // We'll use a CSS variable or background-position to animate
            tl.fromTo(textRef.current,
                { backgroundPosition: '-200% center' },
                {
                    backgroundPosition: '200% center',
                    duration: 1.5,
                    ease: 'power2.inOut',
                    immediateRender: false
                },
                '-=1.0'
            );

            // 4. Hold for a moment
            tl.to({}, { duration: 0.5 });

            // 5. Move to Top Left (mimicking the Navbar position)
            // Navbar logo is usually: fixed/absolute top-6 left-6 (24px)
            // Text size changes from 6xl/8xl to 2xl.

            const isMobile = window.innerWidth < 768;
            // Calculations to align center of big text to center of small text would be ideal, 
            // but relying on "top left" coordinate animation is robust enough visuals.

            // We want to fade out the White Background so the site reveals underneath,
            // BUT keep the Text visible so it looks like it landed there.

            tl.to(textRef.current, {
                top: '24px',
                left: '24px',
                x: 0,
                y: 0,
                xPercent: 0,
                yPercent: 0,
                transformOrigin: 'top left', // Important for scaling
                scale: isMobile ? 0.4 : 0.3, // Approximate scale to match 2xl
                // We do NOT fade opacity to 0 here. We keep it 1.
                duration: 1.2,
                ease: 'power3.inOut',
            }, 'move');

            // Simultaneously fade out the container background (but not the text)
            // We can't fade 'containerRef' because text is inside it.
            // We need to target the background element specifically if we had one,
            // OR we just animate standard properties.
            // Since the container has `bg-white`, we can animate that to `rgba(255,255,255,0)`.

            tl.to(containerRef.current, {
                backgroundColor: 'rgba(255, 255, 255, 0)',
                duration: 0.8,
                ease: 'power2.inOut',
                delay: 0.4 // Start fading halfway through movement
            }, 'move');

        }, containerRef);

        return () => ctx.revert();
    }, [onComplete]);

    return (
        <div
            ref={containerRef}
            className="fixed inset-0 z-[100] bg-white flex items-center justify-center overflow-hidden pointer-events-none" // pointer-events-none so users can click nav immediately after
        >
            {/* Particle Container */}
            <div ref={particlesRef} className="absolute inset-0 pointer-events-none" />

            {/* Main Text */}
            <h1
                ref={textRef}
                // Removed 'fixed' positioning logic from GSAP set, we'll let CSS/GSAP handle it.
                // Added top-1/2 left-1/2 -translate... for initial centering via CSS if GSAP fails, 
                // but GSAP handles it.
                className="absolute text-6xl md:text-8xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-slate-800 via-black to-slate-800 bg-[length:200%_auto] z-10"
                style={{
                    fontFamily: '"Inter", sans-serif',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)' // CSS centering initially
                }}
            >
                LUMINA.
            </h1>
        </div>
    );
};

export default IntroAnimation;
