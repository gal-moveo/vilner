'use client';

import { useState, useEffect, FormEvent } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useLocale } from '@/lib/locale-context';
import { useCart } from '@/lib/cart-context';

const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337';
const STRAPI_TOKEN = process.env.NEXT_PUBLIC_STRAPI_TOKEN || '';
const INSTAGRAM_URL = 'https://www.instagram.com/_vilner_';

export default function CartPage() {
  const { t, locale, dir, localePath } = useLocale();
  const { items, removeItem, updateQuantity, clearCart, totalItems, totalPrice } = useCart();

  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [phoneError, setPhoneError] = useState('');
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState('');

  // Israeli phone regex: 05X-XXXXXXX or 05XXXXXXXX or +972...
  const PHONE_REGEX = /^(\+972|0)([23489]|5[0-9]|7[0-9])[- ]?\d{3}[- ]?\d{4}$/;

  const handlePhoneChange = (value: string) => {
    setCustomerPhone(value);
    if (value && !PHONE_REGEX.test(value.replace(/\s/g, ''))) {
      setPhoneError(locale === 'he' ? 'מספר טלפון לא תקין' : 'Invalid phone number');
    } else {
      setPhoneError('');
    }
  };

  useEffect(() => {
    if (saved) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [saved]);

  const handleCheckout = async (e: FormEvent) => {
    e.preventDefault();
    if (customerPhone && !PHONE_REGEX.test(customerPhone.replace(/\s/g, ''))) {
      setPhoneError(locale === 'he' ? 'מספר טלפון לא תקין' : 'Invalid phone number');
      return;
    }
    setSaving(true);
    setError('');

    const orderItems = items.map((item) => ({
      productId: item.product.id,
      name: locale === 'he' ? item.product.name.he : item.product.name.en,
      price: item.product.salePrice ?? item.product.price,
      quantity: item.quantity,
    }));

    try {
      const res = await fetch(`${STRAPI_URL}/api/orders`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(STRAPI_TOKEN ? { Authorization: `Bearer ${STRAPI_TOKEN}` } : {}),
        },
        body: JSON.stringify({
          data: {
            customerName: customerName || undefined,
            customerPhone: customerPhone || undefined,
            customerEmail: customerEmail || undefined,
            items: orderItems,
            totalPrice,
            notes: notes || undefined,
            status: 'new',
          },
        }),
      });

      if (!res.ok) {
        throw new Error(`Server error: ${res.status}`);
      }

      setSaved(true);
      clearCart();
    } catch (err) {
      console.error('Order save error:', err);
      setError(t.cartOrderError);
    } finally {
      setSaving(false);
    }
  };

  if (saved) {
    return (
      <div className="max-w-3xl mx-auto px-4 md:px-8 py-16 text-center" dir={dir}>
        <div className="text-5xl mb-6">&#10003;</div>
        <h1 className="text-2xl font-bold mb-3">
          {t.cartOrderSaved}
        </h1>
        <p className="text-neutral-500 mb-8">
          {t.checkoutMessage}
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href={localePath('/shop')}
            className="border border-black px-8 py-3 text-sm font-bold uppercase tracking-wider hover:bg-black hover:text-white transition-colors"
          >
            {t.cartBackToShop}
          </Link>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-black text-white px-8 py-3 text-sm font-bold uppercase tracking-wider hover:bg-neutral-800 transition-colors inline-flex items-center justify-center gap-2"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
            </svg>
            {t.sendOnInstagram}
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 md:px-8 py-12 md:py-20" dir={dir}>
      <div className="flex items-center justify-between mb-10">
        <h1 className="text-3xl md:text-4xl font-bold uppercase tracking-wider">
          {t.cartPageTitle}
        </h1>
        {items.length > 0 && (
          <span className="text-neutral-500 text-sm">
            {totalItems} {t.cartItemsCount}
          </span>
        )}
      </div>

      {items.length === 0 ? (
        <div className="text-center py-20">
          <svg className="mx-auto mb-6 text-neutral-300" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
            <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
            <line x1="3" y1="6" x2="21" y2="6" />
            <path d="M16 10a4 4 0 01-8 0" />
          </svg>
          <p className="text-neutral-500 text-lg mb-6">{t.cartEmpty}</p>
          <Link
            href={localePath('/shop')}
            className="inline-block border border-black px-8 py-3 text-sm font-bold uppercase tracking-wider hover:bg-black hover:text-white transition-colors"
          >
            {t.cartBackToShop}
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Cart items */}
          <div className="lg:col-span-2 space-y-0">
            {/* Table header */}
            <div className="hidden md:grid grid-cols-12 gap-4 pb-3 border-b border-neutral-200 text-xs font-semibold uppercase tracking-wider text-neutral-500">
              <div className="col-span-6">{locale === 'he' ? 'מוצר' : 'Product'}</div>
              <div className="col-span-2 text-center">{t.price}</div>
              <div className="col-span-2 text-center">{locale === 'he' ? 'כמות' : 'Qty'}</div>
              <div className="col-span-2 text-end">{t.cartTotal}</div>
            </div>

            {items.map((item) => {
              const name = locale === 'he' ? item.product.name.he : item.product.name.en;
              const price = item.product.salePrice ?? item.product.price;
              const lineTotal = price * item.quantity;

              return (
                <div key={item.product.id} className="grid grid-cols-12 gap-4 py-5 border-b border-neutral-100 items-center">
                  {/* Product */}
                  <div className="col-span-12 md:col-span-6 flex gap-4">
                    <div className="w-24 h-24 bg-neutral-100 relative flex-shrink-0">
                      {item.product.images[0] && (
                        <Image
                          src={item.product.images[0]}
                          alt={name}
                          fill
                          className="object-cover"
                        />
                      )}
                    </div>
                    <div className="flex flex-col justify-center">
                      <Link href={localePath(`/shop/${item.product.slug}`)} className="font-semibold text-sm hover:underline">
                        {name}
                      </Link>
                      <button
                        onClick={() => removeItem(item.product.id)}
                        className="text-xs text-neutral-400 hover:text-red-500 mt-1 self-start"
                      >
                        {t.remove}
                      </button>
                    </div>
                  </div>

                  {/* Price */}
                  <div className="col-span-4 md:col-span-2 text-center text-sm">
                    <span className="md:hidden text-xs text-neutral-400">{t.price}: </span>
                    ₪{price}
                  </div>

                  {/* Quantity */}
                  <div className="col-span-4 md:col-span-2 flex items-center justify-center gap-2">
                    <button
                      onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                      className="w-8 h-8 border border-neutral-300 flex items-center justify-center text-sm hover:bg-neutral-100"
                    >
                      −
                    </button>
                    <span className="text-sm w-8 text-center">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                      className="w-8 h-8 border border-neutral-300 flex items-center justify-center text-sm hover:bg-neutral-100"
                    >
                      +
                    </button>
                  </div>

                  {/* Line total */}
                  <div className="col-span-4 md:col-span-2 text-end text-sm font-semibold">
                    ₪{lineTotal}
                  </div>
                </div>
              );
            })}

            <div className="pt-4">
              <Link
                href={localePath('/shop')}
                className="text-sm underline text-neutral-500 hover:text-black"
              >
                ← {t.continueShopping}
              </Link>
            </div>
          </div>

          {/* Order summary & checkout */}
          <div className="lg:col-span-1">
            <div className="bg-neutral-50 p-6 sticky top-24">
              <h2 className="text-lg font-bold uppercase tracking-wider mb-6">
                {t.orderSummary}
              </h2>

              <div className="space-y-2 text-sm border-b border-neutral-200 pb-4 mb-4">
                {items.map((item) => {
                  const name = locale === 'he' ? item.product.name.he : item.product.name.en;
                  const price = item.product.salePrice ?? item.product.price;
                  return (
                    <div key={item.product.id} className="flex justify-between">
                      <span className="text-neutral-600">{name} ×{item.quantity}</span>
                      <span>₪{price * item.quantity}</span>
                    </div>
                  );
                })}
              </div>

              <div className="flex justify-between text-lg font-bold mb-6">
                <span>{t.cartTotal}</span>
                <span>₪{totalPrice}</span>
              </div>

              {/* Customer details form */}
              <form onSubmit={handleCheckout} className="space-y-3">
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder={t.cartCustomerName}
                  className="w-full border border-neutral-300 px-3 py-2.5 text-sm focus:border-black focus:outline-none"
                />
                <div>
                  <input
                    type="tel"
                    value={customerPhone}
                    onChange={(e) => handlePhoneChange(e.target.value)}
                    placeholder={t.cartCustomerPhone}
                    className={`w-full border px-3 py-2.5 text-sm focus:outline-none ${phoneError ? 'border-red-400 focus:border-red-500' : 'border-neutral-300 focus:border-black'}`}
                  />
                  {phoneError && (
                    <p className="text-red-500 text-xs mt-1">{phoneError}</p>
                  )}
                </div>
                <input
                  type="email"
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  placeholder={t.cartCustomerEmail}
                  className="w-full border border-neutral-300 px-3 py-2.5 text-sm focus:border-black focus:outline-none"
                />
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={t.cartNotes}
                  rows={2}
                  className="w-full border border-neutral-300 px-3 py-2.5 text-sm focus:border-black focus:outline-none resize-none"
                />

                {error && (
                  <p className="text-red-600 text-xs text-center">{error}</p>
                )}

                <button
                  type="submit"
                  disabled={saving}
                  className="w-full bg-black text-white py-3.5 text-sm font-bold uppercase tracking-[0.15em] hover:bg-neutral-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {saving ? t.cartSaving : t.cartCompleteOrder}
                </button>
              </form>

              <div className="mt-4 text-center">
                <p className="text-xs text-neutral-400 mb-2">{t.contactOr}</p>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs underline text-neutral-500 hover:text-black"
                >
                  @_vilner_
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
