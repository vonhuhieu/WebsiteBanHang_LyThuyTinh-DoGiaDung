import { CartItem } from "@/backend/entities/CartItem";

export type PaymentMethod = "COD" | "VIETQR";

export type OrderStatus =
  | "CHO_XAC_NHAN"
  | "DANG_DONG_GOI"
  | "DANG_GIAO"
  | "HOAN_THANH"
  | "DA_HUY";

export interface CustomerInfo {
  fullName: string;
  phone: string;
  address: string;
  wardOrDistrict: string;
  province: string;
  note?: string;
}

export interface Order {
  orderCode: string;
  customer: CustomerInfo;
  items: CartItem[];
  subtotal: number;
  shippingFee: number;
  discountAmount: number;
  voucherCode?: string;
  totalAmount: number;
  paymentMethod: PaymentMethod;
  status: OrderStatus;
  createdAt: string;
}
