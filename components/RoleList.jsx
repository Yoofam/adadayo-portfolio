import ScrollReveal from '@/components/ScrollReveal';
import { affiliations } from '@/data/experience';

/**
 * Editorial three-row list of affiliations.
 * This section is also the nav's "Experience" anchor target.
 */
export default function RoleList() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="mx-auto max-w-page px-5 py-16 sm:px-8 sm:py-24"
    >
      <ScrollReveal className="mb-10 flex items-baseline justify-between gap-6">
        <h2
          id="experience-title"
          className="font-display text-3xl font-semibold tracking-[-0.035em] sm:text-4xl"
        >
          Affiliations
        </h2>
        <span className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-ink/65">
          01 — 03
        </span>
      </ScrollReveal>

      <ScrollReveal as="ol" delay={80} className="border-t border-ink/15">
        {affiliations.map((item) => (
          <li
            key={item.number}
            className="grid gap-2 border-b border-ink/15 py-6 transition-colors hover:bg-paper-deep/40 sm:grid-cols-[3rem_minmax(0,1fr)_auto] sm:items-baseline sm:gap-6 sm:px-2"
          >
            <span className="font-mono text-xs text-ink/65">{item.number}</span>

            <div>
              <h3 className="font-display text-2xl font-medium tracking-[-0.025em] sm:text-3xl">
                {item.organization}
              </h3>
              <p className="mt-1 text-sm text-ink/65">
                {item.role}
                {item.note && <span className="text-ink/65"> — {item.note}</span>}
              </p>
            </div>

            <span className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-ink/65 sm:text-right">
              {item.year}
            </span>
          </li>
        ))}
      </ScrollReveal>
    </section>
  );
}
