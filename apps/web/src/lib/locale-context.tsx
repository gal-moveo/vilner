'use client';

import { createContext, useContext, ReactNode, useMemo } from 'react';
import { useSearchParams } from 'next/navigation';
import { Locale, getTranslations } from './i18n';

interface LocaleContextType {
  locale: Locale;
  t: ReturnType<typeof getTranslations>;
  dir: 'rtl' | 'ltr';
  switchUrl: string;
}

const LocaleContext = createContext<LocaleContextType | undefined>(undefined);

export function LocaleProvider({ children }: { children: ReactNode }) {
  const searchParams = useSearchParams();
  const lang = searchParams.get('lang');
  const locale: Locale = lang === 'en' ? 'en' : 'he';
  const t = useMemo(() => getTranslations(locale), [locale]);
  const dir = locale === 'he' ? 'rtl' : 'ltr';

  const switchUrl = useMemo(() => {
    const params = new URLSearchParams(searchParams.toString());
    if (locale === 'he') {
      params.set('lang', 'en');
    } else {
      params.delete('lang');
    }
    const qs = params.toString();
    return qs ? `?${qs}` : '/';
  }, [locale, searchParams]);

  return (
    <LocaleContext.Provider value={{ locale, t, dir, switchUrl }}>
      {children}
    </LocaleContext.Provider>
  );
}

export function useLocale() {
  const context = useContext(LocaleContext);
  if (!context) throw new Error('useLocale must be used within LocaleProvider');
  return context;
}
