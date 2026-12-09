export interface CartItem {
  productId: string;
  productSlug: string;
  productName: string;
  productImage: string;
  variantId: string;
  variantLabel: string;
  unitPrice: number;
  originalUnitPrice: number;
  quantity: number;
}
