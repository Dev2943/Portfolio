// Small ▲/▼ market marker. Arrow = direction of the change; color = good (green) or bad (red).
export default function Delta({ trend, good }) {
  if (!trend) return null;
  const tone = good ? 'gain' : 'loss';
  return (
    <i className={`delta ${tone}`} aria-hidden="true">
      {trend === 'up' ? '▲' : '▼'}
    </i>
  );
}
