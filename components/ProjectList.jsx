import Link from 'next/link';
import ScrollReveal from '@/components/ScrollReveal';
import StatusTag from '@/components/StatusTag';
import { projects } from '@/data/projects';

/**
 * Editorial project index. Each row is a single link to its detail page.
 */
export default function ProjectList() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="mx-auto max-w-page px-5 py-16 sm:px-8 sm:py-24"
    >
      <ScrollReveal className="mb-10 flex items-baseline justify-between gap-6">
        <h2
          id="projects-title"
          className="font-display text-4xl font-semibold tracking-[-0.045em] sm:text-6xl"
        >
          Products I&apos;ve built.
        </h2>
        <span className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-ink/65">
          2024 — 2026
        </span>
      </ScrollReveal>

      <ScrollReveal as="ul" delay={80} className="border-t border-ink/15">
        {projects.map((project) => (
          <li key={project.slug}>
            <Link
              href={`/work/${project.slug}`}
              className="group grid gap-2 border-b border-ink/15 py-6 transition-colors hover:bg-paper-deep/40 sm:grid-cols-[4rem_minmax(0,1fr)_auto] sm:items-center sm:gap-6 sm:px-2"
            >
              <span className="font-mono text-xs text-ink/65">{project.year}</span>

              <div className="min-w-0">
                <h3 className="font-display text-2xl font-medium tracking-[-0.025em] transition-colors group-hover:text-accent sm:text-3xl">
                  {project.name}
                </h3>
                <p className="mt-1 truncate text-sm text-ink/65">
                  {project.description}
                </p>
              </div>

              <StatusTag status={project.status} />
            </Link>
          </li>
        ))}
      </ScrollReveal>

      <p className="mt-6 font-mono text-[0.65rem] uppercase tracking-[0.16em] text-ink/65">
        Select a row for details
      </p>
    </section>
  );
}
