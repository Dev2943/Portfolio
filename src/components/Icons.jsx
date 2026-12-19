// Small inline icon set (no icon library dependency).
const base = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true };

export const ArrowUpRight = (p) => (
  <svg viewBox="0 0 12 12" {...base} {...p}><path d="M3 9 9 3M4 3h5v5" /></svg>
);
export const ArrowRight = (p) => (
  <svg viewBox="0 0 12 12" {...base} {...p}><path d="M2 6h8M6.5 2.5 10 6l-3.5 3.5" /></svg>
);
export const Download = (p) => (
  <svg viewBox="0 0 14 14" {...base} {...p}><path d="M7 2v7M3.8 6.2 7 9.4l3.2-3.2M2.5 12h9" /></svg>
);
export const Chevron = (p) => (
  <svg viewBox="0 0 12 12" {...base} strokeWidth={1.8} {...p}><path d="M2.5 4.5 6 8l3.5-3.5" /></svg>
);
export const Search = (p) => (
  <svg viewBox="0 0 16 16" {...base} {...p}><circle cx="7" cy="7" r="4.6" /><path d="m10.4 10.4 3.4 3.4" /></svg>
);
export const Sun = (p) => (
  <svg viewBox="0 0 16 16" {...base} {...p}>
    <circle cx="8" cy="8" r="2.8" />
    <path d="M8 1.5v1.6M8 12.9v1.6M1.5 8h1.6M12.9 8h1.6M3.4 3.4l1.1 1.1M11.5 11.5l1.1 1.1M3.4 12.6l1.1-1.1M11.5 4.5l1.1-1.1" />
  </svg>
);
export const Moon = (p) => (
  <svg viewBox="0 0 16 16" {...base} {...p}><path d="M13.2 9.6A5.6 5.6 0 0 1 6.4 2.8a5.6 5.6 0 1 0 6.8 6.8Z" /></svg>
);
export const GitHub = (p) => (
  <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" {...p}>
    <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
  </svg>
);
const skillIcons = {
  sigma: <path d="M12 3H4l4.5 5L4 13h8" />,
  chart: <path d="M2.5 13.5h11M4 11l3-3.5 2.5 2L13 4.5" />,
  code: <path d="M5.5 4.5 2 8l3.5 3.5M10.5 4.5 14 8l-3.5 3.5M9 3 7 13" />,
  stack: <path d="M8 2 2 5l6 3 6-3-6-3ZM2 8l6 3 6-3M2 11l6 3 6-3" />,
};
export const SkillIcon = ({ name }) => <svg viewBox="0 0 16 16" {...base}>{skillIcons[name]}</svg>;
