import { useEffect, useState } from 'react';
import { nav, profile } from '../data.js';
import { Moon, Search, Sun } from './Icons.jsx';

function getTheme() {
  return document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
}

export default function Nav({ onOpenPalette }) {
  const [theme, setTheme] = useState('dark');
  const [active, setActive] = useState('');
  const [mac, setMac] = useState(true);

  useEffect(() => {
    setTheme(getTheme());
    setMac(/Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent));
  }, []);

  // Highlight the section currently in view
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const ids = nav.map((n) => n.id);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(ids.includes(e.target.id) ? e.target.id : '');
        });
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    document.querySelectorAll('main > section[id]').forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  const toggleTheme = () => {
    const next = getTheme() === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', next === 'light' ? '#EDEEF1' : '#09090B');
    try { localStorage.setItem('theme', next); } catch { /* storage unavailable */ }
    setTheme(next);
  };

  return (
    <header className="nav glass">
      <a className="brand" href="#top" aria-label={`${profile.name}, back to top`}>
        <span className="dot" aria-hidden="true" />
        {profile.name}
      </a>
      <nav aria-label="Primary">
        <ul>
          {nav.map((n) => (
            <li key={n.id}>
              <a href={`#${n.id}`} className={active === n.id ? 'active' : undefined} aria-current={active === n.id ? 'true' : undefined}>
                {n.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <div className="nav-right">
        <button className="icon-btn kbd-btn" onClick={onOpenPalette} aria-label="Search and jump to (Command K)">
          <Search />
          <span>Jump to</span>
          <kbd>{mac ? '⌘K' : 'Ctrl K'}</kbd>
        </button>
        <button
          className="icon-btn theme-btn"
          onClick={toggleTheme}
          aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
        >
          {theme === 'dark' ? <Sun /> : <Moon />}
        </button>
        <span className="magnet" data-magnet="nav"><a className="cta" href="#contact">Get in touch</a></span>
      </div>
    </header>
  );
}
