"use client";

import React from "react";
import Link from "next/link";
import { ShoppingBag, Star } from "lucide-react";
import { ProductCardDTO } from "@/backend/mappers/ProductMapper";
import { useCart } from "@/frontend/components/dungchung/CartContext";
import { formatVND } from "@/frontend/components/dungchung/formatters";

interface ProductCardProps {
  product: ProductCardDTO;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();

  return (
    <div className="group bg-white rounded-2xl border border-stone-200/80 overflow-hidden shadow-xs hover:shadow-md hover:border-stone-300 transition-all duration-300 flex flex-col">
      {/* Image */}
      <Link
        href={`/san-pham/${product.slug}/`}
        className="relative aspect-square overflow-hidden bg-[#F5F2EC] block"
      >
        <img
          src={product.thumbnail}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {product.tag && (
            <span className="px-2.5 py-1 rounded-full bg-[#1F4E46] text-white text-[11px] font-medium shadow-sm">
              {product.tag}
            </span>
          )}
          {product.discountPercent > 0 && (
            <span className="w-fit px-2.5 py-0.5 rounded-full bg-amber-500 text-white text-[11px] font-semibold">
              -{product.discountPercent}%
            </span>
          )}
        </div>
      </Link>

      {/* Content */}
      <div className="p-4 flex-1 flex flex-col">
        <div className="flex items-center justify-between gap-2 text-xs text-stone-500 mb-1.5">
          <span className="truncate">{product.categoryName}</span>
          <span className="flex items-center gap-1 text-amber-600 font-medium shrink-0">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            {product.rating.toFixed(1)}
          </span>
        </div>

        <Link
          href={`/san-pham/${product.slug}/`}
          className="font-semibold text-stone-900 text-sm sm:text-[15px] leading-snug line-clamp-2 group-hover:text-[#1F4E46] transition-colors mb-1.5"
        >
          {product.name}
        </Link>

        <p className="text-xs text-stone-500 line-clamp-2 mb-3">
          {product.shortDescription}
        </p>

        <div className="mt-auto pt-2 border-t border-stone-100">
          <div className="flex items-baseline justify-between gap-2 mb-3">
            <div>
              <span className="text-base font-bold text-[#1F4E46]">
                {formatVND(product.minPrice)}
              </span>
              {product.originalPrice > product.minPrice && (
                <span className="ml-2 text-xs text-stone-400 line-through">
                  {formatVND(product.originalPrice)}
                </span>
              )}
            </div>
            <span className="text-[11px] text-stone-400">
              Đã bán {product.soldCount.toLocaleString("vi-VN")}
            </span>
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={() =>
                addToCart(product.id, product.defaultVariant.id, 1, false)
              }
              className="flex-1 flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-[#1F4E46] text-white text-xs sm:text-sm font-medium hover:bg-[#173C36] transition-colors cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Thêm vào giỏ</span>
            </button>
            <Link
              href={`/san-pham/${product.slug}/`}
              className="px-3 py-2.5 rounded-xl border border-stone-200 text-stone-700 text-xs font-medium hover:bg-stone-50 transition-colors flex items-center"
            >
              Chọn bộ
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
