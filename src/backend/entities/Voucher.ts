export type VoucherType = "PERCENT" | "FIXED" | "FREESHIP";

export interface Voucher {
  code: string;
  title: string;
  description: string;
  type: VoucherType;
  value: number; // percent (0-100) or VND amount
  minOrderAmount: number;
  maxDiscountAmount?: number;
  isActive: boolean;
}
