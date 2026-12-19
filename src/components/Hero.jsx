import { heroChip, orgs, profile, readouts } from '../data.js';
import { ArrowRight, ArrowUpRight, Download } from './Icons.jsx';
import Delta from './Delta.jsx';
import SurfaceCanvas from './SurfaceCanvas.jsx';

export default function Hero() {
  return (
    <>
      <section className="hero" id="top" aria-labelledby="hero-h">
        <div className="hero-field">
          <SurfaceCanvas />
        </div>
        <div className="wrap" style={{ display: 'grid' }}>
          {heroChip && (
            <a className="hero-chip glass rise" href={heroChip.href} style={{ animationDelay: '.15s' }}>
              <span className="tag">{heroChip.tag}</span>
              <span className="txt">{heroChip.text}</span>
              <span className="txt-short">{heroChip.short}</span>
              <ArrowRight />
            </a>
          )}
          <p className="hero-status rise" style={{ animationDelay: '.25s' }}>
            <span className="pulse" aria-hidden="true" />
            <span>
              {profile.location} — {profile.status}
            </span>
          </p>
          <h1 id="hero-h" aria-label={profile.name}>
            <span className="ln" aria-hidden="true"><span>{profile.first}</span></span>
            <span className="ln" aria-hidden="true"><span>{profile.last}.</span></span>
          </h1>
          <div className="hero-row">
            <div className="rise" style={{ animationDelay: '.45s' }}>
              <p className="hero-lede">
                Quantitative developer finishing an <strong>M.S. in Business Analytics at UMass Amherst</strong>{' '}
                (Dec 2026). I build low-latency trading systems in C++, price and risk-manage derivatives and credit
                in Python, and contribute to <strong>mlpack</strong> and <strong>CVXPY</strong>.
              </p>
              <div className="hero-actions">
                <span className="magnet" data-magnet="hero">
                  <a className="btn btn-solid" href={profile.resume} target="_blank" rel="noopener">
                    Résumé <Download />
                  </a>
                </span>
                <a className="btn btn-glass" href="#projects">
                  View projects <ArrowRight />
                </a>
                <a className="btn btn-glass" href={profile.github} target="_blank" rel="noopener noreferrer">
                  GitHub <ArrowUpRight />
                </a>
              </div>
            </div>
            <dl className="readouts glass rise" style={{ animationDelay: '.6s' }}>
              {readouts.map((r) => (
                <div className={`readout${r.trend ? (r.good ? ' gain' : ' loss') : ''}`} key={r.l}>
                  <dt className="sr-only">{r.l}</dt>
                  <dd className="v">
                    {r.v}
                    {r.sup && <sup>{r.sup}</sup>}
                  </dd>
                  <dd className="l"><Delta trend={r.trend} good={r.good} />{r.l}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <div className="marquee" aria-label="Organizations I have worked with">
        <div className="mq-track">
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1 ? 'true' : undefined}>
              {orgs.map((o) => (
                <li key={o.name}>
                  <span className="logo" aria-hidden="true">{o.letter}</span>
                  {o.name}
                  {o.tag && <small>{o.tag}</small>}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </>
  );
}
