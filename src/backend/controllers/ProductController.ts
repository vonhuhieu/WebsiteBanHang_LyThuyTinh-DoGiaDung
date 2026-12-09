import {
  ProductFilterInput,
  ProductService,
} from "@/backend/services/ProductService";

const productService = new ProductService();

export const ProductController = {
  listCategories: () => productService.getAllCategories(),
  listAllSlugs: () => productService.getAllSlugs(),
  getHomeData: () => productService.getHomeHighlights(),
  listProducts: (filter: ProductFilterInput = {}) =>
    productService.searchAndFilter(filter),
  getProductDetail: (slug: string) =>
    productService.getProductDetailBySlug(slug),
};
