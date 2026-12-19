import { useEffect, useState } from 'react';
import { profile, projectFilters, projects } from '../data.js';
import { ArrowUpRight, GitHub } from './Icons.jsx';
import Delta from './Delta.jsx';
import Section from './Section.jsx';

const catLabel = Object.fromEntries(projectFilters.map((f) => [f.key, f.label]));

function Links({ p }) {
  return (
    <div className="links">
      {p.demo && (
        <a className="lnk solid" href={p.demo} target="_blank" rel="noopener noreferrer" aria-label={`Live demo: ${p.title}`}>
          Live demo <ArrowUpRight className="arrow" />
        </a>
      )}
      {p.github ? (
        <a className="lnk" href={p.github} target="_blank" rel="noopener noreferrer" aria-label={`Source code: ${p.title}`}>
          <GitHub /> Code
        </a>
      ) : (
        <span className="lnk muted">Code on request</span>
      )}
    </div>
  );
}

function Tags({ tags }) {
  return (
    <ul className="tags" aria-label="Stack">
      {tags.map((t) => <li key={t}>{t}</li>)}
    </ul>
  );
}

function Featured({ p, hidden }) {
  return (
    <article className="proj featured glass rv" id={`p-${p.id}`} hidden={hidden} data-tilt>
      <div className="main">
        <span className="cat">Featured · {catLabel[p.cat]}</span>
        <h3>{p.title}</h3>
        <p>{p.summary}</p>
        <Tags tags={p.tags} />
      </div>
      <div className="side">
        <div className="kpis">
          {p.kpis.map((k) => (
            <div key={k.l} className={k.trend ? (k.good ? 'gain' : 'loss') : undefined}>
              <b>{k.v}</b><span><Delta trend={k.trend} good={k.good} />{k.l}</span>
            </div>
          ))}
        </div>
        <Links p={p} />
      </div>
    </article>
  );
}

function Card({ p, hidden }) {
  return (
    <article className="proj glass rv" id={`p-${p.id}`} hidden={hidden} data-tilt>
      <span className="cat">{catLabel[p.cat]}</span>
      <h3>{p.title}</h3>
      <p>{p.summary}</p>
      <Tags tags={p.tags} />
      <div className={`kpi${p.kpi.trend ? (p.kpi.good ? ' gain' : ' loss') : ''}`}>
        <b>{p.kpi.v}</b><span><Delta trend={p.kpi.trend} good={p.kpi.good} />{p.kpi.l}</span>
      </div>
      <div className="foot"><Links p={p} /></div>
    </article>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState('all');

  // The command palette asks us to reveal a project that may be filtered out
  useEffect(() => {
    const show = (e) => {
      const p = projects.find((x) => x.id === e.detail);
      if (p) setFilter((f) => (f === 'all' || f === p.cat ? f : 'all'));
    };
    window.addEventListener('portfolio:show-project', show);
    return () => window.removeEventListener('portfolio:show-project', show);
  }, []);

  const count = (key) => (key === 'all' ? projects.length : projects.filter((p) => p.cat === key).length);
  const shown = (p) => filter === 'all' || p.cat === filter;
  const visible = projects.filter(shown).length;

  return (
    <Section
      id="projects"
      title="Projects"
      sub="Trading infrastructure, derivatives pricing, risk and quantitative research. Every number is reproducible from the repo."
      meta={`${projects.length} projects · ${projects.filter((p) => p.demo).length} live demos`}
    >
      <div className="chips-bar rv">
        <div className="chips" role="group" aria-label="Filter projects by area">
          {projectFilters.map((f) => (
            <button key={f.key} className="fchip" aria-pressed={filter === f.key} onClick={() => setFilter(f.key)}>
              {f.label} <i>{count(f.key)}</i>
            </button>
          ))}
        </div>
        <a className="toggle-all" href={profile.github} target="_blank" rel="noopener noreferrer">
          All repositories ↗
        </a>
      </div>
      <p className="sr-only" aria-live="polite">{visible} projects shown</p>
      <div className="proj-list">
        {projects.map((p) =>
          p.featured ? <Featured key={p.id} p={p} hidden={!shown(p)} /> : <Card key={p.id} p={p} hidden={!shown(p)} />,
        )}
      </div>
    </Section>
  );
}
