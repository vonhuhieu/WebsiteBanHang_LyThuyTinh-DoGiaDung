import { CartService } from "@/backend/services/CartService";

const cartService = new CartService();

export const CartController = {
  getVouchers: () => cartService.getActiveVouchers(),
  getSummary: (voucherCode?: string) => cartService.getCartSummary(voucherCode),
  addToCart: (
    productId: string,
    variantId: string,
    quantity = 1,
    voucherCode?: string
  ) => cartService.addItem(productId, variantId, quantity, voucherCode),
  updateItemQuantity: (
    productId: string,
    variantId: string,
    quantity: number,
    voucherCode?: string
  ) => cartService.updateQuantity(productId, variantId, quantity, voucherCode),
  removeFromCart: (
    productId: string,
    variantId: string,
    voucherCode?: string
  ) => cartService.removeItem(productId, variantId, voucherCode),
  clearCart: () => cartService.clearCart(),
};
