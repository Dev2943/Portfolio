import { useEffect, useState } from 'react';
import { experience, experienceFilters } from '../data.js';
import { Chevron } from './Icons.jsx';
import { scrollToEl } from '../lib/scroll.js';
import Rich from './Rich.jsx';
import Section from './Section.jsx';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const toIdx = (ym) => { const [y, m] = ym.split('-').map(Number); return y * 12 + (m - 1); };
const fmt = (ym) => { const [y, m] = ym.split('-').map(Number); return `${MONTHS[m - 1]} ${y}`; };

// Timeline spans whole years around the data
const firstYear = Math.min(...experience.map((x) => +x.start.slice(0, 4)));
const lastYear = Math.max(...experience.map((x) => +x.end.slice(0, 4))) + 1;
const T0 = firstYear * 12;
const SPAN = (lastYear - firstYear) * 12;
const years = Array.from({ length: lastYear - firstYear + 1 }, (_, i) => firstYear + i);

export default function Experience() {
  const [filter, setFilter] = useState('all');
  const [open, setOpen] = useState(() => new Set([experience[0].id]));
  const [today, setToday] = useState(null);

  // Computed on the client so the pre-rendered HTML never goes stale
  useEffect(() => {
    const d = new Date();
    const pos = (d.getFullYear() * 12 + d.getMonth() + d.getDate() / 31 - T0) / SPAN;
    if (pos >= 0 && pos <= 1) setToday(pos);
  }, []);

  const shown = (x) => filter === 'all' || x.type === filter;
  const allOpen = experience.filter(shown).every((x) => open.has(x.id));

  const toggle = (id) =>
    setOpen((s) => { const n = new Set(s); n.has(id) ? n.delete(id) : n.add(id); return n; });

  const toggleAll = () =>
    setOpen(allOpen ? new Set() : new Set(experience.filter(shown).map((x) => x.id)));

  const jump = (id) => {
    const x = experience.find((e) => e.id === id);
    if (!shown(x)) setFilter('all');
    setOpen((s) => new Set(s).add(id));
    requestAnimationFrame(() => {
      const el = document.getElementById(`xp-${id}`);
      scrollToEl(el);
      el?.querySelector('button')?.focus({ preventScroll: true });
    });
  };

  return (
    <Section
      id="experience"
      title="Experience"
      sub="Data science, open-source numerical software and research internships."
      meta={`${experience.length} roles · ${firstYear}–${lastYear - 1}`}
    >
      <div className="tl glass rv">
        <div className="tl-head">
          <span className="meta">Timeline · select a role to open it</span>
          <div className="chips" role="group" aria-label="Filter experience">
            {experienceFilters.map((f) => (
              <button key={f.key} className="fchip" aria-pressed={filter === f.key} onClick={() => setFilter(f.key)}>
                {f.label}
              </button>
            ))}
          </div>
        </div>
        <div className="tl-body">
          <div className="tl-grid" aria-hidden="true">
            {years.map((y, i) => (
              <i key={y} style={{ left: `${(i * 12 / SPAN) * 100}%` }}><em>{y}</em></i>
            ))}
            {today !== null && <i className="today" style={{ left: `${today * 100}%` }}><em>Today</em></i>}
          </div>
          {experience.map((x, i) => {
            const left = ((toIdx(x.start) - T0) / SPAN) * 100;
            const width = ((toIdx(x.end) - toIdx(x.start) + 1) / SPAN) * 100;
            return (
              <button
                key={x.id}
                className={`tl-row${shown(x) ? '' : ' dim'}`}
                onClick={() => jump(x.id)}
                aria-label={`${x.org}, ${x.role}, ${fmt(x.start)} to ${fmt(x.end)}`}
              >
                <span className="tl-name">{x.org.split(' · ')[0]}</span>
                <span className="tl-lane">
                  <span className="tl-bar" style={{ left: `${left}%`, width: `${width}%`, '--d': `${i * 90}ms` }} />
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="chips-bar">
        <span className="meta">{experience.filter(shown).length} shown</span>
        <button className="toggle-all" onClick={toggleAll}>{allOpen ? 'Collapse all' : 'Expand all'}</button>
      </div>

      <ol className="xp-list">
        {experience.map((x) => {
          const isOpen = open.has(x.id);
          return (
            <li key={x.id} id={`xp-${x.id}`} className={`xp glass${isOpen ? ' open' : ''}`} hidden={!shown(x)} data-tilt>
              <h3>
                <button
                  className="xp-head"
                  aria-expanded={isOpen}
                  aria-controls={`xpb-${x.id}`}
                  onClick={() => toggle(x.id)}
                >
                  <span className="when">{fmt(x.start)} –<br />{fmt(x.end)}</span>
                  <span className="logo" aria-hidden="true">{x.letter}</span>
                  <span>
                    <span className="co">{x.org}</span>
                    <span className="title">{x.role}</span>
                  </span>
                  <span className="sig">{x.sig}</span>
                  <span className="chev" aria-hidden="true"><Chevron /></span>
                </button>
              </h3>
              <div className="xp-body" id={`xpb-${x.id}`} role="region" aria-label={`${x.org} details`}>
                <div>
                  <div className="xp-inner" inert={isOpen ? undefined : true}>
                    <p className="place">{x.place}</p>
                    <ul className="bullets">
                      {x.points.map((pt, i) => <li key={i}><Rich text={pt} /></li>)}
                    </ul>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
