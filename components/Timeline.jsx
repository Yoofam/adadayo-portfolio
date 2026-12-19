import ScrollReveal from '@/components/ScrollReveal';
import { timeline } from '@/data/experience';

/**
 * Vertical, year-by-year timeline of tools and milestones.
 * The latest entry carries the small "Now" tag from the data file.
 */
export default function Timeline() {
  return (
    <section
      id="timeline"
      aria-labelledby="timeline-title"
      className="mx-auto max-w-page px-5 py-16 sm:px-8 sm:py-24"
    >
      <ScrollReveal className="mb-12 flex items-baseline justify-between gap-6">
        <h2
          id="timeline-title"
          className="font-display text-4xl font-semibold tracking-[-0.045em] sm:text-6xl"
        >
          Building since 2023.
        </h2>
        <span className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-ink/65">
          02 — Practice
        </span>
      </ScrollReveal>

      <ScrollReveal as="ol" delay={80} className="relative border-l border-ink/15 pl-8 sm:pl-12">
        {timeline.map((entry) => (
          <li key={entry.year} className="relative pb-12 last:pb-0">
            {/* Node on the rule; the paper-colored ring masks the line behind it. */}
            <span
              className="absolute -left-[2.25rem] top-2 h-2 w-2 rounded-full bg-ink/40 ring-4 ring-paper sm:-left-[3.25rem]"
              aria-hidden="true"
            />

            <div className="grid gap-3 sm:grid-cols-[8rem_minmax(0,1fr)] sm:gap-10">
              <div className="flex items-center gap-3">
                <span className="font-display text-2xl tracking-[-0.03em] sm:text-3xl">
                  {entry.year}
                </span>
                {entry.tag && (
                  <span className="inline-flex items-center border border-accent/40 px-2 py-0.5 font-mono text-[0.6rem] uppercase tracking-[0.14em] text-accent">
                    {entry.tag}
                  </span>
                )}
              </div>

              <div>
                <p className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-ink/65">
                  {entry.label}
                </p>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink/65">
                  {entry.note}
                </p>
                <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 font-mono text-[0.68rem] uppercase tracking-[0.12em] text-ink/65">
                  {entry.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </li>
        ))}
      </ScrollReveal>
    </section>
  );
}
