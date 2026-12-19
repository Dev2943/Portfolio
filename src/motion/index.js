// ─────────────────────────────────────────────────────────────────────────────
// Motion layer. Loaded after hydration and only when the visitor allows motion.
//
//   Lenis smooth scrolling, driven by the GSAP ticker so ScrollTrigger stays in sync
//   GSAP ScrollTrigger + SplitText: hero name, hero recede, statement scroll-reveal,
//     contact headline, scroll-velocity marquee
//   Vanta GLOBE (three.js), lazy-loaded on desktop with WebGL; cursor-responsive
//   Cursor spotlight on the background grid
//   Magnet (React Bits): buttons lean toward the cursor
//   TiltedCard (React Bits): project and experience cards tilt toward the pointer
//   ClickSpark (React Bits): green/red sparks on click
//
// Everything is additive: the page is complete without this file, and init()
// returns a dispose() that removes every listener, tween and DOM change.
// ─────────────────────────────────────────────────────────────────────────────
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';
import { scrollToEl } from '../lib/scroll.js';

gsap.registerPlugin(ScrollTrigger, SplitText);

const mq = (q) => window.matchMedia(q).matches;

export function init() {
  const root = document.documentElement;
  const canHover = mq('(hover: hover) and (pointer: fine)');
  const cleanups = [];
  const on = (target, type, fn, opts) => {
    target.addEventListener(type, fn, opts);
    cleanups.push(() => target.removeEventListener(type, fn, opts));
  };

  clearTimeout(window.__gsFail);
  root.classList.add('gs');
  const ctx = gsap.context(() => {});

  // ── Lenis smooth scroll ───────────────────────────────────────────────────
  const lenis = new Lenis({ lerp: 0.11, wheelMultiplier: 1, smoothWheel: true, autoRaf: false });
  window.__lenis = lenis;
  lenis.on('scroll', ScrollTrigger.update);
  const lenisTick = (t) => lenis.raf(t * 1000);
  gsap.ticker.add(lenisTick);
  gsap.ticker.lagSmoothing(0);
  cleanups.push(() => {
    gsap.ticker.remove(lenisTick);
    gsap.ticker.lagSmoothing(500, 33);
    lenis.destroy();
    delete window.__lenis;
  });

  // In-page links glide through Lenis and respect each target's scroll-margin
  on(document, 'click', (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = e.target.closest?.('a[href^="#"]');
    if (!a || a.classList.contains('skip')) return;
    const id = a.getAttribute('href').slice(1);
    const el = id && document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    scrollToEl(el);
    history.replaceState(null, '', id === 'top' ? location.pathname : `#${id}`);
  });

  // ── Cursor spotlight on the background grid ───────────────────────────────
  const field = document.querySelector('.field');
  if (field && canHover) {
    let px = 0, py = 0, queued = false;
    on(document, 'pointermove', (e) => {
      px = e.clientX; py = e.clientY;
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => {
        queued = false;
        field.style.setProperty('--px', `${px}px`);
        field.style.setProperty('--py', `${py}px`);
        field.classList.add('live');
      });
    }, { passive: true });
    on(root, 'mouseleave', () => field.classList.remove('live'));
    cleanups.push(() => field.classList.remove('live'));
  }

  // ── Magnet (React Bits) ───────────────────────────────────────────────────
  if (canHover) {
    const mags = [...document.querySelectorAll('[data-magnet]')].map((w) => ({
      w, active: false, pad: w.dataset.magnet === 'nav' ? 6 : 70, str: w.dataset.magnet === 'nav' ? 6 : 3,
    }));
    on(window, 'mousemove', (e) => {
      for (const m of mags) {
        const r = m.w.getBoundingClientRect();
        const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
        if (Math.abs(cx - e.clientX) < r.width / 2 + m.pad && Math.abs(cy - e.clientY) < r.height / 2 + m.pad) {
          m.active = true;
          m.w.style.transition = 'transform .3s ease-out';
          m.w.style.transform = `translate3d(${((e.clientX - cx) / m.str).toFixed(1)}px,${((e.clientY - cy) / m.str).toFixed(1)}px,0)`;
        } else if (m.active) {
          m.active = false;
          m.w.style.transition = 'transform .5s ease-in-out';
          m.w.style.transform = 'translate3d(0,0,0)';
        }
      }
    }, { passive: true });
    cleanups.push(() => mags.forEach((m) => { m.w.style.transform = ''; m.w.style.transition = ''; }));
  }

  // ── TiltedCard (React Bits) ───────────────────────────────────────────────
  // Delegated, so cards that appear later (filters, accordions) just work.
  // Larger cards tilt less, so a wide experience card moves as gently as a small one.
  if (canHover) {
    const setters = new WeakMap();
    let current = null;
    const get = (card) => {
      let s = setters.get(card);
      if (!s) {
        const o = { duration: 0.5, ease: 'power3.out' };
        gsap.set(card, { transformPerspective: 900 });
        s = { rx: gsap.quickTo(card, 'rotationX', o), ry: gsap.quickTo(card, 'rotationY', o), y: gsap.quickTo(card, 'y', o) };
        setters.set(card, s);
      }
      return s;
    };
    const release = (card) => { const s = setters.get(card); if (s) { s.rx(0); s.ry(0); s.y(0); } };
    on(document, 'pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      const card = e.target.closest?.('[data-tilt]');
      if (card !== current) { if (current) release(current); current = card; }
      if (!card) return;
      const r = card.getBoundingClientRect();
      const amp = 9 * Math.min(1, Math.max(0.35, 400 / Math.max(r.width, r.height * 1.6)));
      const px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5;
      const s = get(card);
      s.rx(-py * amp); s.ry(px * amp); s.y(-4);
    }, { passive: true });
    on(root, 'mouseleave', () => { if (current) release(current); current = null; });
    cleanups.push(() => gsap.set('[data-tilt]', { clearProps: 'transform' }));
  }

  // ── ClickSpark (React Bits) ───────────────────────────────────────────────
  {
    const c = document.createElement('canvas');
    c.id = 'sparkCanvas';
    c.setAttribute('aria-hidden', 'true');
    document.body.appendChild(c);
    const x = c.getContext('2d');
    let sparks = [], raf = 0, dpr = 1, up = '#58D68D', down = '#FF6B6B';
    const size = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      c.width = innerWidth * dpr; c.height = innerHeight * dpr;
      x.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const draw = (now) => {
      x.clearRect(0, 0, innerWidth, innerHeight);
      x.lineWidth = 1.6; x.lineCap = 'round';
      sparks = sparks.filter((s) => {
        x.strokeStyle = s.c;
        const p = (now - s.t) / 420;
        if (p >= 1) return false;
        const e = p * (2 - p), d = e * 18, len = 10 * (1 - e);
        x.beginPath();
        x.moveTo(s.x + d * Math.cos(s.a), s.y + d * Math.sin(s.a));
        x.lineTo(s.x + (d + len) * Math.cos(s.a), s.y + (d + len) * Math.sin(s.a));
        x.stroke();
        return true;
      });
      raf = sparks.length ? requestAnimationFrame(draw) : 0;
    };
    size();
    on(window, 'resize', size, { passive: true });
    on(document, 'click', (e) => {
      if (!e.clientX && !e.clientY) return; // keyboard-triggered clicks
      const cs = getComputedStyle(root);
      up = cs.getPropertyValue('--up').trim() || up;
      down = cs.getPropertyValue('--down').trim() || down;
      const now = performance.now();
      // Alternating green/red rays, like a tick up and a tick down
      for (let i = 0; i < 8; i++) sparks.push({ x: e.clientX, y: e.clientY, a: (Math.PI * 2 * i) / 8, t: now, c: i % 2 ? down : up });
      if (!raf) raf = requestAnimationFrame(draw);
    }, { passive: true });
    cleanups.push(() => { cancelAnimationFrame(raf); c.remove(); });
  }

  // ── GSAP choreography ─────────────────────────────────────────────────────
  ctx.add(() => {
    // SplitText: the name rises letter by letter
    const lines = document.querySelectorAll('.hero h1 .ln > span');
    if (lines.length) {
      const split = SplitText.create(lines, { type: 'chars', charsClass: 'ch', aria: 'none' });
      gsap.from(split.chars, { yPercent: 118, rotate: 7, duration: 1.25, ease: 'power4.out', stagger: 0.05, delay: 0.1 });
    }

    // The hero name recedes as you scroll past it
    gsap.to('.hero h1', {
      scale: 0.93, yPercent: -5, opacity: 0.28, filter: 'blur(5px)', transformOrigin: '0% 100%', ease: 'none',
      scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom 25%', scrub: true },
    });

    // ScrollReveal: the statement sharpens word by word as it scrolls in
    const st = document.querySelector('.statement');
    if (st) {
      const words = SplitText.create(st, { type: 'words', wordsClass: 'w', aria: 'none' }).words; // whole words still read naturally
      gsap.fromTo(st, { rotate: 1.6 }, { rotate: 0, ease: 'none', scrollTrigger: { trigger: st, start: 'top bottom', end: 'top 55%', scrub: true } });
      gsap.fromTo(words, { opacity: 0.12, filter: 'blur(5px)' }, {
        opacity: 1, filter: 'blur(0px)', ease: 'none', stagger: 0.06,
        scrollTrigger: { trigger: st, start: 'top 84%', end: 'bottom 58%', scrub: true },
      });
    }

    // Contact headline: masked line-by-line reveal (re-splits on resize)
    const ch2 = document.querySelector('.contact h2');
    if (ch2) {
      SplitText.create(ch2, {
        type: 'lines,words', mask: 'lines', aria: 'none', autoSplit: true,
        onSplit: (self) => gsap.from(self.words, {
          yPercent: 110, duration: 1, ease: 'power4.out', stagger: 0.045,
          scrollTrigger: { trigger: ch2, start: 'top 86%', once: true },
        }),
      });
    }

    // ScrollVelocity: the organization strip speeds up and flips with the scroll
    const track = document.querySelector('.mq-track');
    if (track && track.children.length > 1) {
      let x = 0, dir = -1, vel = 0, paused = false, half = 0;
      const measure = () => { half = track.firstElementChild.getBoundingClientRect().width; };
      measure();
      on(window, 'resize', measure, { passive: true });
      on(track.parentNode, 'pointerenter', () => { paused = true; });
      on(track.parentNode, 'pointerleave', () => { paused = false; });
      const tick = (t, dt) => {
        vel += (lenis.velocity * 60 - vel) * 0.12;
        if (vel < -30) dir = 1; else if (vel > 30) dir = -1;
        x += dir * ((paused ? 0 : 46) + Math.min(Math.abs(vel) * 0.35, 900)) * (dt / 1000);
        if (half > 0) { if (x <= -half) x += half; else if (x > 0) x -= half; }
        track.style.transform = `translate3d(${x.toFixed(2)}px,0,0)`;
      };
      gsap.ticker.add(tick);
      cleanups.push(() => { gsap.ticker.remove(tick); track.style.transform = ''; });
    }
  });

  // Layout changes (fonts, accordions, filters) move trigger positions
  const refresh = () => ScrollTrigger.refresh();
  document.fonts?.ready.then(refresh);
  on(window, 'load', refresh);
  let rt;
  on(document, 'click', (e) => {
    if (e.target.closest?.('.xp-head, .fchip, .toggle-all, .tl-row')) {
      clearTimeout(rt);
      rt = setTimeout(refresh, 700);
    }
  });
  cleanups.push(() => clearTimeout(rt));

  // ── Vanta GLOBE (desktop, WebGL) ──────────────────────────────────────────
  const disposeVanta = startVanta(canHover);

  return () => {
    disposeVanta();
    cleanups.reverse().forEach((fn) => fn());
    ctx.revert();
    ScrollTrigger.getAll().forEach((t) => t.kill());
    root.classList.remove('gs', 'js-gs');
  };
}

function webglOK() {
  try {
    const c = document.createElement('canvas');
    return !!(window.WebGLRenderingContext && (c.getContext('webgl') || c.getContext('experimental-webgl')));
  } catch {
    return false;
  }
}

function startVanta(canHover) {
  const el = document.querySelector('.hero-field');
  if (!el || !canHover || !mq('(min-width: 901px)') || !webglOK()) return () => {};

  const root = document.documentElement;
  let effect = null, disposed = false, timer = 0, mo = null;
  const colors = () =>
    root.dataset.theme === 'light'
      ? { color: 0x2f6bff, color2: 0x8a8f99, backgroundColor: 0xedeef1 }
      : { color: 0xbfe3ff, color2: 0x6b7480, backgroundColor: 0x09090b };

  const create = (THREE, GLOBE) => {
    if (disposed) return;
    try {
      effect = GLOBE({
        el, THREE, mouseControls: true, touchControls: false, gyroControls: false,
        minHeight: 200, minWidth: 200, scale: 1, scaleMobile: 1, size: 1.05, backgroundAlpha: 0, ...colors(),
      });
      requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('vanta-on')));
    } catch {
      effect = null;
    }
  };

  const load = () => {
    Promise.all([import('three'), import('vanta/dist/vanta.globe.min.js')])
      .then(([THREE, mod]) => {
        const GLOBE = mod.default || mod;
        create(THREE, GLOBE);
        // Recolor on theme change
        mo = new MutationObserver(() => {
          if (!effect) return;
          try { effect.destroy(); } catch { /* already gone */ }
          effect = null;
          el.classList.remove('vanta-on');
          create(THREE, GLOBE);
        });
        mo.observe(root, { attributes: true, attributeFilter: ['data-theme'] });
      })
      .catch(() => {});
  };

  const kick = () => { timer = setTimeout(load, 250); };
  if (document.readyState === 'complete') kick();
  else window.addEventListener('load', kick, { once: true });

  return () => {
    disposed = true;
    clearTimeout(timer);
    window.removeEventListener('load', kick);
    mo?.disconnect();
    try { effect?.destroy(); } catch { /* ignore */ }
    el.classList.remove('vanta-on');
  };
}
