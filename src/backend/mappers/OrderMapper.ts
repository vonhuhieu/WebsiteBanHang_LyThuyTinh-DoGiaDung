import { Order, OrderStatus, PaymentMethod } from "@/backend/entities/Order";

export interface OrderStatusMeta {
  label: string;
  description: string;
  colorClass: string;
  stepIndex: number;
}

export interface OrderSummaryDTO {
  orderCode: string;
  customerName: string;
  customerPhone: string;
  fullAddress: string;
  itemCount: number;
  totalAmount: number;
  paymentMethodLabel: string;
  status: OrderStatus;
  statusMeta: OrderStatusMeta;
  createdAt: string;
  order: Order;
}

const STATUS_MAP: Record<OrderStatus, OrderStatusMeta> = {
  CHO_XAC_NHAN: {
    label: "Chờ xác nhận",
    description: "An Nhiên đã tiếp nhận đơn và đang kiểm tra tồn kho.",
    colorClass: "bg-amber-50 text-amber-800 border-amber-200",
    stepIndex: 0,
  },
  DANG_DONG_GOI: {
    label: "Đang đóng gói chống vỡ",
    description: "Sản phẩm đang được bọc xốp hơi 3 lớp & kiểm định trước khi giao.",
    colorClass: "bg-sky-50 text-sky-800 border-sky-200",
    stepIndex: 1,
  },
  DANG_GIAO: {
    label: "Đang giao hàng",
    description: "Đơn vị vận chuyển đang giao đến bạn. Được kiểm hàng trước khi thanh toán.",
    colorClass: "bg-indigo-50 text-indigo-800 border-indigo-200",
    stepIndex: 2,
  },
  HOAN_THANH: {
    label: "Giao thành công",
    description: "Đơn hàng đã hoàn tất. Cảm ơn bạn đã tin yêu An Nhiên!",
    colorClass: "bg-emerald-50 text-emerald-800 border-emerald-200",
    stepIndex: 3,
  },
  DA_HUY: {
    label: "Đã hủy",
    description: "Đơn hàng đã được hủy theo yêu cầu.",
    colorClass: "bg-rose-50 text-rose-800 border-rose-200",
    stepIndex: -1,
  },
};

const PAYMENT_LABEL: Record<PaymentMethod, string> = {
  COD: "Thanh toán khi nhận hàng (COD – Được kiểm hàng)",
  VIETQR: "Chuyển khoản nhanh VietQR",
};

export class OrderMapper {
  static getStatusMeta(status: OrderStatus): OrderStatusMeta {
    return STATUS_MAP[status];
  }

  static getPaymentLabel(method: PaymentMethod): string {
    return PAYMENT_LABEL[method];
  }

  static toSummaryDTO(order: Order): OrderSummaryDTO {
    const itemCount = order.items.reduce((sum, item) => sum + item.quantity, 0);
    return {
      orderCode: order.orderCode,
      customerName: order.customer.fullName,
      customerPhone: order.customer.phone,
      fullAddress: [
        order.customer.address,
        order.customer.wardOrDistrict,
        order.customer.province,
      ]
        .filter(Boolean)
        .join(", "),
      itemCount,
      totalAmount: order.totalAmount,
      paymentMethodLabel: PAYMENT_LABEL[order.paymentMethod],
      status: order.status,
      statusMeta: STATUS_MAP[order.status],
      createdAt: order.createdAt,
      order,
    };
  }
}
