import Image from 'next/image';
import Link from 'next/link';
import ScrollReveal from '@/components/ScrollReveal';
import { site } from '@/data/site';
import { resumeSummary } from '@/data/skills';

/** Decorative miniature of the one-page resume. */
function ResumePreview() {
  const line = 'mb-1.5 h-1 rounded-full bg-ink/10';

  return (
    <div
      role="img"
      aria-label={`Miniature preview of ${site.name}'s one-page resume`}
      className="aspect-[1/1.414] w-full max-w-[15rem] border border-ink/15 bg-paper-light p-5 shadow-card"
    >
      <div className="border-b border-ink/15 pb-3">
        <p className="font-display text-sm font-semibold tracking-[-0.03em]">
          {site.name}
        </p>
        <p className="mt-1 font-mono text-[0.42rem] uppercase tracking-[0.14em] text-ink/65">
          Frontend developer
        </p>
      </div>

      <div className="mt-4 flex gap-3">
        <div className="relative h-14 w-11 shrink-0 overflow-hidden border border-ink/10">
          <Image
            src="/images/portrait.jpg"
            alt=""
            fill
            sizes="44px"
            className="object-cover object-top"
          />
        </div>
        <div className="flex-1 pt-1">
          <div className={`${line} w-4/5`} />
          <div className={`${line} w-full`} />
          <div className={`${line} w-3/5`} />
        </div>
      </div>

      {['Experience', 'Education', 'Skills'].map((label) => (
        <div key={label} className="mt-4">
          <p className="mb-2 font-mono text-[0.4rem] uppercase tracking-[0.16em] text-ink/65">
            {label}
          </p>
          <div className={line} />
          <div className={`${line} w-11/12`} />
          <div className={`${line} w-2/3`} />
        </div>
      ))}
    </div>
  );
}

/** Resume teaser: a short line, two buttons and the A4-style preview. */
export default function ResumeTeaser() {
  return (
    <section
      id="resume-teaser"
      aria-labelledby="resume-teaser-title"
      className="mx-auto max-w-page px-5 py-16 sm:px-8 sm:py-24"
    >
      <ScrollReveal className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-20">
        <div>
          <p className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-ink/65">
            03 — In brief
          </p>
          <h2
            id="resume-teaser-title"
            className="mt-5 font-display text-4xl font-semibold tracking-[-0.045em] sm:text-6xl"
          >
            The short version.
          </h2>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-ink/65">
            {resumeSummary}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/resume"
              className="inline-flex items-center justify-center bg-ink px-6 py-3 text-sm font-medium text-paper transition-colors hover:bg-accent"
            >
              Open the resume
            </Link>
            <a
              href={`mailto:${site.email}`}
              className="inline-flex items-center justify-center border border-ink/25 px-6 py-3 text-sm font-medium transition-colors hover:border-accent hover:text-accent"
            >
              Email me
            </a>
          </div>
        </div>

        <div className="flex justify-center lg:justify-end">
          <ResumePreview />
        </div>
      </ScrollReveal>
    </section>
  );
}
