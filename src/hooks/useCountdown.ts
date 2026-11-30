import { useEffect, useMemo, useState } from 'react';

export interface CountdownValue {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isBirthday: boolean;
  isPast: boolean;
  targetLabel: string;
}

/**
 * Live countdown to Sakila's birthday on 1 December 2026.
 * On the day itself it counts to midnight; afterwards it points to the next
 * birthday so the keepsake never shows a negative or broken timer.
 */
export function useCountdown(): CountdownValue {
  const target = useMemo(() => new Date(2026, 11, 1, 0, 0, 0), []);
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  const targetMs = target.getTime();
  const birthdayEnd = new Date(target);
  birthdayEnd.setDate(birthdayEnd.getDate() + 1);
  const birthdayEndMs = birthdayEnd.getTime();

  const isBirthday = now >= targetMs && now < birthdayEndMs;
  const isPast = now >= birthdayEndMs;

  const nextTarget = isPast
    ? new Date(target.getFullYear() + 1, target.getMonth(), target.getDate(), 0, 0, 0)
    : isBirthday
      ? birthdayEnd
      : target;

  const diff = Math.max(0, nextTarget.getTime() - now);
  const totalSeconds = Math.floor(diff / 1000);

  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
    isBirthday,
    isPast,
    targetLabel: isBirthday
      ? 'Today is your day'
      : isPast
        ? 'A birthday worth celebrating, always'
        : 'Counting down to your day',
  };
}
