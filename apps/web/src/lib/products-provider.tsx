'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Product } from './types';
import { products as staticProducts } from '@/data/products';

interface ProductsContextType {
  products: Product[];
  loading: boolean;
  getBySlug: (slug: string) => Product | undefined;
}

const ProductsContext = createContext<ProductsContextType | undefined>(undefined);

const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337';
const STRAPI_TOKEN = process.env.NEXT_PUBLIC_STRAPI_TOKEN || '';

const strapiHeaders: HeadersInit = {
  'Content-Type': 'application/json',
  ...(STRAPI_TOKEN ? { Authorization: `Bearer ${STRAPI_TOKEN}` } : {}),
};

export function ProductsProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<Product[]>(staticProducts);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${STRAPI_URL}/api/products?populate[images]=true&populate[colorVariants][populate][image]=true`, { headers: strapiHeaders })
      .then((res) => {
        if (!res.ok) {
          console.error(`Strapi responded with ${res.status} — did you enable public permissions?`);
          throw new Error(`Strapi ${res.status}`);
        }
        return res.json();
      })
      .then((json) => {
        console.log('Strapi raw response:', JSON.stringify(json, null, 2));
        const items = json.data;
        if (!items || !Array.isArray(items) || items.length === 0) {
          console.log('No products from Strapi, using static data');
          return;
        }
        const mapped = items.map(mapProduct).map(mergeWithStatic);
        console.log('Mapped+merged products:', JSON.stringify(mapped.map(p => ({ slug: p.slug, imgCount: p.images.length, variantCount: p.colorVariants?.length }))));
        setProducts(mapped);
      })
      .catch((err) => {
        console.warn('Strapi fetch error:', err.message);
        // Keep using static data
      })
      .finally(() => setLoading(false));
  }, []);

  const getBySlug = (slug: string) => products.find((p) => p.slug === slug);

  return (
    <ProductsContext.Provider value={{ products, loading, getBySlug }}>
      {children}
    </ProductsContext.Provider>
  );
}

export function useProducts() {
  const context = useContext(ProductsContext);
  if (!context) throw new Error('useProducts must be used within ProductsProvider');
  return context;
}

/**
 * If a Strapi product has no images, fall back to images from the matching
 * static product (matched by slug). Same for color variant images.
 */
function mergeWithStatic(product: Product): Product {
  const staticMatch = staticProducts.find((sp) => sp.slug === product.slug);
  if (!staticMatch) return product;

  // Fall back to static images when Strapi has none
  const images = product.images.length > 0 ? product.images : staticMatch.images;

  // Merge color variant images: if a variant has no image, use the static one
  let colorVariants = product.colorVariants;
  if (colorVariants && staticMatch.colorVariants) {
    colorVariants = colorVariants.map((cv, i) => {
      if (cv.image) return cv;
      const staticVariant = staticMatch.colorVariants?.[i];
      return { ...cv, image: staticVariant?.image || images[0] || '' };
    });
  } else if (!colorVariants && staticMatch.colorVariants) {
    colorVariants = staticMatch.colorVariants;
  }

  return { ...product, images, colorVariants };
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function mapProduct(item: any): Product {
  // Strapi 5 returns flat structure: { id, documentId, name_he, ... }
  // Images can be nested under item.images or item.images.data
  let rawImages = item.images || [];
  // Handle Strapi v4 format where images are in { data: [...] }
  if (rawImages.data) rawImages = rawImages.data;
  if (!Array.isArray(rawImages)) rawImages = [rawImages];

  const images: string[] = rawImages
    .filter(Boolean)
    .map((img: { url?: string; formats?: { medium?: { url: string }; small?: { url: string } } }) => {
      const url = img?.url;
      if (!url) return null;
      return url.startsWith('http') ? url : `${STRAPI_URL}${url}`;
    })
    .filter(Boolean) as string[];

  // Color variants
  let rawVariants = item.colorVariants || [];
  if (rawVariants.data) rawVariants = rawVariants.data;

  const colorVariants = Array.isArray(rawVariants) && rawVariants.length > 0
    ? rawVariants.map((cv: {
        name_he?: string;
        name_en?: string;
        hex?: string;
        image?: { url?: string } | { data?: { url?: string } };
      }) => {
        let variantImage = '';
        if (cv.image) {
          const imgData = 'data' in cv.image && cv.image.data ? cv.image.data : cv.image;
          const imgObj = imgData as { url?: string };
          if (imgObj?.url) {
            variantImage = imgObj.url.startsWith('http') ? imgObj.url : `${STRAPI_URL}${imgObj.url}`;
          }
        }
        return {
          name: { he: cv.name_he || '', en: cv.name_en || '' },
          hex: cv.hex || '#000000',
          image: variantImage || images[0] || '',
        };
      })
    : undefined;

  return {
    id: String(item.id || item.documentId),
    slug: item.slug || '',
    name: { he: item.name_he || '', en: item.name_en || '' },
    description: {
      he: item.description_he || '',
      en: item.description_en || '',
    },
    price: Number(item.price) || 0,
    salePrice: item.salePrice ? Number(item.salePrice) : undefined,
    images,
    category: item.category || 'bags',
    material: item.material_he
      ? { he: item.material_he, en: item.material_en || '' }
      : undefined,
    colorVariants,
    inStock: item.inStock !== false,
  };
}
