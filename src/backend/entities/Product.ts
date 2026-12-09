export interface ProductVariant {
  id: string;
  label: string; // e.g. "Lẻ 1 cái", "Bộ 4 cái (Tiết kiệm 12%)", "Bộ 6 cái (Tặng lót ly)"
  price: number;
  originalPrice: number;
  stock: number;
  sku: string;
  badge?: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  categoryId: string;
  categoryName: string;
  shortDescription: string;
  description: string;
  highlights: string[];
  specs: ProductSpec[];
  images: string[];
  variants: ProductVariant[];
  rating: number;
  reviewCount: number;
  soldCount: number;
  isFeatured: boolean;
  isBestSeller: boolean;
  isCombo: boolean;
  tag?: string;
  createdAt: string;
}
