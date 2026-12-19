import { about, education, openSource, profile, skills } from '../data.js';
import { ArrowUpRight, Download, GitHub } from './Icons.jsx';
import { SkillIcon } from './Icons.jsx';
import Rich from './Rich.jsx';
import Section from './Section.jsx';

export function About() {
  return (
    <Section id="about" title="About" sub="How I work." meta={`Updated ${profile.updated}`}>
      <p className="statement rv"><Rich text={about.statement} /></p>
      <div className="offclock rv">
        <span className="meta">Off the clock</span>
        {about.offClock.map((x) => <span key={x}>{x}</span>)}
      </div>
    </Section>
  );
}

export function OpenSource() {
  return (
    <Section
      id="open-source"
      title="Open source"
      sub="Contributions to numerical libraries used in research and industry."
      meta={`${openSource.length} libraries`}
    >
      <div className="oss-grid">
        {openSource.map((o) => (
          <article key={o.id} className="oss glass rv">
            <div className="top">
              <div>
                <span className="org">{o.org}</span>
                <h3>{o.name}</h3>
                <p className="what">{o.what}</p>
              </div>
              <span className="meta" style={{ whiteSpace: 'nowrap' }}>{o.when}</span>
            </div>
            <ul className="bullets">
              {o.points.map((pt, i) => <li key={i}>{pt}</li>)}
            </ul>
            <div className="links">
              <a className="lnk" href={o.href} target="_blank" rel="noopener noreferrer">
                <GitHub /> {o.label} <ArrowUpRight className="arrow" />
              </a>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}

export function Skills() {
  return (
    <Section id="skills" title="Skills" sub="What I reach for, grouped the way I use it.">
      <div className="cap-grid">
        {skills.map((s) => (
          <div key={s.group} className="cap glass rv">
            <h3><SkillIcon name={s.icon} /> {s.group}</h3>
            <ul>{s.items.map((i) => <li key={i}>{i}</li>)}</ul>
          </div>
        ))}
      </div>
    </Section>
  );
}

export function Education() {
  return (
    <Section id="education" title="Education" sub="Statistics, optimization and stochastic processes, on a computer-science base.">
      <div className="edu-list">
        {education.map((e) => (
          <article key={e.school} className="edu glass rv">
            <div>
              <span className="logo" aria-hidden="true">{e.letter}</span>
              <h3>{e.school}</h3>
              <p className="deg">{e.degree}</p>
              <p className="course"><span className="sr-only">Relevant coursework: </span>{e.course}</p>
            </div>
            <p className="when">{e.when}<br />{e.place}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}

export function Contact() {
  const rows = [
    { k: 'Email', v: profile.email, href: `mailto:${profile.email}` },
    { k: 'LinkedIn', v: `in/${profile.linkedinHandle}`, href: profile.linkedin, ext: true },
    { k: 'GitHub', v: profile.githubHandle, href: profile.github, ext: true },
    { k: 'Résumé', v: 'Download PDF', href: profile.resume, dl: true },
  ];
  return (
    <section id="contact" className="contact" aria-labelledby="contact-h">
      <div className="wrap contact-wrap">
        <div className="rv">
          <div className="monogram" aria-hidden="true">DG</div>
          <h2 id="contact-h">Let’s talk about the role.</h2>
          <p className="copy">
            I finish at UMass Amherst in December 2026 and I’m looking for full-time roles in quantitative research,
            quantitative trading, data science and software engineering. Email is the fastest way to reach me.
          </p>
        </div>
        <div className="contact-card glass rv">
          {rows.map((r) => (
            <a
              key={r.k}
              href={r.href}
              {...(r.ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              {...(r.dl ? { target: '_blank', rel: 'noopener' } : {})}
            >
              <span className="k">{r.k}</span>
              <span className="v">{r.v} {r.dl ? <Download /> : <ArrowUpRight />}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer>
      <div className="wrap">
        <span>© 2026 {profile.name}</span>
        <span>Built with React and Vite · Hosted on Vercel</span>
        <a href="#top">Back to top ↑</a>
      </div>
    </footer>
  );
}
