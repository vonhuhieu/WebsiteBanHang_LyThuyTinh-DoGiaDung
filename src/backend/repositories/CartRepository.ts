import { CartItem } from "@/backend/entities/CartItem";

const CART_STORAGE_KEY = "annhien_cart_v1";

export class CartRepository {
  getItems(): CartItem[] {
    if (typeof window === "undefined") return [];
    try {
      const raw = window.localStorage.getItem(CART_STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  saveItems(items: CartItem[]): void {
    if (typeof window === "undefined") return;
    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  }

  clear(): void {
    if (typeof window === "undefined") return;
    window.localStorage.removeItem(CART_STORAGE_KEY);
  }
}
