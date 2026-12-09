import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Gift,
  PackageCheck,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Star,
  Truck,
} from "lucide-react";
import { ProductController } from "@/backend/controllers/ProductController";
import { ProductCard } from "@/frontend/components/dungchung/ProductCard";

const TRUST_ITEMS = [
  {
    icon: PackageCheck,
    title: "Đóng gói chống vỡ 3 lớp",
    desc: "Xốp hơi định hình + thùng carton 5 lớp chuyên dụng cho thủy tinh.",
  },
  {
    icon: RefreshCw,
    title: "Đổi mới 1-1 trong 48h",
    desc: "Bể vỡ trong quá trình vận chuyển? Gửi ảnh Zalo, đền mới 100% miễn phí.",
  },
  {
    icon: ShieldCheck,
    title: "Đồng kiểm khi nhận hàng",
    desc: "Mở hộp kiểm tra từng chiếc ly nguyên vẹn rồi mới thanh toán COD.",
  },
  {
    icon: Truck,
    title: "Freeship đơn từ 299k",
    desc: "Giao nhanh 1-2 ngày nội thành, 2-4 ngày toàn quốc có mã vận đơn.",
  },
];

export function HomeView() {
  const categories = ProductController.listCategories();
  const { bestSellers, combos, featuredReviews } = ProductController.getHomeData();

  return (
    <div className="space-y-16 sm:space-y-20">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-[#F4EFE7] border-b border-stone-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 border border-stone-200 text-xs font-medium text-[#1F4E46] shadow-xs">
              <Sparkles className="w-3.5 h-3.5 text-[#B87333]" />
              <span>Ưu đãi đặt trực tiếp website: Giảm thêm 10% mã GIAM10</span>
            </div>

            <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-stone-900 leading-[1.16] tracking-tight">
              Ly Thủy Tinh &amp; Đồ Gia Dụng Cho Không Gian Sống{" "}
              <span className="text-[#1F4E46]">An Nhiên</span>
            </h1>

            <p className="text-stone-600 text-base sm:text-lg leading-relaxed max-w-xl">
              Thủy tinh Borosilicate trong suốt, chịu nhiệt đến 150°C kết hợp thiết kế tối giản tinh tế.
              Đặt hàng trực tiếp nhanh gọn – đồng kiểm nguyên vẹn trước khi thanh toán.
            </p>

            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                href="/san-pham/"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#1F4E46] text-white font-semibold text-sm hover:bg-[#173C36] transition-all shadow-sm"
              >
                <span>Khám phá sản phẩm</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/san-pham/?combo=1"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white text-stone-800 border border-stone-300 font-semibold text-sm hover:border-[#1F4E46] hover:text-[#1F4E46] transition-all"
              >
                <Gift className="w-4 h-4 text-[#B87333]" />
                <span>Xem Combo Tiết Kiệm</span>
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-5 pt-2 text-xs sm:text-sm text-stone-600">
              <span className="flex items-center gap-1.5">
                <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                <strong className="text-stone-900">4.9/5</strong> từ 1.200+ đơn thành công
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                <span>Không cần tạo tài khoản để đặt hàng</span>
              </span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative rounded-3xl overflow-hidden shadow-xl border-4 border-white aspect-[16/11] bg-stone-200">
              <img
                src="/images/hero-glassware.jpg"
                alt="Bộ sưu tập ly thủy tinh và bình trà An Nhiên Glass & Home"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-4 left-4 right-4 sm:right-auto bg-white/95 backdrop-blur-sm rounded-2xl px-4 py-3 shadow-md border border-stone-100 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-[#1F4E46] flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div className="text-xs">
                  <p className="font-semibold text-stone-900">Bảo hiểm bể vỡ 100%</p>
                  <p className="text-stone-500">Bọc xốp 3 lớp – Kiểm hàng mới trả tiền</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST BAR */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {TRUST_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="bg-white rounded-2xl p-5 border border-stone-200/80 flex items-start gap-3.5 shadow-xs"
              >
                <div className="w-10 h-10 rounded-xl bg-[#1F4E46]/10 text-[#1F4E46] flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-stone-900 text-sm mb-1">{item.title}</h3>
                  <p className="text-xs text-stone-500 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#B87333] font-semibold mb-1.5">
              Danh mục nổi bật
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-stone-900">
              Chọn Theo Không Gian Của Bạn
            </h2>
          </div>
          <Link
            href="/san-pham/"
            className="hidden sm:inline-flex items-center gap-1.5 text-sm font-semibold text-[#1F4E46] hover:underline"
          >
            Xem tất cả <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              href={`/san-pham/?category=${cat.slug}`}
              className="group bg-white rounded-2xl border border-stone-200/80 overflow-hidden hover:border-[#1F4E46]/40 hover:shadow-md transition-all"
            >
              <div className="aspect-square overflow-hidden bg-stone-100">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
              </div>
              <div className="p-3.5">
                <h3 className="font-semibold text-stone-900 text-sm group-hover:text-[#1F4E46] transition-colors line-clamp-1">
                  {cat.name}
                </h3>
                <p className="text-xs text-stone-500 mt-0.5 line-clamp-2">
                  {cat.shortDescription}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* BEST SELLERS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#B87333] font-semibold mb-1.5">
              Được yêu thích nhất
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-stone-900">
              Sản Phẩm Bán Chạy Tại An Nhiên
            </h2>
          </div>
          <Link
            href="/san-pham/"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1F4E46] hover:underline shrink-0"
          >
            Xem thêm <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {bestSellers.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* COMBO & GIFT SETS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#1F4E46] rounded-3xl p-6 sm:p-10 text-white">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div className="max-w-xl">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-amber-200 text-xs font-medium mb-3">
                <Gift className="w-3.5 h-3.5" />
                Tiết kiệm đến 24% + Freeship tự động
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold">
                Combo Đồng Bộ &amp; Hộp Quà Tân Gia
              </h2>
              <p className="text-stone-200 text-sm mt-2">
                Mua theo bộ đồng bộ giúp bàn tiếp khách và góc bếp hài hòa hơn, tiết kiệm hơn mua lẻ và được miễn phí gói quà kèm thiệp.
              </p>
            </div>
            <Link
              href="/san-pham/?combo=1"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-amber-400 text-stone-950 font-semibold text-sm hover:bg-amber-300 transition-colors w-fit"
            >
              Xem tất cả Combo <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {combos.map((combo) => (
              <div
                key={combo.id}
                className="bg-white text-stone-900 rounded-2xl overflow-hidden grid grid-cols-1 sm:grid-cols-12 shadow-lg"
              >
                <Link
                  href={`/san-pham/${combo.slug}/`}
                  className="sm:col-span-5 aspect-square sm:aspect-auto bg-stone-100 overflow-hidden block"
                >
                  <img
                    src={combo.thumbnail}
                    alt={combo.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </Link>
                <div className="sm:col-span-7 p-5 flex flex-col justify-between">
                  <div>
                    <span className="inline-block px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 text-xs font-semibold mb-2">
                      {combo.tag}
                    </span>
                    <Link
                      href={`/san-pham/${combo.slug}/`}
                      className="block font-semibold text-base text-stone-900 hover:text-[#1F4E46] leading-snug mb-2"
                    >
                      {combo.name}
                    </Link>
                    <p className="text-xs text-stone-500 line-clamp-3">
                      {combo.shortDescription}
                    </p>
                  </div>
                  <div className="pt-4 mt-4 border-t border-stone-100 flex items-center justify-between gap-2">
                    <div>
                      <span className="text-lg font-bold text-[#1F4E46]">
                        {combo.minPrice.toLocaleString("vi-VN")}đ
                      </span>
                      <span className="block text-xs text-stone-400 line-through">
                        {combo.originalPrice.toLocaleString("vi-VN")}đ
                      </span>
                    </div>
                    <Link
                      href={`/san-pham/${combo.slug}/`}
                      className="px-4 py-2 rounded-xl bg-[#1F4E46] text-white text-xs font-semibold hover:bg-[#173C36]"
                    >
                      Chọn Combo
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* VERIFIED REVIEWS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-xs uppercase tracking-[0.2em] text-[#B87333] font-semibold mb-1.5">
            Khách hàng nói gì?
          </p>
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-stone-900">
            An Tâm Mua Sắm Hàng Dễ Vỡ Ngoài Sàn
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {featuredReviews.map((review) => (
            <div
              key={review.id}
              className="bg-white rounded-2xl p-5 border border-stone-200/80 flex flex-col justify-between shadow-xs"
            >
              <div>
                <div className="flex items-center gap-0.5 mb-3">
                  {Array.from({ length: review.rating }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="w-4 h-4 fill-amber-400 text-amber-400"
                    />
                  ))}
                </div>
                <p className="text-sm text-stone-700 leading-relaxed mb-4">
                  &ldquo;{review.comment}&rdquo;
                </p>
              </div>
              <div className="pt-3 border-t border-stone-100 text-xs">
                <p className="font-semibold text-stone-900">
                  {review.authorName}{" "}
                  <span className="font-normal text-stone-400">
                    • {review.authorLocation}
                  </span>
                </p>
                <p className="text-emerald-700 mt-0.5 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Đã mua: {review.purchasedVariant}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
