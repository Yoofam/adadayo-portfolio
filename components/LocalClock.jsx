'use client';

import { site } from '@/data/site';
import { useLocalTime } from '@/hooks/useLocalTime';

/** Small live readout used in the footer (and later, the hero). */
export default function LocalClock({ className = '' }) {
  const time = useLocalTime(site.timezone);

  return (
    <span
      className={`font-mono text-xs tabular-nums text-ink/65 ${className}`}
      title={`Local time in ${site.location} (${site.timezone})`}
    >
      {time} <abbr className="no-underline" title="West Africa Time">{site.timezoneLabel}</abbr>
    </span>
  );
}
