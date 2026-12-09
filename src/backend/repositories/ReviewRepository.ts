import { Review } from "@/backend/entities/Review";

const REVIEWS_SEED: Review[] = [
  {
    id: "rev-01",
    productId: "prod-ly-soc-doc",
    authorName: "Chị Minh Thư",
    authorLocation: "TP. Hồ Chí Minh",
    rating: 5,
    comment:
      "Thủy tinh trong veo, cầm chắc tay lắm luôn. Mình ngại mua đồ dễ vỡ online mà shop bọc 3 lớp xốp hơi kỹ kinh khủng, mở ra kiểm hàng nguyên vẹn mới thanh toán nên cực kỳ yên tâm!",
    purchasedVariant: "Bộ 6 cái (Tiết kiệm 18%)",
    verifiedPurchase: true,
    createdAt: "2026-12-02",
  },
  {
    id: "rev-02",
    productId: "prod-ly-soc-doc",
    authorName: "Anh Hoàng Nam",
    authorLocation: "Hà Nội",
    rating: 5,
    comment:
      "Pha cà phê sữa đá với trà đào nhìn đẹp như ngoài quán. Đặt thẳng trên web giá rẻ hơn mua sàn lại còn được tặng lót ly gỗ nữa.",
    purchasedVariant: "Bộ 4 cái (Tiết kiệm 12%)",
    verifiedPurchase: true,
    createdAt: "2026-11-28",
  },
  {
    id: "rev-03",
    productId: "prod-ly-2-lop",
    authorName: "Chị Ngọc Hà",
    authorLocation: "Đà Nẵng",
    rating: 5,
    comment:
      "Ly 2 lớp pha cà phê nóng không bị bỏng tay, pha nước đá thì không đổ mồ hôi ướt bàn làm việc. Đáng tiền lắm!",
    purchasedVariant: "Bộ 2 cái (Ưu đãi cặp đôi)",
    verifiedPurchase: true,
    createdAt: "2026-12-05",
  },
  {
    id: "rev-04",
    productId: "prod-binh-tra-thuy-tinh",
    authorName: "Cô Lan Phương",
    authorLocation: "Cần Thơ",
    rating: 5,
    comment:
      "Bình rót nước sôi trực tiếp không nứt vỡ, lõi lọc inox rất mịn nên pha trà hoa cúc cực trong. Nắp tre kín và nhìn sang cả bàn tiếp khách.",
    purchasedVariant: "Bình 1000ml + 4 chén nhỏ",
    verifiedPurchase: true,
    createdAt: "2026-12-01",
  },
  {
    id: "rev-05",
    productId: "prod-hu-thuc-pham-nap-go",
    authorName: "Chị Thanh Trúc",
    authorLocation: "Bình Dương",
    rating: 5,
    comment:
      "Ron silicon ở nắp gỗ hít cực chặt, để cà phê hạt với yến mạch cả tháng vẫn thơm giòn. Xếp lên kệ bếp nhìn gọn gàng hẳn.",
    purchasedVariant: "Combo 3 hũ (500ml – 800ml – 1200ml)",
    verifiedPurchase: true,
    createdAt: "2026-12-04",
  },
  {
    id: "rev-06",
    productId: "prod-combo-tiep-khach",
    authorName: "Anh Quốc Bảo",
    authorLocation: "Hải Phòng",
    rating: 5,
    comment:
      "Mua làm quà tân gia bạn thân, shop đóng hộp kraft thắt nơ cực lịch sự. Giao nhanh 2 ngày tới nơi không một vết xước.",
    purchasedVariant: "Full Set Bình Carafe + 6 Ly Sọc",
    verifiedPurchase: true,
    createdAt: "2026-12-06",
  },
];

export class ReviewRepository {
  findAll(): Review[] {
    return REVIEWS_SEED;
  }

  findByProductId(productId: string): Review[] {
    const matched = REVIEWS_SEED.filter((r) => r.productId === productId);
    return matched.length > 0 ? matched : REVIEWS_SEED.slice(0, 3);
  }
}
