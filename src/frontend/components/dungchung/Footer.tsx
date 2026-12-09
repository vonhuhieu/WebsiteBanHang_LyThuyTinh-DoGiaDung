import React from "react";
import Link from "next/link";
import { MapPin, Phone, ShieldCheck, Truck } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#183530] text-stone-300 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand */}
        <div className="space-y-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-amber-300/20 border border-amber-300/40 text-amber-200 flex items-center justify-center font-serif font-bold text-lg">
              A
            </div>
            <div>
              <span className="block font-serif text-lg font-semibold text-white">
                An Nhiên Glass &amp; Home
              </span>
              <span className="block text-xs text-stone-400">
                Tinh tế trong từng khoảnh khắc sống
              </span>
            </div>
          </div>
          <p className="text-sm leading-relaxed text-stone-300/90">
            Chuyên cung cấp ly thủy tinh Borosilicate chịu nhiệt, bình trà và đồ gia dụng tối giản.
            Đặt trực tiếp tại website để nhận giá tốt nhất &amp; dịch vụ đóng gói chống vỡ cao cấp.
          </p>
        </div>

        {/* Categories */}
        <div>
          <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">
            Danh mục sản phẩm
          </h3>
          <ul className="space-y-2.5 text-sm">
            <li>
              <Link href="/san-pham/?category=ly-thuy-tinh" className="hover:text-amber-300 transition-colors">
                Ly Thủy Tinh Cao Cấp
              </Link>
            </li>
            <li>
              <Link href="/san-pham/?category=binh-tra-va-binh-nuoc" className="hover:text-amber-300 transition-colors">
                Bình Trà &amp; Bình Nước
              </Link>
            </li>
            <li>
              <Link href="/san-pham/?category=hu-dung-thuc-pham" className="hover:text-amber-300 transition-colors">
                Hũ Đựng Thực Phẩm Nắp Gỗ
              </Link>
            </li>
            <li>
              <Link href="/san-pham/?category=do-gia-dung-bep" className="hover:text-amber-300 transition-colors">
                Đồ Gia Dụng Bếp
              </Link>
            </li>
            <li>
              <Link href="/san-pham/?combo=1" className="hover:text-amber-300 transition-colors">
                Combo Tiết Kiệm &amp; Quà Tặng
              </Link>
            </li>
          </ul>
        </div>

        {/* Customer Care */}
        <div>
          <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">
            Cam kết mua ngoài sàn
          </h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2.5">
              <ShieldCheck className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
              <span>Bể vỡ khi vận chuyển? Đổi mới 1-1 miễn phí trong 48h.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <Truck className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
              <span>Đồng kiểm hàng trước khi thanh toán. Freeship đơn từ 299k.</span>
            </li>
            <li>
              <Link href="/tra-cuu-don/" className="text-amber-300 hover:underline font-medium">
                → Tra cứu trạng thái đơn hàng
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">
            Liên hệ &amp; Đặt hàng nhanh
          </h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-amber-300 shrink-0" />
              <span>Hotline / Zalo: <strong className="text-white">0909 888 666</strong></span>
            </li>
            <li className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
              <span>Showroom: 215 Lê Văn Sỹ, Quận Phú Nhuận, TP. Hồ Chí Minh</span>
            </li>
            <li className="text-xs text-stone-400 pt-1">
              Mở cửa: 08:30 – 21:00 (Tất cả các ngày trong tuần)
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 py-5 px-4 text-center text-xs text-stone-400">
        © 2026 An Nhiên Glass &amp; Home — Bản Demo Trải Nghiệm Website Bán Hàng Ngoài Sàn.
      </div>
    </footer>
  );
}
