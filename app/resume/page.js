import Image from 'next/image';
import Link from 'next/link';
import PrintButton from '@/components/PrintButton';
import { site } from '@/data/site';
import { affiliations, education } from '@/data/experience';
import { skillGroups } from '@/data/skills';

export const metadata = {
  title: 'Resume',
  description: `${site.name}'s one-page resume — frontend developer based in ${site.location}.`,
  alternates: { canonical: '/resume' },
  openGraph: {
    title: `Resume — ${site.name}`,
    description: `${site.name}'s one-page resume.`,
    url: '/resume',
    images: [{ url: '/images/portrait.jpg', width: 1440, height: 2560, alt: 'Portrait of ADEDAYO' }],
  },
};

/** Data-driven section wrapper so print styles can keep each block together. */
function ResumeSection({ title, children }) {
  return (
    <section className="resume-section mt-8 border-t border-ink/20 pt-5">
      <h2 className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-ink/65">
        {title}
      </h2>
      <div className="mt-4 space-y-5">{children}</div>
    </section>
  );
}

export default function ResumePage() {
  const experience = affiliations.filter((item) => item.role !== 'Student');

  return (
    <div className="mx-auto max-w-page px-5 py-10 sm:px-8 sm:py-14">
      {/* Hidden when printing. */}
      <div className="no-print mx-auto mb-8 flex max-w-[210mm] flex-wrap items-center justify-between gap-4">
        <Link
          href="/"
          className="link-underline font-mono text-[0.68rem] uppercase tracking-[0.16em] text-ink/65 hover:text-accent"
        >
          ← Back home
        </Link>
        <PrintButton />
      </div>

      <article className="resume-sheet mx-auto max-w-[210mm] bg-paper-light px-7 py-10 shadow-card sm:px-12 sm:py-14">
        <header className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="font-display text-5xl font-semibold tracking-[-0.05em] sm:text-6xl">
              {site.name}
            </h1>
            <p className="mt-2 font-mono text-[0.7rem] uppercase tracking-[0.16em] text-accent">
              Frontend developer
            </p>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-ink/65">
              {site.role}. {site.availability}
            </p>
          </div>

          <div className="relative h-32 w-24 shrink-0 overflow-hidden border border-ink/15 sm:h-40 sm:w-32">
            <Image
              src="/images/portrait.jpg"
              alt={`Portrait of ${site.name}`}
              fill
              priority
              sizes="128px"
              className="object-cover object-top"
            />
          </div>
        </header>

        <p className="mt-7 border-y border-ink/15 py-3 font-mono text-[0.65rem] uppercase leading-relaxed tracking-[0.1em] text-ink/65">
          {site.email} <span className="mx-2 text-ink/25">/</span>
          {site.whatsapp} <span className="mx-2 text-ink/25">/</span>
          {site.github.replace('https://', '')} <span className="mx-2 text-ink/25">/</span>
          {site.location}
        </p>

        <ResumeSection title="Experience">
          {experience.map((item) => (
            <div key={item.number} className="grid gap-1 sm:grid-cols-[1fr_auto] sm:gap-6">
              <div>
                <h3 className="font-display text-xl font-medium tracking-[-0.02em]">
                  {item.organization}
                </h3>
                <p className="mt-1 text-sm text-ink/65">
                  {item.role}
                  {item.note && <span> — {item.note}</span>}
                </p>
              </div>
              <span className="font-mono text-[0.65rem] uppercase tracking-[0.12em] text-ink/65 sm:text-right">
                {item.year}
              </span>
            </div>
          ))}
        </ResumeSection>

        <ResumeSection title="Education">
          {education.map((item) => (
            <div key={item.school} className="grid gap-1 sm:grid-cols-[1fr_auto] sm:gap-6">
              <div>
                <h3 className="font-display text-xl font-medium tracking-[-0.02em]">
                  {item.school}
                </h3>
                <p className="mt-1 text-sm text-ink/65">{item.qualification}</p>
              </div>
              <span className="font-mono text-[0.65rem] uppercase tracking-[0.12em] text-ink/65 sm:text-right">
                {item.year}
              </span>
            </div>
          ))}
        </ResumeSection>

        <ResumeSection title="Skills">
          {skillGroups.map((group) => (
            <div key={group.title} className="grid gap-1 sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-6">
              <h3 className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-ink/65">
                {group.title}
              </h3>
              <p className="text-sm leading-relaxed text-ink/70">
                {group.items.join(' · ')}
              </p>
            </div>
          ))}
        </ResumeSection>

        <footer className="mt-10 border-t border-ink/15 pt-4 font-mono text-[0.6rem] uppercase tracking-[0.14em] text-ink/65">
          {site.name} — {site.location} — {site.timezoneLabel}
        </footer>
      </article>
    </div>
  );
}
