"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import { CartController } from "@/backend/controllers/CartController";
import { CartCalculationResult } from "@/backend/services/CartService";

interface CartContextValue {
  cart: CartCalculationResult;
  voucherCode: string;
  isDrawerOpen: boolean;
  toastMessage: string | null;
  openDrawer: () => void;
  closeDrawer: () => void;
  addToCart: (productId: string, variantId: string, quantity?: number, openAfter?: boolean) => void;
  updateQuantity: (productId: string, variantId: string, quantity: number) => void;
  removeItem: (productId: string, variantId: string) => void;
  applyVoucher: (code: string) => void;
  clearVoucher: () => void;
  refreshCart: () => void;
  showToast: (message: string) => void;
}

const EMPTY_CART: CartCalculationResult = {
  items: [],
  totalQuantity: 0,
  subtotal: 0,
  shippingFee: 0,
  discountAmount: 0,
  appliedVoucher: null,
  totalAmount: 0,
  remainingForFreeship: 299000,
  freeshipProgressPercent: 0,
  isFreeshipQualified: false,
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartCalculationResult>(EMPTY_CART);
  const [voucherCode, setVoucherCode] = useState<string>("");
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => setToastMessage(null), 2800);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  const refreshCart = useCallback(
    (codeOverride?: string) => {
      const activeCode = codeOverride !== undefined ? codeOverride : voucherCode;
      setCart(CartController.getSummary(activeCode));
    },
    [voucherCode]
  );

  useEffect(() => {
    setCart(CartController.getSummary(""));
  }, []);

  const openDrawer = useCallback(() => setIsDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setIsDrawerOpen(false), []);

  const addToCart = useCallback(
    (productId: string, variantId: string, quantity = 1, openAfter = false) => {
      const updated = CartController.addToCart(productId, variantId, quantity, voucherCode);
      setCart(updated);
      if (openAfter) {
        setIsDrawerOpen(true);
      } else {
        showToast("Đã thêm sản phẩm vào giỏ hàng!");
      }
    },
    [voucherCode, showToast]
  );

  const updateQuantity = useCallback(
    (productId: string, variantId: string, quantity: number) => {
      const updated = CartController.updateItemQuantity(
        productId,
        variantId,
        quantity,
        voucherCode
      );
      setCart(updated);
    },
    [voucherCode]
  );

  const removeItem = useCallback(
    (productId: string, variantId: string) => {
      const updated = CartController.removeFromCart(productId, variantId, voucherCode);
      setCart(updated);
    },
    [voucherCode]
  );

  const applyVoucher = useCallback((code: string) => {
    const clean = code.trim().toUpperCase();
    setVoucherCode(clean);
    const updated = CartController.getSummary(clean);
    setCart(updated);
  }, []);

  const clearVoucher = useCallback(() => {
    setVoucherCode("");
    setCart(CartController.getSummary(""));
  }, []);

  return (
    <CartContext.Provider
      value={{
        cart,
        voucherCode,
        isDrawerOpen,
        toastMessage,
        openDrawer,
        closeDrawer,
        addToCart,
        updateQuantity,
        removeItem,
        applyVoucher,
        clearVoucher,
        refreshCart: () => refreshCart(),
        showToast,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within CartProvider");
  }
  return ctx;
}
