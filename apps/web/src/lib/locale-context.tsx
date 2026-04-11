'use client';

import { createContext, useContext, ReactNode, useMemo, useCallback } from 'react';
import { useSearchParams, usePathname } from 'next/navigation';
import { Locale, getTranslations } from './i18n';

interface LocaleContextType {
  locale: Locale;
  t: ReturnType<typeof getTranslations>;
  dir: 'rtl' | 'ltr';
  switchUrl: string;
  localePath: (path: string) => string;
}

const LocaleContext = createContext<LocaleContextType | undefined>(undefined);

export function LocaleProvider({ children }: { children: ReactNode }) {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const lang = searchParams.get('lang');
  const locale: Locale = lang === 'en' ? 'en' : 'he';
  const t = useMemo(() => getTranslations(locale), [locale]);
  const dir = locale === 'he' ? 'rtl' : 'ltr';

  // Switch language URL: keeps the current path, toggles the lang param
  const switchUrl = useMemo(() => {
    if (locale === 'he') {
      return `${pathname}?lang=en`;
    } else {
      return pathname;
    }
  }, [locale, pathname]);

  // Helper to build a path that preserves the current locale
  const localePath = useCallback(
    (path: string) => {
      if (locale === 'en') {
        return `${path}?lang=en`;
      }
      return path;
    },
    [locale]
  );

  return (
    <LocaleContext.Provider value={{ locale, t, dir, switchUrl, localePath }}>
      {children}
    </LocaleContext.Provider>
  );
}

export function useLocale() {
  const context = useContext(LocaleContext);
  if (!context) throw new Error('useLocale must be used within LocaleProvider');
  return context;
}
