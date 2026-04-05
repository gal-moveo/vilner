'use client';

import { useState, useEffect } from 'react';
import { useLocale } from '@/lib/locale-context';

export default function AnnouncementBar() {
  const { t } = useLocale();
  const messages = [t.banner1, t.banner2, t.banner3];
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % messages.length);
    }, 3500);
    return () => clearInterval(timer);
  }, [messages.length]);

  return (
    <div className="bg-black text-white text-center py-2.5 px-4 text-sm font-bold tracking-[0.2em] uppercase relative">
      <button
        onClick={() => setCurrent((prev) => (prev - 1 + messages.length) % messages.length)}
        className="absolute left-4 top-1/2 -translate-y-1/2 text-white/60 hover:text-white transition-colors"
        aria-label="Previous"
      >
        ‹
      </button>
      <span className="transition-opacity duration-300">{messages[current]}</span>
      <button
        onClick={() => setCurrent((prev) => (prev + 1) % messages.length)}
        className="absolute right-4 top-1/2 -translate-y-1/2 text-white/60 hover:text-white transition-colors"
        aria-label="Next"
      >
        ›
      </button>
    </div>
  );
}
