"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Menu,
  Search,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Truck,
  X,
} from "lucide-react";
import { useCart } from "@/frontend/components/dungchung/CartContext";

const NAV_LINKS = [
  { href: "/", label: "Trang chủ" },
  { href: "/san-pham/", label: "Sản phẩm" },
  { href: "/san-pham/?combo=1", label: "Combo tiết kiệm" },
  { href: "/tra-cuu-don/", label: "Tra cứu đơn" },
  { href: "/admin-demo/", label: "Quản trị Demo" },
];

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { cart, openDrawer } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    setSearchOpen(false);
    setMobileMenuOpen(false);
    router.push(q ? `/san-pham/?q=${encodeURIComponent(q)}` : "/san-pham/");
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-stone-200/80">
      {/* Top Trust Bar */}
      <div className="bg-[#1F4E46] text-stone-100 text-xs py-2 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center sm:justify-between gap-2">
          <div className="flex items-center gap-2 font-medium">
            <ShieldCheck className="w-3.5 h-3.5 text-amber-300 shrink-0" />
            <span>Đóng gói chống vỡ 3 lớp – Đổi mới 1-1 nếu bể vỡ</span>
          </div>
          <div className="hidden md:flex items-center gap-5 text-stone-200">
            <span className="flex items-center gap-1.5">
              <Truck className="w-3.5 h-3.5 text-amber-300" />
              Freeship toàn quốc đơn từ 299k
            </span>
            <span className="flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              Ưu đãi đặt ngoài sàn: Nhập <strong className="text-amber-300">GIAM10</strong>
            </span>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((v) => !v)}
          className="lg:hidden p-2 -ml-2 rounded-lg text-stone-700 hover:bg-stone-100"
          aria-label="Mở menu"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>

        {/* Brand */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-xl bg-[#1F4E46] text-amber-200 flex items-center justify-center font-serif font-bold text-lg shadow-sm group-hover:bg-[#173C36] transition-colors">
            A
          </div>
          <div className="leading-tight">
            <span className="block font-serif text-lg font-semibold tracking-tight text-stone-900">
              An Nhiên
            </span>
            <span className="block text-[10px] uppercase tracking-[0.18em] text-stone-500">
              Glass &amp; Home
            </span>
          </div>
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href.split("?")[0]) && !item.href.includes("?");
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`px-3.5 py-2 rounded-full text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-[#1F4E46]/10 text-[#1F4E46]"
                    : "text-stone-700 hover:text-[#1F4E46] hover:bg-stone-100/80"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setSearchOpen((v) => !v)}
            className="p-2.5 rounded-full text-stone-700 hover:bg-stone-100 transition-colors"
            aria-label="Tìm kiếm sản phẩm"
          >
            <Search className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={openDrawer}
            className="relative flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#1F4E46] text-white hover:bg-[#173C36] transition-colors shadow-sm cursor-pointer"
            aria-label="Mở giỏ hàng"
          >
            <ShoppingBag className="w-4 h-4" />
            <span className="hidden sm:inline text-sm font-medium">Giỏ hàng</span>
            <span className="min-w-5 h-5 px-1.5 rounded-full bg-amber-400 text-stone-950 text-xs font-bold flex items-center justify-center">
              {cart.totalQuantity}
            </span>
          </button>
        </div>
      </div>

      {/* Expandable Search Bar */}
      {searchOpen && (
        <div className="border-t border-stone-200 bg-[#FAF8F5] px-4 py-3">
          <form onSubmit={handleSearchSubmit} className="max-w-2xl mx-auto flex gap-2">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Tìm ly sọc dọc, bình trà chịu nhiệt, hũ nắp gỗ..."
                className="w-full pl-10 pr-4 py-2.5 rounded-full bg-white border border-stone-300 text-sm focus:outline-none focus:border-[#1F4E46]"
                autoFocus
              />
            </div>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-full bg-[#1F4E46] text-white text-sm font-medium hover:bg-[#173C36] cursor-pointer"
            >
              Tìm kiếm
            </button>
          </form>
        </div>
      )}

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-stone-200 bg-white px-4 py-4 space-y-1 shadow-lg">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block px-4 py-2.5 rounded-xl text-sm font-medium text-stone-800 hover:bg-stone-100"
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
