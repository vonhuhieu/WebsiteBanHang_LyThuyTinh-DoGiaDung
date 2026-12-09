import { CustomerInfo, Order, OrderStatus, PaymentMethod } from "@/backend/entities/Order";
import { OrderMapper, OrderSummaryDTO } from "@/backend/mappers/OrderMapper";
import { OrderRepository } from "@/backend/repositories/OrderRepository";
import { CartService } from "@/backend/services/CartService";

export interface PlaceOrderInput {
  customer: CustomerInfo;
  paymentMethod: PaymentMethod;
  voucherCode?: string;
}

export interface PlaceOrderResult {
  success: boolean;
  error?: string;
  order?: OrderSummaryDTO;
}

export interface AdminDashboardStats {
  totalOrders: number;
  totalRevenue: number;
  pendingOrders: number;
  completedOrders: number;
}

export class OrderService {
  constructor(
    private readonly orderRepo = new OrderRepository(),
    private readonly cartService = new CartService()
  ) {}

  placeOrder(input: PlaceOrderInput): PlaceOrderResult {
    const cart = this.cartService.getCartSummary(input.voucherCode);
    if (cart.items.length === 0) {
      return { success: false, error: "Giỏ hàng đang trống. Vui lòng chọn sản phẩm trước khi đặt." };
    }

    const { fullName, phone, address, province } = input.customer;
    if (!fullName || fullName.trim().length < 2) {
      return { success: false, error: "Vui lòng nhập họ và tên người nhận (tối thiểu 2 ký tự)." };
    }

    const cleanPhone = phone.replace(/[\s.-]/g, "");
    if (!/^(0|\+84)[3|5|7|8|9][0-9]{8}$/.test(cleanPhone)) {
      return {
        success: false,
        error: "Số điện thoại Việt Nam chưa hợp lệ (VD: 0908123456).",
      };
    }

    if (!address || address.trim().length < 5) {
      return { success: false, error: "Vui lòng nhập địa chỉ nhận hàng chi tiết." };
    }

    if (!province || province.trim().length < 2) {
      return { success: false, error: "Vui lòng chọn Tỉnh / Thành phố." };
    }

    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const orderCode = `AN-2026${randomSuffix}`;

    const newOrder: Order = {
      orderCode,
      customer: {
        ...input.customer,
        fullName: fullName.trim(),
        phone: cleanPhone,
        address: address.trim(),
      },
      items: cart.items,
      subtotal: cart.subtotal,
      shippingFee: cart.shippingFee,
      discountAmount: cart.discountAmount,
      voucherCode: cart.appliedVoucher?.code,
      totalAmount: cart.totalAmount,
      paymentMethod: input.paymentMethod,
      status: "CHO_XAC_NHAN",
      createdAt: new Date().toISOString(),
    };

    const saved = this.orderRepo.save(newOrder);
    this.cartService.clearCart();

    return {
      success: true,
      order: OrderMapper.toSummaryDTO(saved),
    };
  }

  trackOrders(keyword: string): OrderSummaryDTO[] {
    return this.orderRepo.findByCodeOrPhone(keyword).map(OrderMapper.toSummaryDTO);
  }

  getAllOrdersForAdmin(): {
    orders: OrderSummaryDTO[];
    stats: AdminDashboardStats;
  } {
    const raw = this.orderRepo.findAll();
    const orders = raw.map(OrderMapper.toSummaryDTO);
    const activeOrders = raw.filter((o) => o.status !== "DA_HUY");

    const stats: AdminDashboardStats = {
      totalOrders: raw.length,
      totalRevenue: activeOrders.reduce((sum, o) => sum + o.totalAmount, 0),
      pendingOrders: raw.filter(
        (o) => o.status === "CHO_XAC_NHAN" || o.status === "DANG_DONG_GOI"
      ).length,
      completedOrders: raw.filter((o) => o.status === "HOAN_THANH").length,
    };

    return { orders, stats };
  }

  updateOrderStatus(orderCode: string, status: OrderStatus): OrderSummaryDTO | null {
    const updated = this.orderRepo.updateStatus(orderCode, status);
    return updated ? OrderMapper.toSummaryDTO(updated) : null;
  }
}
