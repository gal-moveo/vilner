import { Product, ColorVariant } from './types';

const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337';
const STRAPI_TOKEN = process.env.NEXT_PUBLIC_STRAPI_TOKEN || '';

const strapiHeaders: HeadersInit = {
  'Content-Type': 'application/json',
  ...(STRAPI_TOKEN ? { Authorization: `Bearer ${STRAPI_TOKEN}` } : {}),
};

interface StrapiImage {
  url: string;
  alternativeText?: string;
  width?: number;
  height?: number;
}

interface StrapiColorVariant {
  name_he: string;
  name_en: string;
  hex: string;
  image?: StrapiImage;
}

interface StrapiProduct {
  id: number;
  documentId: string;
  name_he: string;
  name_en: string;
  slug: string;
  description_he?: string;
  description_en?: string;
  price: number;
  salePrice?: number;
  category: 'bags' | 'tops' | 'accessories';
  material_he?: string;
  material_en?: string;
  inStock: boolean;
  featured?: boolean;
  images?: StrapiImage[];
  colorVariants?: StrapiColorVariant[];
}

function mapStrapiProduct(item: StrapiProduct): Product {
  const images = (item.images || []).map((img) =>
    img.url.startsWith('http') ? img.url : `${STRAPI_URL}${img.url}`
  );

  const colorVariants: ColorVariant[] | undefined = item.colorVariants?.map((cv) => ({
    name: { he: cv.name_he, en: cv.name_en },
    hex: cv.hex,
    image: cv.image
      ? cv.image.url.startsWith('http')
        ? cv.image.url
        : `${STRAPI_URL}${cv.image.url}`
      : images[0] || '',
  }));

  return {
    id: String(item.id),
    slug: item.slug,
    name: { he: item.name_he, en: item.name_en },
    description: {
      he: item.description_he || '',
      en: item.description_en || '',
    },
    price: item.price,
    salePrice: item.salePrice || undefined,
    images,
    category: item.category,
    material: item.material_he
      ? { he: item.material_he, en: item.material_en || '' }
      : undefined,
    colorVariants,
    inStock: item.inStock,
  };
}

export async function getProducts(): Promise<Product[]> {
  try {
    const res = await fetch(
      `${STRAPI_URL}/api/products?populate[images]=true&populate[colorVariants][populate][image]=true&sort=createdAt:desc`,
      {
        headers: strapiHeaders,
        next: { revalidate: 60 },
      }
    );

    if (!res.ok) {
      console.warn('Strapi fetch failed, falling back to static data');
      return [];
    }

    const json = await res.json();
    return (json.data || []).map(mapStrapiProduct);
  } catch {
    console.warn('Strapi not available, falling back to static data');
    return [];
  }
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  try {
    const res = await fetch(
      `${STRAPI_URL}/api/products?filters[slug][$eq]=${slug}&populate[images]=true&populate[colorVariants][populate][image]=true`,
      {
        headers: strapiHeaders,
        next: { revalidate: 60 },
      }
    );

    if (!res.ok) return null;

    const json = await res.json();
    const items = json.data || [];
    if (items.length === 0) return null;

    return mapStrapiProduct(items[0]);
  } catch {
    return null;
  }
}

export async function getFeaturedProducts(): Promise<Product[]> {
  try {
    const res = await fetch(
      `${STRAPI_URL}/api/products?filters[featured][$eq]=true&populate[images]=true&populate[colorVariants][populate][image]=true&sort=createdAt:desc`,
      {
        headers: strapiHeaders,
        next: { revalidate: 60 },
      }
    );

    if (!res.ok) return [];

    const json = await res.json();
    return (json.data || []).map(mapStrapiProduct);
  } catch {
    return [];
  }
}
