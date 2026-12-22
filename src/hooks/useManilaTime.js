import { useEffect, useState } from 'react';

function formatManilaTime() {
  try {
    return new Intl.DateTimeFormat('en-PH', {
      timeZone: 'Asia/Manila',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    }).format(new Date());
  } catch {
    return '';
  }
}

/**
 * Precision Asia/Manila (PHT) clock hook.
 * Aligns updates directly to each exact minute boundary (:00.05s) instead of a
 * drifting 30s interval, and resyncs immediately on tab visibility/focus return.
 */
export default function useManilaTime() {
  const [time, setTime] = useState(formatManilaTime);

  useEffect(() => {
    let timeoutId = null;

    const syncAndSchedule = () => {
      setTime(formatManilaTime());
      const now = Date.now();
      // Schedule right after the next exact minute boundary (+50ms safety buffer)
      const msUntilNextMinute = 60000 - (now % 60000) + 50;
      if (timeoutId) clearTimeout(timeoutId);
      timeoutId = setTimeout(syncAndSchedule, msUntilNextMinute);
    };

    syncAndSchedule();

    const handleVisibilityOrFocus = () => {
      if (document.visibilityState === 'visible') {
        syncAndSchedule();
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityOrFocus);
    window.addEventListener('focus', handleVisibilityOrFocus);

    return () => {
      if (timeoutId) clearTimeout(timeoutId);
      document.removeEventListener('visibilitychange', handleVisibilityOrFocus);
      window.removeEventListener('focus', handleVisibilityOrFocus);
    };
  }, []);

  return time;
}
