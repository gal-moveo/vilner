'use client';

import { Suspense } from 'react';
import { CartProvider } from '@/lib/cart-context';
import { LocaleProvider, useLocale } from '@/lib/locale-context';
import { ProductsProvider } from '@/lib/products-provider';
import AnnouncementBar from './AnnouncementBar';
import Header from './Header';
import Footer from './Footer';
import CartSidebar from './CartSidebar';

function LayoutInner({ children }: { children: React.ReactNode }) {
  const { dir } = useLocale();

  return (
    <CartProvider>
      <ProductsProvider>
        <div dir={dir} className="flex flex-col min-h-screen">
          <AnnouncementBar />
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <CartSidebar />
        </div>
      </ProductsProvider>
    </CartProvider>
  );
}

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-2xl font-black tracking-[0.2em]">VILNÉR</div>
      </div>
    }>
      <LocaleProvider>
        <LayoutInner>{children}</LayoutInner>
      </LocaleProvider>
    </Suspense>
  );
}
