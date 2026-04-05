'use client';

import HeroSection from '@/components/HeroSection';
import ProductCard from '@/components/ProductCard';
import { useLocale } from '@/lib/locale-context';
import { useProducts } from '@/lib/products-provider';
import Link from 'next/link';

export default function Home() {
  const { t, locale } = useLocale();
  const { products } = useProducts();
  const langParam = locale === 'he' ? '' : '?lang=en';
  const featured = products.slice(0, 4);

  return (
    <>
      <HeroSection />

      {/* Featured Products */}
      {featured.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 md:px-8 py-16">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-xl md:text-2xl font-bold uppercase tracking-wider">
              {locale === 'he' ? 'מוצרים נבחרים' : 'Featured'}
            </h2>
            <Link
              href={`/shop${langParam}`}
              className="text-sm font-semibold underline hover:opacity-60 transition-opacity"
            >
              {locale === 'he' ? 'לכל המוצרים' : 'View All'}
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      )}

      {/* Brand story teaser */}
      <section className="bg-neutral-50 py-16">
        <div className="max-w-3xl mx-auto px-4 md:px-8 text-center">
          <h2 className="text-xl md:text-2xl font-bold uppercase tracking-wider mb-6">
            {locale === 'he' ? 'הסיפור שלנו' : 'Our Story'}
          </h2>
          <p className="text-neutral-600 leading-relaxed mb-6">
            {locale === 'he'
              ? 'אנחנו, משפחת וילנר, מעצבים פריטים סרוגים כבר למעלה משלוש שנים. כל פריט שאנו יוצרים עובר תהליך ייחודי בידינו — מהרעיון והעיצוב ועד לבחירת החומרים והסריגה עצמה.'
              : "We are the Vilner family, and we've been designing knitted pieces for over three years. Every piece we create goes through a unique process in our hands — from the initial idea and design to selecting materials and the knitting itself."}
          </p>
          <Link
            href={`/about${langParam}`}
            className="inline-block border border-black px-8 py-2.5 text-sm font-bold uppercase tracking-wider hover:bg-black hover:text-white transition-colors"
          >
            {locale === 'he' ? 'קראו עוד' : 'Read More'}
          </Link>
        </div>
      </section>

      {/* Instagram CTA */}
      <section className="py-16">
        <div className="max-w-3xl mx-auto px-4 md:px-8 text-center">
          <h2 className="text-xl md:text-2xl font-bold uppercase tracking-wider mb-4">
            {locale === 'he' ? 'עקבו אחרינו' : 'Follow Us'}
          </h2>
          <p className="text-neutral-500 text-sm mb-6">@_vilner_</p>
          <a
            href="https://www.instagram.com/_vilner_"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-black text-white px-8 py-3 text-sm font-bold uppercase tracking-wider hover:bg-neutral-800 transition-colors"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
            </svg>
            Instagram
          </a>
        </div>
      </section>
    </>
  );
}
