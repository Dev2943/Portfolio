import { useEffect, useMemo, useRef, useState } from 'react';
import { nav, profile, projects } from '../data.js';
import { scrollToEl } from '../lib/scroll.js';
import { Search } from './Icons.jsx';

function buildItems() {
  const go = (id) => () => scrollToEl(id);
  const open = (url) => () => window.open(url, '_blank', 'noopener');
  return [
    ...[{ id: 'top', label: 'Home' }, { id: 'about', label: 'About' }, ...nav, { id: 'contact', label: 'Contact' }].map((s) => ({
      group: 'Sections', label: s.label, hint: 'Jump', run: go(s.id),
    })),
    ...projects.map((p) => ({
      group: 'Projects',
      label: p.title,
      hint: p.demo ? 'Live demo' : 'Project',
      keywords: p.tags.join(' '),
      run: () => {
        window.dispatchEvent(new CustomEvent('portfolio:show-project', { detail: p.id }));
        requestAnimationFrame(() => go(`p-${p.id}`)());
      },
    })),
    { group: 'Links', label: 'Download résumé (PDF)', hint: 'PDF', run: open(profile.resume) },
    { group: 'Links', label: 'Email Dev', hint: profile.email, run: () => { window.location.href = `mailto:${profile.email}`; } },
    { group: 'Links', label: 'GitHub', hint: profile.githubHandle, run: open(profile.github) },
    { group: 'Links', label: 'LinkedIn', hint: profile.linkedinHandle, run: open(profile.linkedin) },
  ];
}

export default function CommandPalette({ open, onClose }) {
  const [q, setQ] = useState('');
  const [sel, setSel] = useState(0);
  const inputRef = useRef(null);
  const listRef = useRef(null);
  const items = useMemo(buildItems, []);

  const results = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return items;
    // Title matches rank above tag/keyword matches; original order otherwise
    const rank = (i) => { const p = i.label.toLowerCase().indexOf(s); return p === 0 ? 0 : p > 0 ? 1 : 2; };
    return items
      .map((it, idx) => ({ it, idx }))
      .filter(({ it }) => `${it.label} ${it.group} ${it.keywords || ''}`.toLowerCase().includes(s))
      .sort((a, b) => rank(a.it) - rank(b.it) || a.idx - b.idx)
      .map(({ it }) => it);
  }, [q, items]);

  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement;
    setQ(''); setSel(0);
    requestAnimationFrame(() => inputRef.current?.focus());
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.__lenis?.stop();
    return () => {
      document.body.style.overflow = prevOverflow;
      window.__lenis?.start();
      prev?.focus?.({ preventScroll: true });
    };
  }, [open]);

  useEffect(() => { setSel(0); }, [q]);

  useEffect(() => {
    listRef.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: 'nearest' });
  }, [sel]);

  if (!open) return null;

  const run = (item) => { onClose(); setTimeout(item.run, 10); };

  const onKey = (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setSel((s) => Math.min(s + 1, results.length - 1)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setSel((s) => Math.max(s - 1, 0)); }
    else if (e.key === 'Enter' && results[sel]) { e.preventDefault(); run(results[sel]); }
    else if (e.key === 'Escape') { e.preventDefault(); onClose(); }
    else if (e.key === 'Tab') { e.preventDefault(); } // keep focus in the dialog
  };

  let lastGroup = '';
  return (
    <div className="cmdk" role="dialog" aria-modal="true" aria-label="Search the site">
      <div className="cmdk-back" onClick={onClose} />
      <div className="cmdk-panel glass">
        <div className="cmdk-in">
          <Search />
          <input
            ref={inputRef}
            autoFocus
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onKeyDown={onKey}
            placeholder="Search projects, sections, links…"
            role="combobox"
            aria-expanded="true"
            aria-controls="cmdk-list"
            aria-activedescendant={results[sel] ? `cmdk-${sel}` : undefined}
            aria-autocomplete="list"
            autoComplete="off"
            spellCheck="false"
          />
          <kbd>esc</kbd>
        </div>
        <div className="cmdk-list" id="cmdk-list" role="listbox" ref={listRef} aria-label="Results" data-lenis-prevent>
          {results.length === 0 && <div className="none">No results for “{q}”</div>}
          {results.map((item, i) => {
            const header = item.group !== lastGroup ? (lastGroup = item.group) : null;
            return (
              <div key={`${item.group}-${item.label}`} role="presentation">
                {header && <div className="grp" role="presentation">{header}</div>}
                <div
                  id={`cmdk-${i}`}
                  role="option"
                  aria-selected={i === sel}
                  onMouseMove={() => sel !== i && setSel(i)}
                  onClick={() => run(item)}
                >
                  <span>{item.label}</span>
                  <small>{item.hint}</small>
                </div>
              </div>
            );
          })}
        </div>
        <div className="cmdk-foot" aria-hidden="true">
          <span><kbd>↑</kbd><kbd>↓</kbd>navigate</span>
          <span><kbd>↵</kbd>open</span>
          <span><kbd>esc</kbd>close</span>
        </div>
      </div>
    </div>
  );
}
