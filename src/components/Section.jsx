export default function Section({ id, title, sub, meta, children, className = '' }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className={className}>
      <div className="wrap sec">
        <div className="sec-rail rv">
          <h2 id={`${id}-h`}>{title}</h2>
          {sub && <p>{sub}</p>}
          {meta && <span className="meta">{meta}</span>}
        </div>
        <div>{children}</div>
      </div>
    </section>
  );
}
