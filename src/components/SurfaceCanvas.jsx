import { useEffect, useRef } from 'react';

// A slowly rotating implied-volatility surface drawn as a wireframe.
// Plain 2D canvas, ~30fps, paused when off-screen or the tab is hidden,
// and a single static frame when the user prefers reduced motion.

const NK = 26; // strikes (moneyness)
const NT = 18; // maturities

function vol(k, t) {
  // k in [-1, 1] (log-moneyness, scaled), t in (0, 1] (maturity, scaled)
  const atm = 0.2 + 0.05 * Math.exp(-3 * t); // short-dated term-structure bump
  const skew = -0.11 * k / Math.sqrt(t + 0.15);
  const smile = 0.16 * (k * k) / Math.sqrt(t + 0.1);
  return atm + skew + smile;
}

export default function SurfaceCanvas() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Precompute the surface (x = strike, y = vol, z = maturity), centred on 0
    const pts = [];
    for (let j = 0; j < NT; j++) {
      const t = (j + 1) / NT;
      const row = [];
      for (let i = 0; i < NK; i++) {
        const k = (i / (NK - 1)) * 2 - 1;
        row.push([k, Math.min(vol(k, t) - 0.3, 0.45) * 2.2, t * 2 - 1]);
      }
      pts.push(row);
    }

    let w = 0, h = 0, dpr = 1, raf = 0, last = 0, visible = true, angle = 0.65;
    let ink = '#f4f5f7', ice = '#bfe3ff';
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

    const readColors = () => {
      const cs = getComputedStyle(document.documentElement);
      ink = cs.getPropertyValue('--ink').trim() || ink;
      ice = cs.getPropertyValue('--ice').trim() || ice;
    };

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width; h = r.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      computeFit();
      draw();
    };

    // Fit: find the projected bounding box over a full rotation, then scale
    // and centre so the surface never leaves the canvas.
    let fit = { s: 1, cx: 0, cy: 0 };
    const raw = ([x, y, z], a) => {
      const c = Math.cos(a), s = Math.sin(a);
      const rx = x * c - z * s;
      const rz = x * s + z * c;
      const tilt = 0.52;
      const ry = y * Math.cos(tilt) - rz * Math.sin(tilt);
      const rz2 = y * Math.sin(tilt) + rz * Math.cos(tilt);
      const f = 3.4 / (3.4 + rz2);
      return [rx * f, -ry * f, rz2];
    };
    const computeFit = () => {
      let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
      for (let a = 0; a < Math.PI * 2; a += Math.PI / 24) {
        for (const row of pts) for (const p of row) {
          const [x, y] = raw(p, a);
          if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
        }
      }
      const pad = 0.92;
      const s = Math.min((w * pad) / (x1 - x0), (h * pad) / (y1 - y0));
      fit = { s, cx: w / 2 - ((x0 + x1) / 2) * s, cy: h / 2 - ((y0 + y1) / 2) * s };
    };

    const project = (p) => {
      const [x, y, z] = raw(p, angle);
      return [fit.cx + x * fit.s, fit.cy + y * fit.s, z];
    };


    function draw() {
      if (!w || !h) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      ctx.lineWidth = 1;
      const P = pts.map((row) => row.map(project));

      // maturity slices (smiles)
      for (let j = 0; j < NT; j++) {
        const front = j === 0;
        ctx.strokeStyle = front ? ice : ink;
        ctx.globalAlpha = front ? 0.9 : 0.1 + 0.22 * (1 - j / NT);
        ctx.beginPath();
        P[j].forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
        ctx.stroke();
      }
      // strike lines (term structure)
      ctx.strokeStyle = ink;
      for (let i = 0; i < NK; i += 1) {
        ctx.globalAlpha = i === (NK - 1) / 2 || i === Math.floor(NK / 2) ? 0.0 : 0.07;
        ctx.beginPath();
        for (let j = 0; j < NT; j++) {
          const [x, y] = P[j][i];
          j ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
        }
        ctx.stroke();
      }
      // ATM term structure highlighted
      const mid = Math.floor(NK / 2);
      ctx.strokeStyle = ice;
      ctx.globalAlpha = 0.55;
      ctx.beginPath();
      for (let j = 0; j < NT; j++) {
        const [x, y] = P[j][mid];
        j ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
      }
      ctx.stroke();
      // nodes on the front smile
      ctx.fillStyle = ice;
      ctx.globalAlpha = 0.9;
      P[0].forEach(([x, y], i) => {
        if (i % 5 === 0) { ctx.beginPath(); ctx.arc(x, y, 1.8, 0, Math.PI * 2); ctx.fill(); }
      });
      ctx.globalAlpha = 1;
    }

    const loop = (now) => {
      raf = requestAnimationFrame(loop);
      if (now - last < 33) return; // ~30fps is plenty for a slow rotation
      const dt = Math.min(now - last, 100);
      last = now;
      angle += dt * 0.00012;
      draw();
    };
    const start = () => {
      if (raf || reduce.matches || !visible || document.hidden) return;
      last = performance.now();
      raf = requestAnimationFrame(loop);
    };
    const stop = () => { cancelAnimationFrame(raf); raf = 0; };

    readColors();
    resize();
    start();

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; visible ? start() : stop(); });
    io.observe(canvas);
    const onVis = () => (document.hidden ? stop() : start());
    document.addEventListener('visibilitychange', onVis);
    const mo = new MutationObserver(() => { readColors(); draw(); });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    const onMotion = () => (reduce.matches ? stop() : start());
    // Pause while the WebGL globe has taken over the hero (desktop)
    const parent = canvas.parentElement;
    const syncVanta = () => {
      if (parent.classList.contains('vanta-on')) { visible = false; stop(); }
      else { visible = true; start(); }
    };
    const vo = new MutationObserver(syncVanta);
    vo.observe(parent, { attributes: true, attributeFilter: ['class'] });
    reduce.addEventListener?.('change', onMotion);

    return () => {
      stop(); ro.disconnect(); io.disconnect(); mo.disconnect(); vo.disconnect();
      document.removeEventListener('visibilitychange', onVis);
      reduce.removeEventListener?.('change', onMotion);
    };
  }, []);

  return <canvas ref={ref} className="surface" aria-hidden="true" />;
}
