/** Small monospace status tag shared by project rows and detail pages. */
export default function StatusTag({ status }) {
  const isLive = status === 'Live';

  return (
    <span
      className={`inline-flex items-center gap-2 font-mono text-[0.65rem] uppercase tracking-[0.16em] ${
        isLive ? 'text-accent' : 'text-ink/65'
      }`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${isLive ? 'bg-accent' : 'bg-ink/30'}`}
        aria-hidden="true"
      />
      {status}
    </span>
  );
}
