# 📚 Lumina Implementation Guide

This document outlines the technical implementation details of the **Lumina** website, focusing on the premium animation architecture and component interactions.

## 🏗 Architecture Overview

The project is built with **React** and **Vite**, using **Tailwind CSS** for styling and **GSAP** (GreenSock Animation Platform) for complex animations.

### Key Components

1.  **`App.tsx`**: The main orchestrator.
2.  **`IntroAnimation.tsx`**: A dedicated overlay component for the initial brand reveal.
3.  **`Navbar.tsx`**: The persistent navigation bar that receives the "handoff" from the intro.

---

## 🎬 1. The Animated Entrance (`IntroAnimation.tsx`)

The entrance animation is designed to mimic high-end brand reveals (like Apple or Dyson). Because video files can be heavy and pixelated, we implemented this **entirely in code** using GSAP and DOM elements.

### 🔹 Particle System
We generate ~40 DOM nodes (`div`s) with random positions and sizes.
```tsx
// Logic in IntroAnimation.tsx
const p = document.createElement('div');
// ... styles ...
// Animate to center (0,0)
tl.to(p, { x: 0, y: 0, opacity: ... });
```
These particles "implode" to the center just before the text reveals.

### 🔹 Text Reveal & Shimmer
The "LUMINA" text uses a transparent color with a `background-clip` gradient. We animate the `background-position` to create a "shimmer" or light-sweep effect across the letters.
```css
/* Tailwind Class Equivalent */
.text-transparent { color: transparent; }
.bg-clip-text { background-clip: text; }
.bg-gradient-to-r { ... } /* from-slate-800 via-black to-slate-800 */
```

### 🔹 The Handoff
Instead of calculating complex coordinates to move the big logo *exactly* into the Navbar's small logo position, we use a visual sleight-of-hand:
1.  Verify the visual target (Top-Left corner).
2.  Animate the `IntroAnimation` logo towards that general direction (`top: 24px`, `left: 24px`).
3.  Simultaneously fade out the `IntroAnimation` overlay.
4.  Reveal the static `Navbar` (which has the logo in that exact position) underneath.

This creates a seamless "morphing" effect without requiring shared layout state.

---

## 🧭 2. State & Scroll Management (`App.tsx`)

### Lenis Integration
We use `@studio-freight/lenis` for smooth momentum scrolling. This is synchronized with GSAP's `ScrollTrigger` to ensure animations stay perfectly in sync with the smooth scroll.

```tsx
// App.tsx
useEffect(() => {
  const lenis = new Lenis({ ... });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });
}, []);
```

### Intro State
The `App` component holds the `isIntroComplete` state.
- **Initial**: `showIntro = true`, Main Content `opacity = 0`.
- **Completion**: Callback from `IntroAnimation` -> Sets `isIntroComplete = true`.
- **Result**: Main content fades in (`opacity-100`), `IntroAnimation` unmounts after a buffer.

---

## 🎨 3. Styling & Theming

- **Font**: We use standard sans-serif stacks (Inter equivalent) for a clean look.
- **Colors**: Strictly monochrome (Black, White, Slate-900) to maintain the "Premium/Luxury" aesthetic.
- **Micro-interactions**: Hover effects on the Navbar use a custom underline animation.

---

## 🔧 Future Improvements

- **Session Storage**: Currently, the animation plays on every refresh. To play it only once per session, we could check `sessionStorage` in `App.tsx`.
- **Canvas Particles**: For >1000 particles, migrating from DOM nodes to `<canvas>` would improve performance.
