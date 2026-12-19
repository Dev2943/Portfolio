import { useCallback, useEffect, useState } from 'react';
import { Analytics } from '@vercel/analytics/react';
import CommandPalette from './components/CommandPalette.jsx';
import Experience from './components/Experience.jsx';
import Hero from './components/Hero.jsx';
import Nav from './components/Nav.jsx';
import Projects from './components/Projects.jsx';
import { About, Contact, Education, Footer, OpenSource, Skills } from './components/Sections.jsx';

// Fade elements in as they enter the viewport. Content is fully visible
// without JS; the .js class (set in index.html) opts into the effect.
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.rv, .tl');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('in'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      }),
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

// Pointer-following highlight on glass surfaces
function useGlassLight() {
  useEffect(() => {
    if (!window.matchMedia('(hover: hover)').matches) return;
    let frame = 0;
    const onMove = (e) => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const g = e.target instanceof Element ? e.target.closest('.glass') : null;
        if (!g) return;
        const r = g.getBoundingClientRect();
        g.style.setProperty('--mx', `${e.clientX - r.left}px`);
        g.style.setProperty('--my', `${e.clientY - r.top}px`);
      });
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);
}

// Lenis, GSAP, Vanta and the cursor effects live in a separate chunk that is
// only fetched when the visitor allows motion (see src/motion/index.js).
function useMotion() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let dispose = null, cancelled = false;
    import('./motion/index.js')
      .then((m) => { if (!cancelled) dispose = m.init(); })
      .catch(() => document.documentElement.classList.remove('js-gs'));
    return () => { cancelled = true; dispose?.(); };
  }, []);
}

export default function App() {
  const [palette, setPalette] = useState(false);
  const openPalette = useCallback(() => setPalette(true), []);
  const closePalette = useCallback(() => setPalette(false), []);

  useReveal();
  useGlassLight();
  useMotion();

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPalette((p) => !p);
      } else if (e.key === '/' && !/input|textarea|select/i.test(document.activeElement?.tagName || '')) {
        e.preventDefault();
        setPalette(true);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <div className="field" aria-hidden="true"><div className="glow" /><div className="glow b" /><div className="spot" /></div>
      <Nav onOpenPalette={openPalette} />
      <main id="main" tabIndex={-1}>
        <Hero />
        <About />
        <Projects />
        <Experience />
        <OpenSource />
        <Skills />
        <Education />
        <Contact />
      </main>
      <Footer />
      <CommandPalette open={palette} onClose={closePalette} />
      {/* Visitor counts: Vercel dashboard → Analytics (cookie-free) */}
      <Analytics />
    </>
  );
}
