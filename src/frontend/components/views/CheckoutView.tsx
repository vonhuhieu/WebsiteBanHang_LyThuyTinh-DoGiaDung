"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  CreditCard,
  QrCode,
  ShieldCheck,
  ShoppingBag,
  Truck,
} from "lucide-react";
import { OrderController } from "@/backend/controllers/OrderController";
import { PaymentMethod } from "@/backend/entities/Order";
import { OrderSummaryDTO } from "@/backend/mappers/OrderMapper";
import { useCart } from "@/frontend/components/dungchung/CartContext";
import { formatVND } from "@/frontend/components/dungchung/formatters";

const PROVINCES = [
  "TP. Hồ Chí Minh",
  "Hà Nội",
  "Đà Nẵng",
  "Bình Dương",
  "Đồng Nai",
  "Cần Thơ",
  "Hải Phòng",
  "Khánh Hòa",
  "Thừa Thiên Huế",
  "Tỉnh / Thành khác",
];

export function CheckoutView() {
  const { cart, voucherCode, applyVoucher, clearVoucher, refreshCart } = useCart();

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [province, setProvince] = useState("TP. Hồ Chí Minh");
  const [wardOrDistrict, setWardOrDistrict] = useState("");
  const [address, setAddress] = useState("");
  const [note, setNote] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("COD");
  const [voucherInput, setVoucherInput] = useState(voucherCode);
  const [error, setError] = useState<string | null>(null);
  const [placedOrder, setPlacedOrder] = useState<OrderSummaryDTO | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const result = OrderController.placeOrder({
      customer: {
        fullName,
        phone,
        province,
        wardOrDistrict,
        address,
        note,
      },
      paymentMethod,
      voucherCode,
    });

    if (!result.success || !result.order) {
      setError(result.error ?? "Không thể đặt hàng, vui lòng kiểm tra lại thông tin.");
      return;
    }

    setPlacedOrder(result.order);
    clearVoucher();
    refreshCart();
  };

  if (placedOrder) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-14">
        <div className="bg-white rounded-3xl border border-stone-200 p-8 sm:p-10 text-center shadow-sm space-y-6">
          <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-9 h-9" />
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-emerald-700 font-semibold mb-1">
              Đặt hàng thành công
            </p>
            <h1 className="font-serif text-3xl font-semibold text-stone-900">
              Cảm Ơn {placedOrder.customerName}!
            </h1>
            <p className="text-sm text-stone-500 mt-2">
              An Nhiên đã tiếp nhận đơn hàng của bạn và sẽ liên hệ xác nhận trong vòng 15 phút.
            </p>
          </div>

          <div className="bg-[#FAF8F5] rounded-2xl p-5 text-left text-sm space-y-2 border border-stone-200/80">
            <div className="flex justify-between">
              <span className="text-stone-500">Mã đơn hàng:</span>
              <strong className="text-[#1F4E46] text-base">{placedOrder.orderCode}</strong>
            </div>
            <div className="flex justify-between">
              <span className="text-stone-500">Số điện thoại:</span>
              <span className="font-medium">{placedOrder.customerPhone}</span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-stone-500 shrink-0">Địa chỉ giao:</span>
              <span className="font-medium text-right">{placedOrder.fullAddress}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-stone-500">Thanh toán:</span>
              <span className="font-medium">{placedOrder.paymentMethodLabel}</span>
            </div>
            <div className="flex justify-between pt-2 border-t border-stone-200">
              <span className="font-semibold text-stone-800">Tổng thanh toán:</span>
              <strong className="text-lg text-[#1F4E46]">
                {formatVND(placedOrder.totalAmount)}
              </strong>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
            <Link
              href={`/tra-cuu-don/?code=${placedOrder.orderCode}`}
              className="px-6 py-3 rounded-full bg-[#1F4E46] text-white text-sm font-semibold hover:bg-[#173C36]"
            >
              Tra cứu đơn vừa đặt
            </Link>
            <Link
              href="/admin-demo/"
              className="px-6 py-3 rounded-full bg-white border border-stone-300 text-stone-800 text-sm font-semibold hover:border-[#1F4E46]"
            >
              Xem đơn trong Quản trị Demo
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (cart.items.length === 0) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center space-y-4">
        <div className="w-16 h-16 rounded-full bg-stone-100 flex items-center justify-center mx-auto">
          <ShoppingBag className="w-7 h-7 text-stone-400" />
        </div>
        <h1 className="font-serif text-2xl font-semibold text-stone-900">
          Giỏ hàng của bạn đang trống
        </h1>
        <p className="text-sm text-stone-500">
          Hãy chọn vài chiếc ly thủy tinh xinh xắn hoặc bộ gia dụng tinh gọn trước khi thanh toán nhé.
        </p>
        <Link
          href="/san-pham/"
          className="inline-block px-6 py-3 rounded-full bg-[#1F4E46] text-white text-sm font-semibold hover:bg-[#173C36]"
        >
          Quay lại mua sắm
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <Link
        href="/san-pham/"
        className="inline-flex items-center gap-1.5 text-sm text-stone-600 hover:text-[#1F4E46] mb-6"
      >
        <ArrowLeft className="w-4 h-4" />
        Tiếp tục chọn sản phẩm
      </Link>

      <h1 className="font-serif text-3xl font-semibold text-stone-900 mb-8">
        Thanh Toán Nhanh (1 Bước)
      </h1>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: Customer & Payment */}
        <div className="lg:col-span-7 space-y-6">
          {/* Receiver Info */}
          <div className="bg-white rounded-2xl border border-stone-200/80 p-6 space-y-4">
            <h2 className="font-semibold text-stone-900 text-base flex items-center gap-2">
              <Truck className="w-4 h-4 text-[#1F4E46]" />
              1. Thông tin nhận hàng
            </h2>

            {error && (
              <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-sm">
                {error}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-stone-700 mb-1.5">
                  Họ và tên người nhận *
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="VD: Nguyễn Minh Thư"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm focus:outline-none focus:border-[#1F4E46]"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-stone-700 mb-1.5">
                  Số điện thoại (Zalo nhận thông báo) *
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="VD: 0908123456"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm focus:outline-none focus:border-[#1F4E46]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-stone-700 mb-1.5">
                  Tỉnh / Thành phố *
                </label>
                <select
                  value={province}
                  onChange={(e) => setProvince(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm bg-white focus:outline-none focus:border-[#1F4E46]"
                >
                  {PROVINCES.map((p) => (
                    <option key={p} value={p}>
                      {p}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-stone-700 mb-1.5">
                  Quận / Huyện, Phường / Xã
                </label>
                <input
                  type="text"
                  value={wardOrDistrict}
                  onChange={(e) => setWardOrDistrict(e.target.value)}
                  placeholder="VD: Phường Võ Thị Sáu, Quận 3"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm focus:outline-none focus:border-[#1F4E46]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-stone-700 mb-1.5">
                Địa chỉ cụ thể (Số nhà, tên đường) *
              </label>
              <input
                type="text"
                required
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="VD: 128 Nguyễn Đình Chiểu"
                className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm focus:outline-none focus:border-[#1F4E46]"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-stone-700 mb-1.5">
                Ghi chú giao hàng / Yêu cầu gói quà (tùy chọn)
              </label>
              <textarea
                rows={2}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="VD: Giao giờ hành chính, gói quà tặng tân gia..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm focus:outline-none focus:border-[#1F4E46]"
              />
            </div>
          </div>

          {/* Payment Method */}
          <div className="bg-white rounded-2xl border border-stone-200/80 p-6 space-y-4">
            <h2 className="font-semibold text-stone-900 text-base flex items-center gap-2">
              <CreditCard className="w-4 h-4 text-[#1F4E46]" />
              2. Phương thức thanh toán
            </h2>

            <div className="space-y-3">
              <label
                className={`flex items-start gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                  paymentMethod === "COD"
                    ? "border-[#1F4E46] bg-[#1F4E46]/5"
                    : "border-stone-200 hover:border-stone-300"
                }`}
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  checked={paymentMethod === "COD"}
                  onChange={() => setPaymentMethod("COD")}
                  className="mt-1 accent-[#1F4E46]"
                />
                <div>
                  <span className="font-semibold text-sm text-stone-900 block">
                    Thanh toán khi nhận hàng (COD – Được đồng kiểm)
                  </span>
                  <span className="text-xs text-stone-500">
                    Mở hộp kiểm tra ly thủy tinh nguyên vẹn 100% rồi mới thanh toán cho shipper.
                  </span>
                </div>
              </label>

              <label
                className={`flex items-start gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                  paymentMethod === "VIETQR"
                    ? "border-[#1F4E46] bg-[#1F4E46]/5"
                    : "border-stone-200 hover:border-stone-300"
                }`}
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  checked={paymentMethod === "VIETQR"}
                  onChange={() => setPaymentMethod("VIETQR")}
                  className="mt-1 accent-[#1F4E46]"
                />
                <div className="flex-1">
                  <span className="font-semibold text-sm text-stone-900 block">
                    Chuyển khoản nhanh VietQR (Xác nhận tức thì)
                  </span>
                  <span className="text-xs text-stone-500">
                    Quét mã QR bằng ứng dụng ngân hàng – Miễn phí giao dịch.
                  </span>
                </div>
              </label>
            </div>

            {paymentMethod === "VIETQR" && (
              <div className="rounded-2xl bg-[#FAF8F5] border border-dashed border-[#1F4E46]/40 p-4 flex flex-col sm:flex-row items-center gap-4">
                <div className="w-28 h-28 rounded-xl bg-white border border-stone-200 flex flex-col items-center justify-center shrink-0 text-[#1F4E46]">
                  <QrCode className="w-16 h-16" />
                  <span className="text-[10px] font-semibold mt-1">VIETQR DEMO</span>
                </div>
                <div className="text-xs space-y-1 text-stone-700">
                  <p className="font-semibold text-stone-900 text-sm">
                    Thông tin chuyển khoản An Nhiên Glass &amp; Home
                  </p>
                  <p>
                    Ngân hàng: <strong>Vietcombank (VCB)</strong>
                  </p>
                  <p>
                    Số tài khoản: <strong>0071 0012 88999</strong>
                  </p>
                  <p>
                    Chủ tài khoản: <strong>AN NHIEN GLASS HOME</strong>
                  </p>
                  <p>
                    Số tiền: <strong className="text-[#1F4E46]">{formatVND(cart.totalAmount)}</strong> • Nội dung:{" "}
                    <strong>{phone || "SDT DAT HANG"}</strong>
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right: Order Summary */}
        <div className="lg:col-span-5">
          <div className="bg-white rounded-2xl border border-stone-200/80 p-6 space-y-5 sticky top-24">
            <h2 className="font-semibold text-stone-900 text-base">
              Đơn hàng của bạn ({cart.totalQuantity} sản phẩm)
            </h2>

            <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
              {cart.items.map((item) => (
                <div
                  key={`${item.productId}-${item.variantId}`}
                  className="flex gap-3 text-sm pb-3 border-b border-stone-100"
                >
                  <img
                    src={item.productImage}
                    alt={item.productName}
                    className="w-14 h-14 rounded-lg object-cover bg-stone-100 shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-stone-900 line-clamp-1">
                      {item.productName}
                    </p>
                    <p className="text-xs text-stone-500">
                      {item.variantLabel} × {item.quantity}
                    </p>
                  </div>
                  <span className="font-semibold text-stone-900 shrink-0">
                    {formatVND(item.unitPrice * item.quantity)}
                  </span>
                </div>
              ))}
            </div>

            {/* Voucher */}
            <div className="flex gap-2">
              <input
                type="text"
                value={voucherInput}
                onChange={(e) => setVoucherInput(e.target.value)}
                placeholder="Mã giảm giá (VD: GIAM10)"
                className="flex-1 px-3 py-2 rounded-xl border border-stone-300 text-xs focus:outline-none focus:border-[#1F4E46]"
              />
              <button
                type="button"
                onClick={() => applyVoucher(voucherInput)}
                className="px-4 py-2 rounded-xl bg-stone-800 text-white text-xs font-semibold hover:bg-stone-900 cursor-pointer"
              >
                Áp dụng
              </button>
            </div>
            {cart.voucherError && (
              <p className="text-xs text-rose-600 -mt-2">{cart.voucherError}</p>
            )}

            {/* Totals */}
            <div className="space-y-2 text-sm pt-2 border-t border-stone-100">
              <div className="flex justify-between text-stone-600">
                <span>Tạm tính</span>
                <span>{formatVND(cart.subtotal)}</span>
              </div>
              <div className="flex justify-between text-stone-600">
                <span>Phí vận chuyển chống vỡ</span>
                <span className={cart.shippingFee === 0 ? "text-emerald-700 font-medium" : ""}>
                  {cart.shippingFee === 0 ? "Miễn phí" : formatVND(cart.shippingFee)}
                </span>
              </div>
              {cart.discountAmount > 0 && (
                <div className="flex justify-between text-emerald-700">
                  <span>Giảm giá ({cart.appliedVoucher?.code})</span>
                  <span>-{formatVND(cart.discountAmount)}</span>
                </div>
              )}
              <div className="flex justify-between text-lg font-bold text-stone-900 pt-2 border-t border-stone-200">
                <span>Tổng cộng</span>
                <span className="text-[#1F4E46]">{formatVND(cart.totalAmount)}</span>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 px-6 rounded-xl bg-[#1F4E46] text-white font-semibold text-sm hover:bg-[#173C36] transition-colors shadow-sm cursor-pointer"
            >
              Hoàn tất đặt hàng • {formatVND(cart.totalAmount)}
            </button>

            <p className="text-xs text-stone-500 flex items-center justify-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-700" />
              Cam kết bảo mật thông tin &amp; đổi mới 1-1 nếu bể vỡ
            </p>
          </div>
        </div>
      </form>
    </div>
  );
}
