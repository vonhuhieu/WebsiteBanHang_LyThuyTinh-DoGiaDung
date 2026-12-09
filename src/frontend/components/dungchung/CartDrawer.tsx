"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Minus,
  Plus,
  ShoppingBag,
  Tag,
  Trash2,
  Truck,
  X,
} from "lucide-react";
import { CartController } from "@/backend/controllers/CartController";
import { useCart } from "@/frontend/components/dungchung/CartContext";
import { formatVND } from "@/frontend/components/dungchung/formatters";

export function CartDrawer() {
  const {
    cart,
    voucherCode,
    isDrawerOpen,
    closeDrawer,
    updateQuantity,
    removeItem,
    applyVoucher,
    clearVoucher,
  } = useCart();

  const [inputCode, setInputCode] = useState("");
  const availableVouchers = CartController.getVouchers();

  if (!isDrawerOpen) return null;

  const handleApplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputCode.trim()) return;
    applyVoucher(inputCode);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-stone-950/45 backdrop-blur-xs transition-opacity"
        onClick={closeDrawer}
      />

      {/* Drawer Panel */}
      <div className="relative z-10 w-full max-w-md bg-white h-full flex flex-col shadow-2xl">
        {/* Header */}
        <div className="px-5 py-4 border-b border-stone-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-[#1F4E46]" />
            <h2 className="font-semibold text-stone-900 text-base">
              Giỏ hàng của bạn ({cart.totalQuantity})
            </h2>
          </div>
          <button
            type="button"
            onClick={closeDrawer}
            className="p-1.5 rounded-full text-stone-500 hover:bg-stone-100 cursor-pointer"
            aria-label="Đóng giỏ hàng"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Freeship Progress Bar */}
        <div className="px-5 py-3 bg-[#FAF8F5] border-b border-stone-200/80">
          <div className="flex items-center gap-2 text-xs font-medium mb-1.5">
            <Truck className="w-4 h-4 text-[#1F4E46] shrink-0" />
            {cart.isFreeshipQualified ? (
              <span className="text-emerald-700 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Chúc mừng! Đơn hàng đã được <strong>Miễn phí vận chuyển</strong>
              </span>
            ) : (
              <span className="text-stone-700">
                Thêm <strong className="text-[#1F4E46]">{formatVND(cart.remainingForFreeship)}</strong> nữa để được <strong>Freeship chống vỡ</strong>
              </span>
            )}
          </div>
          <div className="w-full h-2 rounded-full bg-stone-200 overflow-hidden">
            <div
              className="h-full rounded-full bg-[#1F4E46] transition-all duration-300"
              style={{ width: `${cart.isFreeshipQualified ? 100 : cart.freeshipProgressPercent}%` }}
            />
          </div>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
          {cart.items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-16 h-16 rounded-full bg-stone-100 flex items-center justify-center mb-4">
                <ShoppingBag className="w-7 h-7 text-stone-400" />
              </div>
              <p className="font-medium text-stone-800 mb-1">Giỏ hàng đang trống</p>
              <p className="text-xs text-stone-500 mb-6 max-w-xs">
                Khám phá bộ sưu tập ly thủy tinh chịu nhiệt và đồ gia dụng tinh gọn của An Nhiên nhé!
              </p>
              <Link
                href="/san-pham/"
                onClick={closeDrawer}
                className="px-5 py-2.5 rounded-full bg-[#1F4E46] text-white text-sm font-medium hover:bg-[#173C36]"
              >
                Xem sản phẩm ngay
              </Link>
            </div>
          ) : (
            cart.items.map((item) => (
              <div
                key={`${item.productId}-${item.variantId}`}
                className="flex gap-3.5 pb-4 border-b border-stone-100"
              >
                <Link
                  href={`/san-pham/${item.productSlug}/`}
                  onClick={closeDrawer}
                  className="w-20 h-20 rounded-xl overflow-hidden bg-stone-100 shrink-0"
                >
                  <img
                    src={item.productImage}
                    alt={item.productName}
                    className="w-full h-full object-cover"
                  />
                </Link>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between gap-2">
                    <Link
                      href={`/san-pham/${item.productSlug}/`}
                      onClick={closeDrawer}
                      className="text-sm font-medium text-stone-900 line-clamp-2 hover:text-[#1F4E46]"
                    >
                      {item.productName}
                    </Link>
                    <button
                      type="button"
                      onClick={() => removeItem(item.productId, item.variantId)}
                      className="text-stone-400 hover:text-rose-600 p-1 shrink-0 cursor-pointer"
                      aria-label="Xóa sản phẩm"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <p className="text-xs text-stone-500 mt-0.5">{item.variantLabel}</p>

                  <div className="flex items-center justify-between mt-2.5">
                    <div className="inline-flex items-center rounded-lg border border-stone-200">
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(item.productId, item.variantId, item.quantity - 1)
                        }
                        className="p-1.5 text-stone-600 hover:bg-stone-100 cursor-pointer"
                        aria-label="Giảm số lượng"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-8 text-center text-xs font-semibold">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(item.productId, item.variantId, item.quantity + 1)
                        }
                        className="p-1.5 text-stone-600 hover:bg-stone-100 cursor-pointer"
                        aria-label="Tăng số lượng"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <span className="text-sm font-bold text-[#1F4E46]">
                      {formatVND(item.unitPrice * item.quantity)}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Voucher + Summary Footer */}
        {cart.items.length > 0 && (
          <div className="border-t border-stone-200 bg-[#FAF8F5] px-5 py-4 space-y-3.5">
            {/* Quick Vouchers */}
            <div>
              <div className="flex items-center gap-1.5 text-xs font-medium text-stone-700 mb-2">
                <Tag className="w-3.5 h-3.5 text-[#B87333]" />
                <span>Mã ưu đãi ngoài sàn (chạm để áp dụng):</span>
              </div>
              <div className="flex flex-wrap gap-1.5 mb-2">
                {availableVouchers.map((v) => {
                  const isApplied = cart.appliedVoucher?.code === v.code;
                  return (
                    <button
                      key={v.code}
                      type="button"
                      onClick={() => {
                        if (isApplied) {
                          clearVoucher();
                          setInputCode("");
                        } else {
                          setInputCode(v.code);
                          applyVoucher(v.code);
                        }
                      }}
                      className={`px-2.5 py-1 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                        isApplied
                          ? "bg-[#1F4E46] text-white border-[#1F4E46]"
                          : "bg-white text-[#1F4E46] border-dashed border-[#1F4E46]/40 hover:bg-[#1F4E46]/5"
                      }`}
                    >
                      {v.code} {isApplied ? "✓" : ""}
                    </button>
                  );
                })}
              </div>

              <form onSubmit={handleApplySubmit} className="flex gap-2">
                <input
                  type="text"
                  value={inputCode}
                  onChange={(e) => setInputCode(e.target.value)}
                  placeholder="Nhập mã giảm giá..."
                  className="flex-1 px-3 py-1.5 rounded-lg bg-white border border-stone-300 text-xs focus:outline-none focus:border-[#1F4E46]"
                />
                <button
                  type="submit"
                  className="px-3.5 py-1.5 rounded-lg bg-stone-800 text-white text-xs font-medium hover:bg-stone-900 cursor-pointer"
                >
                  Áp dụng
                </button>
              </form>

              {cart.voucherError && (
                <p className="text-xs text-rose-600 mt-1.5">{cart.voucherError}</p>
              )}
              {cart.appliedVoucher && (
                <p className="text-xs text-emerald-700 mt-1.5 flex items-center justify-between">
                  <span>
                    Đã áp dụng <strong>{cart.appliedVoucher.code}</strong> ({cart.appliedVoucher.title})
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      clearVoucher();
                      setInputCode("");
                    }}
                    className="underline text-stone-500 cursor-pointer"
                  >
                    Gỡ
                  </button>
                </p>
              )}
            </div>

            {/* Totals */}
            <div className="space-y-1.5 text-sm pt-2 border-t border-stone-200/80">
              <div className="flex justify-between text-stone-600">
                <span>Tạm tính</span>
                <span>{formatVND(cart.subtotal)}</span>
              </div>
              <div className="flex justify-between text-stone-600">
                <span>Phí giao hàng chống vỡ</span>
                <span className={cart.shippingFee === 0 ? "text-emerald-700 font-medium" : ""}>
                  {cart.shippingFee === 0 ? "Miễn phí" : formatVND(cart.shippingFee)}
                </span>
              </div>
              {cart.discountAmount > 0 && (
                <div className="flex justify-between text-emerald-700">
                  <span>Giảm giá ({voucherCode})</span>
                  <span>-{formatVND(cart.discountAmount)}</span>
                </div>
              )}
              <div className="flex justify-between text-base font-bold text-stone-900 pt-1.5">
                <span>Tổng thanh toán</span>
                <span className="text-[#1F4E46]">{formatVND(cart.totalAmount)}</span>
              </div>
            </div>

            <Link
              href="/thanh-toan/"
              onClick={closeDrawer}
              className="w-full py-3.5 px-5 rounded-xl bg-[#1F4E46] text-white font-semibold text-sm hover:bg-[#173C36] transition-colors flex items-center justify-center gap-2 shadow-sm"
            >
              <span>Tiến hành đặt hàng</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
