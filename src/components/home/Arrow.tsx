export default function Arrow({ back = false }: { back?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden style={back ? { scale: "-1 1" } : undefined}>
      <path d="M4.5 12.4c4.6-.5 9.6-.6 14.7-.4M13.3 5.8c1.7 2.3 3.7 4.4 6.1 6.2-2.3 1.5-4.4 3.4-6 5.9" />
    </svg>
  );
}
