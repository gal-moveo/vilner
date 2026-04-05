'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useLocale } from '@/lib/locale-context';
import { useCart } from '@/lib/cart-context';
import { Product } from '@/lib/types';

export default function ProductCard({ product }: { product: Product }) {
  const { locale, t } = useLocale();
  const { addItem } = useCart();
  const langParam = locale === 'he' ? '' : '?lang=en';

  const name = locale === 'he' ? product.name.he : product.name.en;

  return (
    <div className="group">
      <Link href={`/shop/${product.slug}${langParam}`} className="block">
        <div className="aspect-square bg-neutral-100 relative overflow-hidden">
          {product.images[0] ? (
            <Image
              src={product.images[0]}
              alt={name}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-neutral-300">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                <circle cx="8.5" cy="8.5" r="1.5" />
                <polyline points="21 15 16 10 5 21" />
              </svg>
            </div>
          )}

          {/* Sale badge */}
          {product.salePrice && (
            <span className="absolute top-3 left-3 bg-black text-white text-[10px] font-bold uppercase tracking-wider px-2 py-1">
              {t.sale}
            </span>
          )}

          {/* Sold out overlay */}
          {!product.inStock && (
            <div className="absolute inset-0 bg-white/60 flex items-center justify-center">
              <span className="text-sm font-bold uppercase tracking-wider">{t.soldOut}</span>
            </div>
          )}
        </div>
      </Link>

      <div className="mt-3 space-y-1">
        <Link href={`/shop/${product.slug}${langParam}`}>
          <h3 className="text-sm font-semibold uppercase tracking-wider group-hover:opacity-60 transition-opacity">
            {name}
          </h3>
        </Link>
        <div className="flex items-center gap-2">
          {product.salePrice ? (
            <>
              <span className="text-sm line-through text-neutral-400">₪{product.price}</span>
              <span className="text-sm font-bold">₪{product.salePrice}</span>
            </>
          ) : (
            <span className="text-sm font-bold">₪{product.price}</span>
          )}
        </div>
        {product.inStock && (
          <button
            onClick={() => addItem(product)}
            className="w-full mt-2 border border-black py-2 text-xs font-bold uppercase tracking-wider hover:bg-black hover:text-white transition-colors"
          >
            {t.addToCart}
          </button>
        )}
      </div>
    </div>
  );
}
