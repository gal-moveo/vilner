export interface ColorVariant {
  name: { he: string; en: string };
  image: string;
  hex: string; // for color swatch
}

export interface Product {
  id: string;
  slug: string;
  name: { he: string; en: string };
  description: { he: string; en: string };
  price: number;
  salePrice?: number;
  images: string[];
  category: 'bags' | 'tops' | 'accessories';
  material?: { he: string; en: string };
  colorVariants?: ColorVariant[];
  inStock: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedColor?: string;
}
