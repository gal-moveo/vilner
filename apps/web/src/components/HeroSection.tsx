'use client';

import Link from 'next/link';
import { useLocale } from '@/lib/locale-context';

export default function HeroSection() {
  const { t, locale } = useLocale();
  const langParam = locale === 'he' ? '' : '?lang=en';

  return (
    <section className="relative h-[85vh] md:h-[90vh] bg-black flex items-center justify-center overflow-hidden">
      {/* Background image placeholder - replace with actual hero image */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-60"
        style={{
          backgroundImage: 'url(/images/hero.jpg)',
        }}
      />

      {/* Fallback gradient if no image */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/70" />

      <div className="relative z-10 text-center text-white px-4">
        <h1 className="text-6xl md:text-8xl font-black tracking-[0.2em] mb-4">
          {t.heroTitle}
        </h1>
        <p className="text-lg md:text-xl font-light tracking-[0.15em] mb-8 opacity-90">
          {t.heroSubtitle}
        </p>
        <Link
          href={`/shop${langParam}`}
          className="inline-block border-2 border-white px-10 py-3 text-sm font-bold uppercase tracking-[0.2em] hover:bg-white hover:text-black transition-colors duration-300"
        >
          {t.heroCta}
        </Link>
      </div>
    </section>
  );
}
