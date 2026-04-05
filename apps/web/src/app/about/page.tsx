'use client';

import { useLocale } from '@/lib/locale-context';

export default function AboutPage() {
  const { t, locale } = useLocale();

  const paragraphs = t.aboutContent.split('\n\n');

  return (
    <div className="max-w-3xl mx-auto px-4 md:px-8 py-12 md:py-20">
      <h1 className="text-3xl md:text-4xl font-bold uppercase tracking-wider mb-10 text-center">
        {t.aboutTitle}
      </h1>

      <div className="space-y-6">
        {paragraphs.map((paragraph, i) => (
          <p key={i} className="text-neutral-700 leading-relaxed text-base md:text-lg">
            {paragraph}
          </p>
        ))}
      </div>

      {/* Return policy highlight */}
      <div className="mt-12 p-6 md:p-8 bg-neutral-50 border border-neutral-200">
        <p className="text-base md:text-lg leading-relaxed font-medium text-center">
          {t.aboutReturn}
        </p>
      </div>

      {/* Image placeholder */}
      <div className="mt-12 aspect-video bg-neutral-100 flex items-center justify-center text-neutral-300 relative overflow-hidden">
        <div className="text-center">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="mx-auto mb-2">
            <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
            <circle cx="8.5" cy="8.5" r="1.5" />
            <polyline points="21 15 16 10 5 21" />
          </svg>
          <p className="text-sm">
            {locale === 'he' ? 'תמונת המשפחה / הסטודיו' : 'Family / Studio photo'}
          </p>
        </div>
      </div>
    </div>
  );
}
