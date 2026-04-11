'use client';

import { useLocale } from '@/lib/locale-context';
import { useCart } from '@/lib/cart-context';
import Image from 'next/image';
import Link from 'next/link';

const INSTAGRAM_URL = 'https://www.instagram.com/_vilner_';

export default function CartSidebar() {
  const { t, locale, dir, localePath } = useLocale();
  const { items, removeItem, updateQuantity, isOpen, setIsOpen, totalPrice } = useCart();

  if (!isOpen) return null;

  const generateOrderText = () => {
    const lines = items.map((item) => {
      const name = locale === 'he' ? item.product.name.he : item.product.name.en;
      const price = item.product.salePrice ?? item.product.price;
      return `${name} x${item.quantity} - ₪${price * item.quantity}`;
    });
    return `Hi! I'd like to order:\n${lines.join('\n')}\nTotal: ₪${totalPrice}`;
  };

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black/50 z-50"
        onClick={() => setIsOpen(false)}
      />

      {/* Sidebar */}
      <div
        className={`fixed top-0 ${dir === 'rtl' ? 'left-0' : 'right-0'} h-full w-full max-w-md bg-white z-50 shadow-2xl flex flex-col`}
        dir={dir}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b">
          <h2 className="text-lg font-bold uppercase tracking-wider">{t.cart}</h2>
          <button
            onClick={() => setIsOpen(false)}
            className="w-8 h-8 flex items-center justify-center"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto p-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-neutral-400">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 01-8 0" />
              </svg>
              <p className="mt-4 text-sm">{t.cartEmpty}</p>
              <button
                onClick={() => setIsOpen(false)}
                className="mt-4 text-sm underline text-black hover:opacity-60"
              >
                {t.continueShopping}
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item) => {
                const name = locale === 'he' ? item.product.name.he : item.product.name.en;
                const price = item.product.salePrice ?? item.product.price;
                return (
                  <div key={item.product.id} className="flex gap-4 border-b border-neutral-100 pb-4">
                    <div className="w-20 h-20 bg-neutral-100 relative flex-shrink-0">
                      {item.product.images[0] && (
                        <Image
                          src={item.product.images[0]}
                          alt={name}
                          fill
                          className="object-cover"
                        />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm font-semibold truncate">{name}</h3>
                      <p className="text-sm text-neutral-500 mt-1">₪{price}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                          className="w-7 h-7 border border-neutral-300 flex items-center justify-center text-sm hover:bg-neutral-100"
                        >
                          −
                        </button>
                        <span className="text-sm w-6 text-center">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                          className="w-7 h-7 border border-neutral-300 flex items-center justify-center text-sm hover:bg-neutral-100"
                        >
                          +
                        </button>
                        <button
                          onClick={() => removeItem(item.product.id)}
                          className="text-xs text-neutral-400 hover:text-red-500 ms-auto"
                        >
                          {t.remove}
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t p-4 space-y-3">
            <div className="flex justify-between text-lg font-bold">
              <span>{t.cartTotal}</span>
              <span>₪{totalPrice}</span>
            </div>
            <Link
              href={localePath('/cart')}
              onClick={() => setIsOpen(false)}
              className="block w-full bg-black text-white text-center py-3 font-bold uppercase tracking-wider hover:bg-neutral-800 transition-colors"
            >
              {t.checkout}
            </Link>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full border border-black text-center py-3 text-sm font-bold uppercase tracking-wider hover:bg-black hover:text-white transition-colors"
            >
              {t.sendOnInstagram}
            </a>
          </div>
        )}
      </div>
    </>
  );
}
