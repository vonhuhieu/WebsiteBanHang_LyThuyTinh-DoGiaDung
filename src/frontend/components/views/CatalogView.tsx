"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { ProductController } from "@/backend/controllers/ProductController";
import { ProductSortOption } from "@/backend/services/ProductService";
import { ProductCard } from "@/frontend/components/dungchung/ProductCard";

type PriceRangeOption = "all" | "under_150k" | "150k_300k" | "over_300k";

const PRICE_OPTIONS: { value: PriceRangeOption; label: string }[] = [
  { value: "all", label: "Tất cả mức giá" },
  { value: "under_150k", label: "Dưới 150.000đ" },
  { value: "150k_300k", label: "150.000đ – 300.000đ" },
  { value: "over_300k", label: "Trên 300.000đ" },
];

export function CatalogView() {
  const searchParams = useSearchParams();
  const categories = useMemo(() => ProductController.listCategories(), []);

  const [search, setSearch] = useState(searchParams.get("q") ?? "");
  const [categorySlug, setCategorySlug] = useState(searchParams.get("category") ?? "all");
  const [onlyCombos, setOnlyCombos] = useState(searchParams.get("combo") === "1");
  const [priceRange, setPriceRange] = useState<PriceRangeOption>("all");
  const [sort, setSort] = useState<ProductSortOption>("popular");

  useEffect(() => {
    setSearch(searchParams.get("q") ?? "");
    setCategorySlug(searchParams.get("category") ?? "all");
    setOnlyCombos(searchParams.get("combo") === "1");
  }, [searchParams]);

  const products = useMemo(
    () =>
      ProductController.listProducts({
        search,
        categorySlug,
        priceRange,
        sort,
        onlyCombos,
      }),
    [search, categorySlug, priceRange, sort, onlyCombos]
  );

  const resetFilters = () => {
    setSearch("");
    setCategorySlug("all");
    setOnlyCombos(false);
    setPriceRange("all");
    setSort("popular");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-stone-200 pb-6">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-[#B87333] font-semibold mb-1.5">
            Bộ sưu tập An Nhiên
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-stone-900">
            {onlyCombos ? "Combo Tiết Kiệm & Quà Tặng" : "Tất Cả Sản Phẩm"}
          </h1>
          <p className="text-sm text-stone-500 mt-1.5">
            Hiển thị <strong>{products.length}</strong> sản phẩm • Miễn phí vận chuyển cho đơn từ 299.000đ
          </p>
        </div>

        {/* Search Input */}
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Tìm ly thủy tinh, bình trà, hũ gỗ..."
            className="w-full pl-10 pr-9 py-2.5 rounded-full bg-white border border-stone-300 text-sm focus:outline-none focus:border-[#1F4E46]"
          />
          {search && (
            <button
              type="button"
              onClick={() => setSearch("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-700 cursor-pointer"
              aria-label="Xóa từ khóa"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Filters Row */}
      <div className="space-y-4">
        {/* Category Pills */}
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => {
              setCategorySlug("all");
              setOnlyCombos(false);
            }}
            className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
              categorySlug === "all" && !onlyCombos
                ? "bg-[#1F4E46] text-white"
                : "bg-white border border-stone-200 text-stone-700 hover:border-[#1F4E46]"
            }`}
          >
            Tất cả
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => {
                setCategorySlug(cat.slug);
                setOnlyCombos(false);
              }}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                categorySlug === cat.slug && !onlyCombos
                  ? "bg-[#1F4E46] text-white"
                  : "bg-white border border-stone-200 text-stone-700 hover:border-[#1F4E46]"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Price + Sort */}
        <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-3.5 rounded-2xl border border-stone-200/80">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-600 mr-1">
              <SlidersHorizontal className="w-3.5 h-3.5" />
              Mức giá:
            </span>
            {PRICE_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => setPriceRange(opt.value)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                  priceRange === opt.value
                    ? "bg-[#1F4E46]/12 text-[#1F4E46] font-semibold"
                    : "text-stone-600 hover:bg-stone-100"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <label htmlFor="sort-select" className="text-xs font-medium text-stone-500">
              Sắp xếp:
            </label>
            <select
              id="sort-select"
              value={sort}
              onChange={(e) => setSort(e.target.value as ProductSortOption)}
              className="px-3 py-1.5 rounded-lg bg-[#FAF8F5] border border-stone-200 text-xs font-medium text-stone-800 focus:outline-none focus:border-[#1F4E46]"
            >
              <option value="popular">Bán chạy nhất</option>
              <option value="price_asc">Giá: Thấp đến cao</option>
              <option value="price_desc">Giá: Cao đến thấp</option>
              <option value="newest">Mới nhất</option>
            </select>
          </div>
        </div>
      </div>

      {/* Results Grid */}
      {products.length === 0 ? (
        <div className="bg-white rounded-3xl border border-stone-200 py-16 px-6 text-center">
          <p className="font-serif text-xl text-stone-800 mb-2">
            Không tìm thấy sản phẩm phù hợp
          </p>
          <p className="text-sm text-stone-500 mb-6">
            Hãy thử đổi từ khóa tìm kiếm hoặc bỏ bớt bộ lọc nhé.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="px-5 py-2.5 rounded-full bg-[#1F4E46] text-white text-sm font-medium hover:bg-[#173C36] cursor-pointer"
          >
            Xem lại tất cả sản phẩm
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
