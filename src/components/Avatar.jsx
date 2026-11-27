const COLORS = ['#f97316', '#f59e0b', '#ea580c', '#fb923c', '#c2410c', '#d97706', '#9a3412', '#b45309'];

export default function Avatar({ author, size = 44, ring = false }) {
  const initial = author.name.trim().charAt(0);
  return (
    <span
      className={`avatar ${ring ? 'avatar-ring' : ''}`}
      style={{ width: size, height: size, fontSize: size * 0.42, background: COLORS[author.id % COLORS.length] }}
    >
      {initial}
    </span>
  );
}
