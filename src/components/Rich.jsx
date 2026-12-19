// Renders a string where **text** becomes bold. Keeps content in data.js plain.
export default function Rich({ text, as: Tag = 'b' }) {
  const parts = text.split(/\*\*(.+?)\*\*/g);
  return parts.map((part, i) => (i % 2 ? <Tag key={i}>{part}</Tag> : part));
}
