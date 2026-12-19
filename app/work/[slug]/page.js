import fs from 'node:fs';
import path from 'node:path';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import ScrollReveal from '@/components/ScrollReveal';
import StatusTag from '@/components/StatusTag';
import { projects, getProjectBySlug, getAdjacentProjects } from '@/data/projects';
import { site } from '@/data/site';

/** Only render next/image for files that actually exist in /public. */
function hasImage(src) {
  if (!src) return false;
  return fs.existsSync(path.join(process.cwd(), 'public', src.replace(/^\//, '')));
}

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export function generateMetadata({ params }) {
  const project = getProjectBySlug(params.slug);
  if (!project) return {};

  const url = `/work/${project.slug}`;
  const images = hasImage(project.thumbnail)
    ? [{ url: project.thumbnail, alt: project.name }]
    : undefined;

  return {
    title: project.name,
    description: project.description,
    alternates: { canonical: url },
    openGraph: {
      type: 'article',
      title: `${project.name} — ${site.name}`,
      description: project.description,
      url,
      images,
    },
    twitter: {
      card: 'summary_large_image',
      title: project.name,
      description: project.description,
      images: images?.map((image) => image.url),
    },
  };
}

export default function ProjectPage({ params }) {
  const project = getProjectBySlug(params.slug);
  if (!project) notFound();

  const { previous, next } = getAdjacentProjects(project.slug);
  const screenshots = (project.screenshots ?? []).filter(hasImage);

  return (
    <article className="mx-auto max-w-page px-5 pb-20 pt-14 sm:px-8 sm:pt-20">
      <Link
        href="/#projects"
        className="link-underline font-mono text-[0.68rem] uppercase tracking-[0.16em] text-ink/65 hover:text-accent"
      >
        ← All projects
      </Link>

      <ScrollReveal as="header" className="mt-10 border-b border-ink/15 pb-10">
        <div className="flex flex-wrap items-center gap-4">
          <span className="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-ink/65">
            {project.year}
          </span>
          <span className="h-1 w-1 rounded-full bg-ink/25" aria-hidden="true" />
          <StatusTag status={project.status} />
        </div>

        <h1 className="mt-5 font-display text-[clamp(3rem,9vw,7rem)] font-semibold leading-[0.9] tracking-[-0.055em]">
          {project.name}
        </h1>

        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink/70">
          {project.description}
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${project.name} demo in a new tab`}
              className="inline-flex items-center justify-center bg-ink px-6 py-3 text-sm font-medium text-paper transition-colors hover:bg-accent"
            >
              Live demo ↗
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${project.name} source code in a new tab`}
              className="inline-flex items-center justify-center border border-ink/25 px-6 py-3 text-sm font-medium transition-colors hover:border-accent hover:text-accent"
            >
              GitHub ↗
            </a>
          )}
        </div>
      </ScrollReveal>

      <ScrollReveal
        delay={80}
        className="grid gap-12 py-12 lg:grid-cols-[minmax(0,1fr)_15rem] lg:gap-16"
      >
        <section aria-labelledby="screenshots-title">
          <h2
            id="screenshots-title"
            className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-ink/65"
          >
            Screenshots
          </h2>

          {screenshots.length > 0 ? (
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              {screenshots.map((src, index) => (
                <figure key={src} className="border border-ink/15 bg-paper-light p-2">
                  <div className="relative aspect-[16/10] overflow-hidden bg-paper-deep">
                    <Image
                      src={src}
                      alt={`${project.name} screenshot ${index + 1}`}
                      fill
                      sizes="(max-width: 640px) 90vw, 45vw"
                      className="object-cover object-top"
                    />
                  </div>
                  <figcaption className="px-1 pb-1 pt-2 font-mono text-[0.6rem] uppercase tracking-[0.14em] text-ink/65">
                    Fig. {String(index + 1).padStart(2, '0')}
                  </figcaption>
                </figure>
              ))}
            </div>
          ) : (
            <div className="mt-5 flex aspect-[16/10] items-center justify-center border border-dashed border-ink/20 bg-paper-deep/40 text-center font-mono text-[0.68rem] uppercase tracking-[0.14em] text-ink/65">
              Screenshots coming soon
            </div>
          )}
        </section>

        <aside aria-labelledby="tech-title">
          <h2
            id="tech-title"
            className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-ink/65"
          >
            Built with
          </h2>
          <ul className="mt-5 space-y-2 text-sm text-ink/65">
            {project.tech.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </aside>
      </ScrollReveal>

      <nav
        aria-label="Project navigation"
        className="grid gap-4 border-t border-ink/15 pt-8 sm:grid-cols-2"
      >
        <div>
          {previous && (
            <Link
              href={`/work/${previous.slug}`}
              className="link-underline inline-block font-mono text-[0.68rem] uppercase tracking-[0.14em] text-ink/65 hover:text-accent"
            >
              ← {previous.name}
            </Link>
          )}
        </div>
        <div className="sm:text-right">
          {next && (
            <Link
              href={`/work/${next.slug}`}
              className="link-underline inline-block font-mono text-[0.68rem] uppercase tracking-[0.14em] text-ink/65 hover:text-accent"
            >
              {next.name} →
            </Link>
          )}
        </div>
      </nav>
    </article>
  );
}
