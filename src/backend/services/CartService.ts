import { CartItem } from "@/backend/entities/CartItem";
import { Voucher } from "@/backend/entities/Voucher";
import { CartRepository } from "@/backend/repositories/CartRepository";
import { ProductRepository } from "@/backend/repositories/ProductRepository";
import { VoucherRepository } from "@/backend/repositories/VoucherRepository";

export const FREESHIP_THRESHOLD = 299000;
export const STANDARD_SHIPPING_FEE = 30000;

export interface CartCalculationResult {
  items: CartItem[];
  totalQuantity: number;
  subtotal: number;
  shippingFee: number;
  discountAmount: number;
  appliedVoucher: Voucher | null;
  voucherError?: string;
  totalAmount: number;
  remainingForFreeship: number;
  freeshipProgressPercent: number;
  isFreeshipQualified: boolean;
}

export class CartService {
  constructor(
    private readonly cartRepo = new CartRepository(),
    private readonly productRepo = new ProductRepository(),
    private readonly voucherRepo = new VoucherRepository()
  ) {}

  getActiveVouchers(): Voucher[] {
    return this.voucherRepo.findAllActive();
  }

  getCartSummary(voucherCode?: string): CartCalculationResult {
    const items = this.cartRepo.getItems();
    return this.calculate(items, voucherCode);
  }

  addItem(productId: string, variantId: string, quantity = 1, voucherCode?: string): CartCalculationResult {
    const product = this.productRepo.findById(productId);
    if (!product) {
      throw new Error("Sản phẩm không tồn tại.");
    }
    const variant = product.variants.find((v) => v.id === variantId) ?? product.variants[0];
    const safeQty = Math.max(1, Math.min(99, quantity));

    const items = this.cartRepo.getItems();
    const existingIndex = items.findIndex(
      (i) => i.productId === product.id && i.variantId === variant.id
    );

    if (existingIndex >= 0) {
      items[existingIndex] = {
        ...items[existingIndex],
        quantity: Math.min(99, items[existingIndex].quantity + safeQty),
      };
    } else {
      items.push({
        productId: product.id,
        productSlug: product.slug,
        productName: product.name,
        productImage: product.images[0],
        variantId: variant.id,
        variantLabel: variant.label,
        unitPrice: variant.price,
        originalUnitPrice: variant.originalPrice,
        quantity: safeQty,
      });
    }

    this.cartRepo.saveItems(items);
    return this.calculate(items, voucherCode);
  }

  updateQuantity(
    productId: string,
    variantId: string,
    quantity: number,
    voucherCode?: string
  ): CartCalculationResult {
    let items = this.cartRepo.getItems();
    if (quantity <= 0) {
      items = items.filter(
        (i) => !(i.productId === productId && i.variantId === variantId)
      );
    } else {
      items = items.map((i) =>
        i.productId === productId && i.variantId === variantId
          ? { ...i, quantity: Math.min(99, quantity) }
          : i
      );
    }
    this.cartRepo.saveItems(items);
    return this.calculate(items, voucherCode);
  }

  removeItem(productId: string, variantId: string, voucherCode?: string): CartCalculationResult {
    const items = this.cartRepo
      .getItems()
      .filter((i) => !(i.productId === productId && i.variantId === variantId));
    this.cartRepo.saveItems(items);
    return this.calculate(items, voucherCode);
  }

  clearCart(): CartCalculationResult {
    this.cartRepo.clear();
    return this.calculate([]);
  }

  calculate(items: CartItem[], voucherCode?: string): CartCalculationResult {
    const totalQuantity = items.reduce((sum, i) => sum + i.quantity, 0);
    const subtotal = items.reduce((sum, i) => sum + i.unitPrice * i.quantity, 0);

    const remainingForFreeship = Math.max(0, FREESHIP_THRESHOLD - subtotal);
    const freeshipProgressPercent = Math.min(
      100,
      Math.round((subtotal / FREESHIP_THRESHOLD) * 100)
    );
    let isFreeshipQualified = subtotal >= FREESHIP_THRESHOLD;
    let shippingFee = subtotal === 0 || isFreeshipQualified ? 0 : STANDARD_SHIPPING_FEE;

    let discountAmount = 0;
    let appliedVoucher: Voucher | null = null;
    let voucherError: string | undefined;

    if (voucherCode && voucherCode.trim().length > 0) {
      const voucher = this.voucherRepo.findByCode(voucherCode);
      if (!voucher) {
        voucherError = `Mã "${voucherCode.trim().toUpperCase()}" không tồn tại hoặc đã hết hạn.`;
      } else if (subtotal < voucher.minOrderAmount) {
        voucherError = `Mã ${voucher.code} áp dụng cho đơn từ ${voucher.minOrderAmount.toLocaleString("vi-VN")}đ.`;
      } else {
        appliedVoucher = voucher;
        if (voucher.type === "PERCENT") {
          const rawDiscount = Math.round((subtotal * voucher.value) / 100);
          discountAmount = voucher.maxDiscountAmount
            ? Math.min(rawDiscount, voucher.maxDiscountAmount)
            : rawDiscount;
        } else if (voucher.type === "FIXED") {
          discountAmount = Math.min(subtotal, voucher.value);
        } else if (voucher.type === "FREESHIP") {
          isFreeshipQualified = true;
          shippingFee = 0;
        }
      }
    }

    const totalAmount = Math.max(0, subtotal + shippingFee - discountAmount);

    return {
      items,
      totalQuantity,
      subtotal,
      shippingFee,
      discountAmount,
      appliedVoucher,
      voucherError,
      totalAmount,
      remainingForFreeship,
      freeshipProgressPercent,
      isFreeshipQualified,
    };
  }
}
