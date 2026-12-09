"use client";

import React, { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  CheckCircle2,
  ClipboardList,
  Package,
  Search,
  Truck,
} from "lucide-react";
import { OrderController } from "@/backend/controllers/OrderController";
import { OrderSummaryDTO } from "@/backend/mappers/OrderMapper";
import { formatDateTimeVN, formatVND } from "@/frontend/components/dungchung/formatters";

const TRACK_STEPS = [
  { label: "Tiếp nhận đơn", icon: ClipboardList },
  { label: "Đóng gói chống vỡ", icon: Package },
  { label: "Đang vận chuyển", icon: Truck },
  { label: "Giao thành công", icon: CheckCircle2 },
];

export function OrderTrackingView() {
  const searchParams = useSearchParams();
  const initialCode = searchParams.get("code") ?? "";

  const [keyword, setKeyword] = useState(initialCode);
  const [results, setResults] = useState<OrderSummaryDTO[]>([]);
  const [hasSearched, setHasSearched] = useState(false);

  const runSearch = (query: string) => {
    setKeyword(query);
    if (!query.trim()) {
      setResults([]);
      setHasSearched(false);
      return;
    }
    setResults(OrderController.trackOrders(query));
    setHasSearched(true);
  };

  useEffect(() => {
    if (initialCode) {
      runSearch(initialCode);
    }
  }, [initialCode]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    runSearch(keyword);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-8">
      <div className="text-center space-y-3">
        <p className="text-xs uppercase tracking-[0.2em] text-[#B87333] font-semibold">
          Minh bạch hành trình giao hàng
        </p>
        <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-stone-900">
          Tra Cứu Đơn Hàng
        </h1>
        <p className="text-sm text-stone-500 max-w-lg mx-auto">
          Nhập <strong>Mã đơn hàng</strong> hoặc <strong>Số điện thoại đặt hàng</strong> để kiểm tra trạng thái đóng gói và giao nhận mới nhất.
        </p>
      </div>

      {/* Search Box */}
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-2xl border border-stone-200 p-4 sm:p-5 shadow-xs space-y-3"
      >
        <div className="flex flex-col sm:flex-row gap-2.5">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              placeholder="Nhập mã đơn (VD: AN-20260901) hoặc SĐT (VD: 0908123456)..."
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-stone-300 text-sm focus:outline-none focus:border-[#1F4E46]"
            />
          </div>
          <button
            type="submit"
            className="px-6 py-3 rounded-xl bg-[#1F4E46] text-white font-semibold text-sm hover:bg-[#173C36] transition-colors cursor-pointer"
          >
            Tra cứu ngay
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500">
          <span>Thử nhanh với đơn mẫu:</span>
          <button
            type="button"
            onClick={() => runSearch("AN-20260901")}
            className="px-2.5 py-1 rounded-lg bg-[#FAF8F5] border border-stone-200 text-[#1F4E46] font-medium hover:bg-stone-100 cursor-pointer"
          >
            AN-20260901
          </button>
          <button
            type="button"
            onClick={() => runSearch("AN-20260902")}
            className="px-2.5 py-1 rounded-lg bg-[#FAF8F5] border border-stone-200 text-[#1F4E46] font-medium hover:bg-stone-100 cursor-pointer"
          >
            AN-20260902
          </button>
        </div>
      </form>

      {/* Results */}
      {hasSearched && results.length === 0 && (
        <div className="bg-white rounded-2xl border border-stone-200 p-10 text-center">
          <p className="font-semibold text-stone-800 mb-1">
            Không tìm thấy đơn hàng nào khớp với &ldquo;{keyword}&rdquo;
          </p>
          <p className="text-xs text-stone-500">
            Vui lòng kiểm tra lại mã đơn hàng hoặc liên hệ Zalo 0909 888 666 để được hỗ trợ ngay.
          </p>
        </div>
      )}

      <div className="space-y-6">
        {results.map((dto) => (
          <div
            key={dto.orderCode}
            className="bg-white rounded-3xl border border-stone-200 p-6 sm:p-8 shadow-xs space-y-6"
          >
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-stone-100 pb-4">
              <div>
                <span className="text-xs text-stone-500">Mã đơn hàng</span>
                <h2 className="text-xl font-bold text-[#1F4E46]">{dto.orderCode}</h2>
                <p className="text-xs text-stone-400 mt-0.5">
                  Đặt lúc: {formatDateTimeVN(dto.createdAt)}
                </p>
              </div>
              <span
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border ${dto.statusMeta.colorClass}`}
              >
                {dto.statusMeta.label}
              </span>
            </div>

            {/* Visual Stepper */}
            {dto.status !== "DA_HUY" && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {TRACK_STEPS.map((step, idx) => {
                  const Icon = step.icon;
                  const done = idx <= dto.statusMeta.stepIndex;
                  return (
                    <div
                      key={step.label}
                      className={`rounded-2xl p-3.5 border text-center space-y-1.5 ${
                        done
                          ? "bg-[#1F4E46]/8 border-[#1F4E46]/30 text-[#1F4E46]"
                          : "bg-stone-50 border-stone-200/70 text-stone-400"
                      }`}
                    >
                      <Icon className="w-5 h-5 mx-auto" />
                      <p className="text-xs font-semibold">{step.label}</p>
                    </div>
                  );
                })}
              </div>
            )}

            <p className="text-sm text-stone-600 bg-[#FAF8F5] rounded-xl px-4 py-3">
              {dto.statusMeta.description}
            </p>

            {/* Receiver & Items */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-sm">
              <div className="space-y-1.5">
                <h3 className="font-semibold text-stone-900">Thông tin người nhận</h3>
                <p className="text-stone-700">{dto.customerName} • {dto.customerPhone}</p>
                <p className="text-stone-500 text-xs">{dto.fullAddress}</p>
                <p className="text-stone-500 text-xs">Thanh toán: {dto.paymentMethodLabel}</p>
              </div>

              <div className="space-y-2">
                <h3 className="font-semibold text-stone-900">Sản phẩm đã đặt</h3>
                {dto.order.items.map((item) => (
                  <div
                    key={`${item.productId}-${item.variantId}`}
                    className="flex items-center justify-between gap-3 text-xs"
                  >
                    <span className="text-stone-700">
                      {item.productName} ({item.variantLabel}) × {item.quantity}
                    </span>
                    <span className="font-semibold text-stone-900 shrink-0">
                      {formatVND(item.unitPrice * item.quantity)}
                    </span>
                  </div>
                ))}
                <div className="pt-2 border-t border-stone-100 flex justify-between font-bold text-stone-900">
                  <span>Tổng thanh toán</span>
                  <span className="text-[#1F4E46]">{formatVND(dto.totalAmount)}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
