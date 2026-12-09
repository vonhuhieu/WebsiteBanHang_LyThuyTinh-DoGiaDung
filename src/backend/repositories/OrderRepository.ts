import { Order, OrderStatus } from "@/backend/entities/Order";

const ORDERS_STORAGE_KEY = "annhien_orders_v1";

const SEED_ORDERS: Order[] = [
  {
    orderCode: "AN-20260901",
    customer: {
      fullName: "Nguyễn Minh Thư",
      phone: "0908123456",
      address: "128 Nguyễn Đình Chiểu",
      wardOrDistrict: "Phường Võ Thị Sáu, Quận 3",
      province: "TP. Hồ Chí Minh",
      note: "Giao giờ hành chính, gọi trước 15 phút giúp mình nhé.",
    },
    items: [
      {
        productId: "prod-combo-tiep-khach",
        productSlug: "combo-tiep-khach-an-nhien-binh-carafe-va-6-ly-soc",
        productName: "Combo Tiếp Khách An Nhiên (1 Bình Carafe + 6 Ly Sọc Dọc)",
        productImage: "/images/hero-glassware.jpg",
        variantId: "var-cb-6ly",
        variantLabel: "Full Set 1 Bình Carafe + 6 Ly Sọc + 6 Lót ly",
        unitPrice: 429000,
        originalUnitPrice: 565000,
        quantity: 1,
      },
    ],
    subtotal: 429000,
    shippingFee: 0,
    discountAmount: 42900,
    voucherCode: "GIAM10",
    totalAmount: 386100,
    paymentMethod: "VIETQR",
    status: "DANG_GIAO",
    createdAt: "2026-12-08T14:20:00.000Z",
  },
  {
    orderCode: "AN-20260902",
    customer: {
      fullName: "Trần Hoàng Nam",
      phone: "0912345678",
      address: "45 Phố Huế",
      wardOrDistrict: "Quận Hai Bà Trưng",
      province: "Hà Nội",
      note: "Bọc chống vỡ kỹ giúp anh nha shop.",
    },
    items: [
      {
        productId: "prod-ly-soc-doc",
        productSlug: "ly-thuy-tinh-soc-doc-borosilicate-350ml",
        productName: "Ly Thủy Tinh Sọc Dọc Borosilicate Cao Cấp 350ml",
        productImage: "/images/ly-soc-doc.jpg",
        variantId: "var-ly-soc-4",
        variantLabel: "Bộ 4 cái (Tiết kiệm 12%)",
        unitPrice: 209000,
        originalUnitPrice: 300000,
        quantity: 1,
      },
      {
        productId: "prod-ly-2-lop",
        productSlug: "ly-thuy-tinh-2-lop-cach-nhiet-co-quai-300ml",
        productName: "Ly Thủy Tinh 2 Lớp Cách Nhiệt Có Quai 300ml",
        productImage: "/images/ly-2-lop.jpg",
        variantId: "var-ly-2lop-2",
        variantLabel: "Bộ 2 cái (Ưu đãi cặp đôi)",
        unitPrice: 175000,
        originalUnitPrice: 250000,
        quantity: 1,
      },
    ],
    subtotal: 384000,
    shippingFee: 0,
    discountAmount: 0,
    totalAmount: 384000,
    paymentMethod: "COD",
    status: "DANG_DONG_GOI",
    createdAt: "2026-12-09T02:15:00.000Z",
  },
];

export class OrderRepository {
  findAll(): Order[] {
    if (typeof window === "undefined") return SEED_ORDERS;
    try {
      const raw = window.localStorage.getItem(ORDERS_STORAGE_KEY);
      if (!raw) {
        window.localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(SEED_ORDERS));
        return SEED_ORDERS;
      }
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : SEED_ORDERS;
    } catch {
      return SEED_ORDERS;
    }
  }

  save(order: Order): Order {
    const existing = this.findAll();
    const updated = [order, ...existing];
    if (typeof window !== "undefined") {
      window.localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(updated));
    }
    return order;
  }

  findByCodeOrPhone(keyword: string): Order[] {
    const normalized = keyword.trim().toLowerCase();
    if (!normalized) return [];
    return this.findAll().filter(
      (o) =>
        o.orderCode.toLowerCase().includes(normalized) ||
        o.customer.phone.replace(/\s+/g, "").includes(normalized.replace(/\s+/g, ""))
    );
  }

  updateStatus(orderCode: string, status: OrderStatus): Order | undefined {
    const orders = this.findAll();
    let target: Order | undefined;
    const updated = orders.map((o) => {
      if (o.orderCode === orderCode) {
        target = { ...o, status };
        return target;
      }
      return o;
    });
    if (typeof window !== "undefined" && target) {
      window.localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(updated));
    }
    return target;
  }
}
