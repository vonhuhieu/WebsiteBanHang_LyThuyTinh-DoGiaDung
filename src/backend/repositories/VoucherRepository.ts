import { Voucher } from "@/backend/entities/Voucher";

const VOUCHERS_SEED: Voucher[] = [
  {
    code: "GIAM10",
    title: "Giảm 10% đơn ngoài sàn",
    description: "Ưu đãi độc quyền khách đặt trực tiếp tại website (tối đa 50.000đ)",
    type: "PERCENT",
    value: 10,
    minOrderAmount: 199000,
    maxDiscountAmount: 50000,
    isActive: true,
  },
  {
    code: "ANNHIEN30",
    title: "Giảm ngay 30.000đ",
    description: "Áp dụng cho đơn hàng từ 399.000đ trở lên",
    type: "FIXED",
    value: 30000,
    minOrderAmount: 399000,
    isActive: true,
  },
  {
    code: "FREESHIP",
    title: "Miễn phí vận chuyển",
    description: "Hỗ trợ phí ship chống vỡ cho mọi đơn hàng từ 150.000đ",
    type: "FREESHIP",
    value: 30000,
    minOrderAmount: 150000,
    isActive: true,
  },
];

export class VoucherRepository {
  findAllActive(): Voucher[] {
    return VOUCHERS_SEED.filter((v) => v.isActive);
  }

  findByCode(code: string): Voucher | undefined {
    const normalized = code.trim().toUpperCase();
    return VOUCHERS_SEED.find((v) => v.code === normalized && v.isActive);
  }
}
