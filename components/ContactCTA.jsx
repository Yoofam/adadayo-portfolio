import ScrollReveal from '@/components/ScrollReveal';
import { site } from '@/data/site';

/** Big closing call to action plus direct contact links. */
export default function ContactCTA() {
  const smallLink =
    'link-underline underline decoration-ink/25 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent';

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="mx-auto max-w-page px-5 py-16 sm:px-8 sm:py-24"
    >
      <ScrollReveal className="border-t border-ink/15 pt-12">
        <p className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-ink/65">
          04 — Contact
        </p>

        <h2
          id="contact-title"
          className="mt-6 max-w-4xl font-display text-[clamp(3rem,10vw,7rem)] font-semibold leading-[0.9] tracking-[-0.055em]"
        >
          Let&apos;s work together
        </h2>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <a
            href={site.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp, opens in a new tab"
            className="inline-flex items-center justify-center bg-ink px-7 py-3.5 text-sm font-medium text-paper transition-colors hover:bg-accent"
          >
            Chat on WhatsApp
          </a>
          <a
            href={`mailto:${site.email}`}
            className="inline-flex items-center justify-center border border-ink/25 px-7 py-3.5 text-sm font-medium transition-colors hover:border-accent hover:text-accent"
          >
            Email me
          </a>
        </div>

        <div className="mt-12 flex flex-wrap gap-x-8 gap-y-3 font-mono text-[0.7rem] uppercase tracking-[0.12em] text-ink/65">
          <a
            href={site.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub, opens in a new tab"
            className={smallLink}
          >
            GitHub ↗
          </a>
          <a href={`mailto:${site.email}`} className={smallLink}>
            {site.email}
          </a>
          <a
            href={site.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp, opens in a new tab"
            className={smallLink}
          >
            {site.whatsapp}
          </a>
        </div>
      </ScrollReveal>
    </section>
  );
}
