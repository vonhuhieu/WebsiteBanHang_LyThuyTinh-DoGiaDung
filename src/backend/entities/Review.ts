export interface Review {
  id: string;
  productId: string;
  authorName: string;
  authorLocation: string;
  rating: number;
  comment: string;
  purchasedVariant: string;
  verifiedPurchase: boolean;
  createdAt: string;
}
