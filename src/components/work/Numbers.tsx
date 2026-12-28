export default function Numbers({ items }: { items: { value: string; label: string }[] }) {
  if (!items.length) return null;
  return (
    <dl className="mt-6 flex flex-wrap gap-x-10 gap-y-5">
      {items.map((n) => (
        <div key={n.label} className="flex max-w-[12rem] flex-col-reverse justify-end">
          <dt className="leading-snug text-ink-soft">{n.label}</dt>
          <dd className="head text-[1.75rem]">{n.value}</dd>
        </div>
      ))}
    </dl>
  );
}
