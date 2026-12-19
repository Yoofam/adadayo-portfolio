'use client';

import { useEffect, useState } from 'react';

/**
 * Returns a ticking HH:MM:SS string for a given IANA timezone.
 * Starts with a placeholder so server and client markup match on hydration.
 */
export function useLocalTime(timeZone) {
  const [time, setTime] = useState('--:--:--');

  useEffect(() => {
    const formatter = new Intl.DateTimeFormat('en-GB', {
      timeZone,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    });

    const tick = () => setTime(formatter.format(new Date()));
    tick();

    const interval = window.setInterval(tick, 1000);
    return () => window.clearInterval(interval);
  }, [timeZone]);

  return time;
}
