// One place for programmatic scrolling. Uses Lenis when the motion layer is
// running (so smooth-scroll and ScrollTrigger stay in sync), otherwise the
// browser's native scrolling. Both honor each element's CSS scroll-margin-top.

const reduce = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function scrollToEl(target, { duration = 1.1 } = {}) {
  const el = typeof target === 'string' ? document.getElementById(target) : target;
  if (!el) return;
  const lenis = window.__lenis;
  if (el.id === 'top') {
    if (lenis) lenis.scrollTo(0, { duration });
    else window.scrollTo({ top: 0, behavior: reduce() ? 'auto' : 'smooth' });
    return;
  }
  if (lenis) {
    lenis.scrollTo(el, { duration }); // Lenis applies the element's scroll-margin-top itself
  } else {
    el.scrollIntoView({ behavior: reduce() ? 'auto' : 'smooth', block: 'start' });
  }
}
