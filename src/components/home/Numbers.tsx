export default function Numbers({ items }: { items: { value: string; label: string }[] }) {
  if (!items.length) return null;
  return (
    <dl className="numbers">
      {items.map((n) => (
        <div key={n.label}>
          <dt>{n.value}</dt>
          <dd>{n.label}</dd>
        </div>
      ))}
    </dl>
  );
}
