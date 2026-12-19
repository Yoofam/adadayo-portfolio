import Link from 'next/link';
import LocalClock from '@/components/LocalClock';
import { site } from '@/data/site';

/** Site-wide footer: signature, hello link, location and live local time. */
export default function Footer() {
  return (
    <footer className="mt-24 border-t border-ink/10">
      <div className="mx-auto flex max-w-page flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-center md:justify-between">
        <p className="font-display text-sm font-semibold tracking-[-0.02em]">
          {site.name} <span className="text-ink/65">©2026</span>
        </p>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
          <a
            href={`mailto:${site.email}`}
            className="link-underline underline decoration-ink/30 underline-offset-4"
          >
            Say hello
          </a>
          <span className="text-ink/65">{site.location}</span>
          <LocalClock />
          <Link href="/resume" className="link-underline text-ink/65">
            Resume
          </Link>
        </div>
      </div>
    </footer>
  );
}
