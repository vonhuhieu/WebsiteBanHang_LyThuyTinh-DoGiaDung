import { Product, ProductVariant } from "@/backend/entities/Product";

export interface ProductCardDTO {
  id: string;
  slug: string;
  name: string;
  categoryId: string;
  categoryName: string;
  shortDescription: string;
  thumbnail: string;
  minPrice: number;
  originalPrice: number;
  discountPercent: number;
  defaultVariant: ProductVariant;
  variantCount: number;
  rating: number;
  reviewCount: number;
  soldCount: number;
  tag?: string;
  isBestSeller: boolean;
  isCombo: boolean;
}

export class ProductMapper {
  static toCardDTO(product: Product): ProductCardDTO {
    const defaultVariant = product.variants[0];
    const discountPercent =
      defaultVariant.originalPrice > defaultVariant.price
        ? Math.round(
            ((defaultVariant.originalPrice - defaultVariant.price) /
              defaultVariant.originalPrice) *
              100
          )
        : 0;

    return {
      id: product.id,
      slug: product.slug,
      name: product.name,
      categoryId: product.categoryId,
      categoryName: product.categoryName,
      shortDescription: product.shortDescription,
      thumbnail: product.images[0],
      minPrice: defaultVariant.price,
      originalPrice: defaultVariant.originalPrice,
      discountPercent,
      defaultVariant,
      variantCount: product.variants.length,
      rating: product.rating,
      reviewCount: product.reviewCount,
      soldCount: product.soldCount,
      tag: product.tag,
      isBestSeller: product.isBestSeller,
      isCombo: product.isCombo,
    };
  }
}
