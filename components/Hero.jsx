import Image from 'next/image';
import Link from 'next/link';
import LocalClock from '@/components/LocalClock';
import PortraitTilt from '@/components/PortraitTilt';
import ScrollReveal from '@/components/ScrollReveal';
import { site } from '@/data/site';

/**
 * Hero: oversized name, one-line role, framed sketch portrait and two CTAs.
 * The portrait keeps its natural 9:16 ratio instead of being cropped.
 */
export default function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="mx-auto max-w-page px-5 pb-16 pt-16 sm:px-8 sm:pb-24 sm:pt-24 lg:pb-32 lg:pt-28"
    >
      <ScrollReveal className="grid items-center gap-14 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-20">
        <div>
          <p className="font-mono text-[0.68rem] uppercase tracking-[0.2em] text-ink/65">
            Portfolio — 2026
          </p>

          <h1
            id="hero-title"
            className="mt-5 font-display text-[clamp(3.5rem,15vw,9rem)] font-semibold leading-[0.82] tracking-[-0.06em]"
          >
            {site.name}
          </h1>

          <p className="mt-7 max-w-xl text-lg leading-relaxed text-ink/70 sm:text-xl">
            {site.role}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Link
              href="/#projects"
              className="inline-flex items-center justify-center bg-ink px-6 py-3 text-sm font-medium text-paper transition-colors hover:bg-accent"
            >
              View work
            </Link>
            <Link
              href="/#contact"
              className="inline-flex items-center justify-center border border-ink/25 px-6 py-3 text-sm font-medium transition-colors hover:border-accent hover:text-accent"
            >
              Get in touch
            </Link>
          </div>

          <p className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[0.7rem] uppercase tracking-[0.12em] text-ink/65">
            <span className="inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
              {site.availability}
            </span>
            <span className="h-3 w-px bg-ink/20" aria-hidden="true" />
            <span>{site.location}</span>
            <span className="h-3 w-px bg-ink/20" aria-hidden="true" />
            <LocalClock />
          </p>
        </div>

        <figure className="relative mx-auto w-full max-w-[20rem] lg:max-w-none">
          <PortraitTilt>
            <div className="relative aspect-[9/16] w-full overflow-hidden border border-ink/15 bg-paper-deep shadow-card">
              <Image
                src="/images/portrait.jpg"
                alt="Sketch portrait of ADEDAYO"
                fill
                priority
                sizes="(max-width: 1024px) 80vw, 352px"
                className="object-cover object-top"
              />
            </div>
          </PortraitTilt>
          <figcaption className="mt-3 font-mono text-[0.65rem] uppercase tracking-[0.18em] text-ink/65">
            Fig. 01 — self portrait
          </figcaption>
        </figure>
      </ScrollReveal>
    </section>
  );
}
