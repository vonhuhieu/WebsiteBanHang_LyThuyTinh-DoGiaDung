"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  CheckCircle2,
  ChevronRight,
  Minus,
  PackageCheck,
  Plus,
  RefreshCw,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
  Zap,
} from "lucide-react";
import { ProductDetailBundle } from "@/backend/services/ProductService";
import { useCart } from "@/frontend/components/dungchung/CartContext";
import { ProductCard } from "@/frontend/components/dungchung/ProductCard";
import { formatVND } from "@/frontend/components/dungchung/formatters";

interface ProductDetailViewProps {
  bundle: ProductDetailBundle;
}

export function ProductDetailView({ bundle }: ProductDetailViewProps) {
  const router = useRouter();
  const { addToCart } = useCart();
  const { product, reviews, relatedProducts } = bundle;

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedVariantId, setSelectedVariantId] = useState(product.variants[0].id);
  const [quantity, setQuantity] = useState(1);

  const selectedVariant =
    product.variants.find((v) => v.id === selectedVariantId) ?? product.variants[0];

  const discountPercent =
    selectedVariant.originalPrice > selectedVariant.price
      ? Math.round(
          ((selectedVariant.originalPrice - selectedVariant.price) /
            selectedVariant.originalPrice) *
            100
        )
      : 0;

  const handleBuyNow = () => {
    addToCart(product.id, selectedVariant.id, quantity, false);
    router.push("/thanh-toan/");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-16">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-1.5 text-xs text-stone-500 flex-wrap">
        <Link href="/" className="hover:text-[#1F4E46]">
          Trang chủ
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <Link href="/san-pham/" className="hover:text-[#1F4E46]">
          Sản phẩm
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-stone-800 font-medium line-clamp-1">{product.name}</span>
      </nav>

      {/* Main Product Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left: Gallery */}
        <div className="lg:col-span-6 space-y-3">
          <div className="aspect-square rounded-3xl overflow-hidden bg-white border border-stone-200/80 shadow-xs">
            <img
              src={product.images[activeImageIndex]}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>
          {product.images.length > 1 && (
            <div className="flex gap-3">
              {product.images.map((img, idx) => (
                <button
                  key={img + idx}
                  type="button"
                  onClick={() => setActiveImageIndex(idx)}
                  className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                    idx === activeImageIndex
                      ? "border-[#1F4E46] shadow-sm"
                      : "border-transparent opacity-70 hover:opacity-100"
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: Info & Purchase Controls */}
        <div className="lg:col-span-6 space-y-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2.5 py-0.5 rounded-full bg-[#1F4E46]/10 text-[#1F4E46] text-xs font-semibold">
                {product.categoryName}
              </span>
              {product.tag && (
                <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 text-xs font-semibold">
                  {product.tag}
                </span>
              )}
            </div>
            <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-stone-900 leading-snug">
              {product.name}
            </h1>
            <div className="flex items-center gap-4 mt-2.5 text-xs sm:text-sm text-stone-600">
              <span className="flex items-center gap-1 font-medium text-amber-600">
                <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                {product.rating.toFixed(1)} ({product.reviewCount} đánh giá)
              </span>
              <span>•</span>
              <span>Đã bán {product.soldCount.toLocaleString("vi-VN")}</span>
              <span>•</span>
              <span className="text-emerald-700 font-medium">Còn hàng</span>
            </div>
          </div>

          {/* Price Box */}
          <div className="bg-white rounded-2xl p-4 border border-stone-200/80 flex items-baseline gap-3">
            <span className="text-3xl font-bold text-[#1F4E46]">
              {formatVND(selectedVariant.price)}
            </span>
            {selectedVariant.originalPrice > selectedVariant.price && (
              <>
                <span className="text-base text-stone-400 line-through">
                  {formatVND(selectedVariant.originalPrice)}
                </span>
                <span className="px-2 py-0.5 rounded-md bg-rose-100 text-rose-700 text-xs font-bold">
                  Tiết kiệm {discountPercent}%
                </span>
              </>
            )}
          </div>

          {/* Variant Selector */}
          <div className="space-y-2.5">
            <p className="text-sm font-semibold text-stone-800">
              Chọn quy cách (Mua theo bộ giá ưu đãi hơn):
            </p>
            <div className="grid grid-cols-1 gap-2.5">
              {product.variants.map((variant) => {
                const active = variant.id === selectedVariant.id;
                return (
                  <button
                    key={variant.id}
                    type="button"
                    onClick={() => setSelectedVariantId(variant.id)}
                    className={`w-full text-left px-4 py-3 rounded-xl border-2 transition-all flex items-center justify-between gap-3 cursor-pointer ${
                      active
                        ? "border-[#1F4E46] bg-[#1F4E46]/5"
                        : "border-stone-200 bg-white hover:border-stone-300"
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-sm font-semibold text-stone-900">
                          {variant.label}
                        </span>
                        {variant.badge && (
                          <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 text-[11px] font-semibold">
                            {variant.badge}
                          </span>
                        )}
                      </div>
                      <span className="text-xs text-stone-500">Mã SKU: {variant.sku}</span>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="block text-sm font-bold text-[#1F4E46]">
                        {formatVND(variant.price)}
                      </span>
                      {variant.originalPrice > variant.price && (
                        <span className="text-xs text-stone-400 line-through">
                          {formatVND(variant.originalPrice)}
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quantity + CTA */}
          <div className="flex flex-col sm:flex-row gap-3 pt-1">
            <div className="inline-flex items-center justify-between sm:justify-center rounded-xl border border-stone-300 bg-white px-2">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="p-2.5 text-stone-700 hover:text-[#1F4E46] cursor-pointer"
                aria-label="Giảm số lượng"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-10 text-center font-semibold text-sm">{quantity}</span>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(99, q + 1))}
                className="p-2.5 text-stone-700 hover:text-[#1F4E46] cursor-pointer"
                aria-label="Tăng số lượng"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => addToCart(product.id, selectedVariant.id, quantity, true)}
              className="flex-1 py-3.5 px-5 rounded-xl border-2 border-[#1F4E46] text-[#1F4E46] font-semibold text-sm hover:bg-[#1F4E46]/5 transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Thêm vào giỏ</span>
            </button>

            <button
              type="button"
              onClick={handleBuyNow}
              className="flex-1 py-3.5 px-5 rounded-xl bg-[#1F4E46] text-white font-semibold text-sm hover:bg-[#173C36] transition-colors flex items-center justify-center gap-2 shadow-sm cursor-pointer"
            >
              <Zap className="w-4 h-4 text-amber-300" />
              <span>Mua ngay</span>
            </button>
          </div>

          {/* Fragile-safe Trust Box */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-[#F4EFE7] rounded-2xl p-4 text-xs text-stone-700">
            <div className="flex items-start gap-2">
              <PackageCheck className="w-4 h-4 text-[#1F4E46] shrink-0 mt-0.5" />
              <span>Đóng gói xốp hơi 3 lớp chuyên dụng hàng thủy tinh</span>
            </div>
            <div className="flex items-start gap-2">
              <RefreshCw className="w-4 h-4 text-[#1F4E46] shrink-0 mt-0.5" />
              <span>Đổi mới 1-1 miễn phí trong 48h nếu phát hiện bể vỡ</span>
            </div>
            <div className="flex items-start gap-2">
              <ShieldCheck className="w-4 h-4 text-[#1F4E46] shrink-0 mt-0.5" />
              <span>Mở hộp đồng kiểm cùng shipper trước khi thanh toán</span>
            </div>
            <div className="flex items-start gap-2">
              <Truck className="w-4 h-4 text-[#1F4E46] shrink-0 mt-0.5" />
              <span>Freeship đơn từ 299k • Nhập mã GIAM10 giảm thêm 10%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Description & Specs */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6 border-t border-stone-200">
        <div className="lg:col-span-7 space-y-5">
          <h2 className="font-serif text-2xl font-semibold text-stone-900">
            Điểm Nổi Bật Của Sản Phẩm
          </h2>
          <p className="text-stone-600 leading-relaxed text-sm sm:text-base">
            {product.description}
          </p>
          <ul className="space-y-2.5">
            {product.highlights.map((hl) => (
              <li key={hl} className="flex items-start gap-2.5 text-sm text-stone-700">
                <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                <span>{hl}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-5">
          <div className="bg-white rounded-2xl border border-stone-200/80 p-6">
            <h3 className="font-semibold text-stone-900 mb-4">Thông số kỹ thuật</h3>
            <dl className="divide-y divide-stone-100 text-sm">
              {product.specs.map((spec) => (
                <div key={spec.label} className="py-2.5 flex justify-between gap-4">
                  <dt className="text-stone-500">{spec.label}</dt>
                  <dd className="font-medium text-stone-900 text-right">{spec.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      {/* Reviews */}
      <div className="space-y-6 pt-6 border-t border-stone-200">
        <h2 className="font-serif text-2xl font-semibold text-stone-900">
          Đánh Giá Từ Khách Hàng Đã Mua ({reviews.length})
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {reviews.map((rev) => (
            <div
              key={rev.id}
              className="bg-white rounded-2xl p-5 border border-stone-200/80 space-y-3"
            >
              <div className="flex items-center justify-between">
                <div className="flex gap-0.5">
                  {Array.from({ length: rev.rating }).map((_, idx) => (
                    <Star key={idx} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <span className="text-xs text-stone-400">{rev.createdAt}</span>
              </div>
              <p className="text-sm text-stone-700 leading-relaxed">{rev.comment}</p>
              <div className="text-xs pt-2 border-t border-stone-100">
                <p className="font-semibold text-stone-900">
                  {rev.authorName} • <span className="font-normal text-stone-500">{rev.authorLocation}</span>
                </p>
                <p className="text-emerald-700 mt-0.5">Đã mua: {rev.purchasedVariant}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Related Products */}
      <div className="space-y-6 pt-6 border-t border-stone-200">
        <h2 className="font-serif text-2xl font-semibold text-stone-900">
          Có Thể Bạn Cũng Thích
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {relatedProducts.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </div>
    </div>
  );
}
