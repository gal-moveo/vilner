'use client';

import { useState } from 'react';
import ProductCard from '@/components/ProductCard';
import { useLocale } from '@/lib/locale-context';
import { useProducts } from '@/lib/products-provider';

type Filter = 'all' | 'bags' | 'tops' | 'accessories';

export default function ShopPage() {
  const { t, locale } = useLocale();
  const { products } = useProducts();
  const [filter, setFilter] = useState<Filter>('all');

  const filtered = filter === 'all'
    ? products
    : products.filter((p) => p.category === filter);

  const filters: { key: Filter; label: string }[] = [
    { key: 'all', label: t.filterAll },
    { key: 'bags', label: t.filterBags },
    { key: 'accessories', label: locale === 'he' ? 'אביזרים' : 'Accessories' },
    { key: 'tops', label: t.filterTops },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-8 md:py-12">
      <h1 className="text-2xl md:text-3xl font-bold uppercase tracking-wider mb-8">
        {t.shopTitle}
      </h1>

      {/* Filters */}
      <div className="flex gap-4 mb-8 border-b border-neutral-200 pb-4">
        {filters.map((f) => (
          <button
            key={f.key}
            onClick={() => setFilter(f.key)}
            className={`text-sm font-semibold uppercase tracking-wider pb-1 transition-all ${
              filter === f.key
                ? 'border-b-2 border-black'
                : 'text-neutral-400 hover:text-black'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Product grid */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 text-neutral-400">
          <p className="text-lg">{t.noProducts}</p>
        </div>
      )}
    </div>
  );
}
