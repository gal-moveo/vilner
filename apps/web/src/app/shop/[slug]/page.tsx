'use client';

import { useParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { useLocale } from '@/lib/locale-context';
import { useCart } from '@/lib/cart-context';
import { useProducts } from '@/lib/products-provider';
import ProductCard from '@/components/ProductCard';

export default function ProductPage() {
  const { slug } = useParams<{ slug: string }>();
  const { t, locale } = useLocale();
  const { addItem } = useCart();
  const { products } = useProducts();
  const [currentImage, setCurrentImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState(0);
  const langParam = locale === 'he' ? '' : '?lang=en';

  const product = products.find((p) => p.slug === slug);

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-20 text-center">
        <h1 className="text-2xl font-bold mb-4">
          {locale === 'he' ? 'המוצר לא נמצא' : 'Product not found'}
        </h1>
        <Link href={`/shop${langParam}`} className="underline">
          {locale === 'he' ? 'חזרה לחנות' : 'Back to shop'}
        </Link>
      </div>
    );
  }

  const name = locale === 'he' ? product.name.he : product.name.en;
  const description = locale === 'he' ? product.description.he : product.description.en;
  const material = product.material
    ? locale === 'he' ? product.material.he : product.material.en
    : null;

  const related = products.filter((p) => p.id !== product.id).slice(0, 4);
  const hasVariants = product.colorVariants && product.colorVariants.length > 0;

  const handleColorSelect = (index: number) => {
    setSelectedColor(index);
    setCurrentImage(index);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-8 md:py-12">
      {/* Breadcrumb */}
      <nav className="text-sm text-neutral-400 mb-6">
        <Link href={`/${langParam}`} className="hover:text-black">{t.home}</Link>
        {' / '}
        <Link href={`/shop${langParam}`} className="hover:text-black">{t.shop}</Link>
        {' / '}
        <span className="text-black">{name}</span>
      </nav>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
        {/* Image gallery */}
        <div>
          <div className="aspect-square bg-neutral-100 relative overflow-hidden mb-3">
            {product.images[currentImage] ? (
              <Image
                src={product.images[currentImage]}
                alt={name}
                fill
                className="object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-neutral-300">
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                  <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                  <circle cx="8.5" cy="8.5" r="1.5" />
                  <polyline points="21 15 16 10 5 21" />
                </svg>
              </div>
            )}
          </div>

          {/* Thumbnail gallery (scrollable on mobile) */}
          {product.images.length > 1 && (
            <div className="flex gap-2 overflow-x-auto pb-2">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentImage(i)}
                  className={`w-14 h-14 md:w-16 md:h-16 bg-neutral-100 relative overflow-hidden border-2 flex-shrink-0 ${
                    i === currentImage ? 'border-black' : 'border-transparent'
                  }`}
                >
                  <Image src={img} alt="" fill className="object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product info */}
        <div>
          <h1 className="text-2xl md:text-3xl font-bold uppercase tracking-wider mb-4">
            {name}
          </h1>

          <div className="flex items-center gap-3 mb-6">
            {product.salePrice ? (
              <>
                <span className="text-xl line-through text-neutral-400">₪{product.price}</span>
                <span className="text-2xl font-bold">₪{product.salePrice}</span>
              </>
            ) : (
              <span className="text-2xl font-bold">₪{product.price}</span>
            )}
          </div>

          <p className="text-neutral-600 leading-relaxed mb-6">{description}</p>

          {/* Color variants */}
          {hasVariants && (
            <div className="mb-6">
              <span className="text-sm font-semibold uppercase tracking-wider block mb-3">
                {t.color}:{' '}
                <span className="font-normal text-neutral-500">
                  {locale === 'he'
                    ? product.colorVariants![selectedColor].name.he
                    : product.colorVariants![selectedColor].name.en}
                </span>
              </span>
              <div className="flex flex-wrap gap-2">
                {product.colorVariants!.map((variant, i) => (
                  <button
                    key={i}
                    onClick={() => handleColorSelect(i)}
                    className={`w-8 h-8 rounded-full border-2 transition-all ${
                      i === selectedColor
                        ? 'border-black scale-110'
                        : 'border-neutral-200 hover:border-neutral-400'
                    }`}
                    style={{ backgroundColor: variant.hex }}
                    title={locale === 'he' ? variant.name.he : variant.name.en}
                  />
                ))}
              </div>
            </div>
          )}

          {material && (
            <div className="mb-4">
              <span className="text-sm font-semibold uppercase tracking-wider">{t.material}: </span>
              <span className="text-sm text-neutral-600">{material}</span>
            </div>
          )}

          {product.inStock ? (
            <button
              onClick={() => addItem(product)}
              className="w-full bg-black text-white py-3.5 text-sm font-bold uppercase tracking-[0.15em] hover:bg-neutral-800 transition-colors"
            >
              {t.addToCart}
            </button>
          ) : (
            <button
              disabled
              className="w-full bg-neutral-300 text-neutral-500 py-3.5 text-sm font-bold uppercase tracking-[0.15em] cursor-not-allowed"
            >
              {t.soldOut}
            </button>
          )}

          {/* Return policy note */}
          <p className="text-xs text-neutral-400 mt-4 text-center">
            {locale === 'he'
              ? 'החלפות והחזרות ללא עלות'
              : 'Free returns and exchanges'}
          </p>
        </div>
      </div>

      {/* Related products */}
      {related.length > 0 && (
        <section className="mt-16 pt-12 border-t">
          <h2 className="text-xl font-bold uppercase tracking-wider mb-8">
            {t.relatedProducts}
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
