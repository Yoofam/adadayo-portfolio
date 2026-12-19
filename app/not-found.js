import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[60vh] max-w-page flex-col items-start justify-center px-5 sm:px-8">
      <p className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-ink/65">
        404 — Not found
      </p>
      <h1 className="mt-5 font-display text-5xl font-semibold tracking-[-0.05em] sm:text-7xl">
        Nothing here.
      </h1>
      <Link
        href="/"
        className="mt-8 inline-flex border border-ink/25 px-6 py-3 text-sm font-medium transition-colors hover:border-accent hover:text-accent"
      >
        Back home
      </Link>
    </section>
  );
}
