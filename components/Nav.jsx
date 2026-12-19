'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { site } from '@/data/site';

/**
 * Minimal sticky navigation.
 * Desktop shows all links inline; mobile uses a small, labelled disclosure.
 */
export default function Nav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  // Close the mobile panel whenever the route changes.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Escape is the expected way out of an open menu.
  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const smallLink =
    'link-underline py-1 font-mono text-[0.68rem] uppercase tracking-[0.14em]';

  return (
    <header className="sticky top-0 z-50 border-b border-ink/10 bg-paper/90 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-page items-center justify-between px-5 sm:px-8">
        <Link
          href="/"
          className="font-display text-xl font-semibold tracking-[-0.04em]"
          aria-label={`${site.name}, home`}
        >
          {site.shortName}
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
          {site.nav.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="link-underline py-1 text-sm"
            >
              {item.label}
            </Link>
          ))}
          <span className="h-4 w-px bg-ink/20" aria-hidden="true" />
          <a
            href={site.github}
            target="_blank"
            rel="noopener noreferrer"
            className={smallLink}
            aria-label="GitHub, opens in a new tab"
          >
            GitHub
          </a>
          <a href={`mailto:${site.email}`} className={smallLink}>
            Email
          </a>
        </nav>

        {/* Mobile disclosure button */}
        <button
          type="button"
          className="flex items-center gap-2 py-2 md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((value) => !value)}
        >
          <span className="font-mono text-[0.68rem] uppercase tracking-[0.14em]">
            {open ? 'Close' : 'Menu'}
          </span>
          <span className="flex w-5 flex-col gap-1" aria-hidden="true">
            <span className="block h-px w-full bg-ink" />
            <span className="block h-px w-full bg-ink" />
          </span>
        </button>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="border-t border-ink/10 bg-paper px-5 pb-6 pt-4 sm:px-8 md:hidden"
        >
          <ul className="flex flex-col gap-4">
            {site.nav.map((item) => (
              <li key={item.label}>
                <Link href={item.href} className="text-base">
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="flex items-center gap-6 pt-2">
              <a
                href={site.github}
                target="_blank"
                rel="noopener noreferrer"
                className={smallLink}
                aria-label="GitHub, opens in a new tab"
              >
                GitHub
              </a>
              <a href={`mailto:${site.email}`} className={smallLink}>
                Email
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
