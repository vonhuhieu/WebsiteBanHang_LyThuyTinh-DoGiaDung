import { Category } from "@/backend/entities/Category";
import { Product } from "@/backend/entities/Product";
import { Review } from "@/backend/entities/Review";
import { ProductCardDTO, ProductMapper } from "@/backend/mappers/ProductMapper";
import { CategoryRepository } from "@/backend/repositories/CategoryRepository";
import { ProductRepository } from "@/backend/repositories/ProductRepository";
import { ReviewRepository } from "@/backend/repositories/ReviewRepository";

export type ProductSortOption = "popular" | "price_asc" | "price_desc" | "newest";

export interface ProductFilterInput {
  search?: string;
  categorySlug?: string;
  priceRange?: "all" | "under_150k" | "150k_300k" | "over_300k";
  sort?: ProductSortOption;
  onlyCombos?: boolean;
}

export interface ProductDetailBundle {
  product: Product;
  reviews: Review[];
  relatedProducts: ProductCardDTO[];
}

export class ProductService {
  constructor(
    private readonly productRepo = new ProductRepository(),
    private readonly categoryRepo = new CategoryRepository(),
    private readonly reviewRepo = new ReviewRepository()
  ) {}

  getAllCategories(): Category[] {
    const products = this.productRepo.findAll();
    return this.categoryRepo.findAll().map((cat) => ({
      ...cat,
      productCount: products.filter((p) => p.categoryId === cat.id).length,
    }));
  }

  getAllSlugs(): string[] {
    return this.productRepo.findAll().map((p) => p.slug);
  }

  getHomeHighlights(): {
    bestSellers: ProductCardDTO[];
    combos: ProductCardDTO[];
    featuredReviews: Review[];
  } {
    const all = this.productRepo.findAll();
    const bestSellers = all
      .filter((p) => p.isBestSeller && !p.isCombo)
      .slice(0, 4)
      .map(ProductMapper.toCardDTO);
    const combos = all.filter((p) => p.isCombo).map(ProductMapper.toCardDTO);
    const featuredReviews = this.reviewRepo.findAll().slice(0, 4);
    return { bestSellers, combos, featuredReviews };
  }

  searchAndFilter(filter: ProductFilterInput): ProductCardDTO[] {
    let items = [...this.productRepo.findAll()];

    if (filter.categorySlug && filter.categorySlug !== "all") {
      const cat = this.categoryRepo.findBySlug(filter.categorySlug);
      if (cat) {
        items = items.filter((p) => p.categoryId === cat.id);
      }
    }

    if (filter.onlyCombos) {
      items = items.filter((p) => p.isCombo);
    }

    if (filter.search && filter.search.trim().length > 0) {
      const q = filter.search.trim().toLowerCase();
      items = items.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q) ||
          p.categoryName.toLowerCase().includes(q)
      );
    }

    if (filter.priceRange && filter.priceRange !== "all") {
      items = items.filter((p) => {
        const minPrice = p.variants[0].price;
        if (filter.priceRange === "under_150k") return minPrice < 150000;
        if (filter.priceRange === "150k_300k")
          return minPrice >= 150000 && minPrice <= 300000;
        if (filter.priceRange === "over_300k") return minPrice > 300000;
        return true;
      });
    }

    const sort = filter.sort ?? "popular";
    if (sort === "popular") {
      items.sort((a, b) => b.soldCount - a.soldCount);
    } else if (sort === "price_asc") {
      items.sort((a, b) => a.variants[0].price - b.variants[0].price);
    } else if (sort === "price_desc") {
      items.sort((a, b) => b.variants[0].price - a.variants[0].price);
    } else if (sort === "newest") {
      items.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    }

    return items.map(ProductMapper.toCardDTO);
  }

  getProductDetailBySlug(slug: string): ProductDetailBundle | null {
    const product = this.productRepo.findBySlug(slug);
    if (!product) return null;

    const reviews = this.reviewRepo.findByProductId(product.id);
    const relatedProducts = this.productRepo
      .findAll()
      .filter((p) => p.id !== product.id)
      .sort((a, b) => {
        const sameCatA = a.categoryId === product.categoryId ? 1 : 0;
        const sameCatB = b.categoryId === product.categoryId ? 1 : 0;
        return sameCatB - sameCatA || b.soldCount - a.soldCount;
      })
      .slice(0, 4)
      .map(ProductMapper.toCardDTO);

    return { product, reviews, relatedProducts };
  }
}
