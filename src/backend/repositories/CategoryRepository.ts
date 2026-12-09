import { Category } from "@/backend/entities/Category";

const CATEGORIES_SEED: Category[] = [
  {
    id: "cat-ly-thuy-tinh",
    slug: "ly-thuy-tinh",
    name: "Ly Thủy Tinh Cao Cấp",
    shortDescription: "Ly sọc dọc, ly 2 lớp cách nhiệt, ly pha lê không chì",
    image: "/images/ly-soc-doc.jpg",
  },
  {
    id: "cat-binh-tra-nuoc",
    slug: "binh-tra-va-binh-nuoc",
    name: "Bình Trà & Bình Nước",
    shortDescription: "Bình thủy tinh borosilicate chịu nhiệt đến 150°C",
    image: "/images/binh-tra-thuy-tinh.jpg",
  },
  {
    id: "cat-hu-thuc-pham",
    slug: "hu-dung-thuc-pham",
    name: "Hũ Đựng Thực Phẩm",
    shortDescription: "Hũ nắp gỗ kín khí, giữ trọn hương vị trà, cà phê & ngũ cốc",
    image: "/images/hu-thuc-pham-nap-go.jpg",
  },
  {
    id: "cat-do-gia-dung",
    slug: "do-gia-dung-bep",
    name: "Đồ Gia Dụng Bếp",
    shortDescription: "Bình rót dầu, hũ gia vị thủy tinh và phụ kiện bàn ăn tinh gọn",
    image: "/images/bo-gia-vi-nha-bep.jpg",
  },
  {
    id: "cat-combo-qua-tang",
    slug: "combo-va-qua-tang",
    name: "Combo Tiết Kiệm & Quà Tặng",
    shortDescription: "Set ly bình đồng bộ đóng hộp quà sang trọng, tiết kiệm đến 22%",
    image: "/images/binh-nuoc-carafe.jpg",
  },
];

export class CategoryRepository {
  findAll(): Category[] {
    return CATEGORIES_SEED;
  }

  findById(id: string): Category | undefined {
    return CATEGORIES_SEED.find((c) => c.id === id);
  }

  findBySlug(slug: string): Category | undefined {
    return CATEGORIES_SEED.find((c) => c.slug === slug);
  }
}
