"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  ClipboardList,
  DollarSign,
  ExternalLink,
  Package,
  RefreshCw,
} from "lucide-react";
import { OrderController } from "@/backend/controllers/OrderController";
import { OrderStatus } from "@/backend/entities/Order";
import { OrderSummaryDTO } from "@/backend/mappers/OrderMapper";
import { AdminDashboardStats } from "@/backend/services/OrderService";
import { formatDateTimeVN, formatVND } from "@/frontend/components/dungchung/formatters";

const STATUS_OPTIONS: { value: OrderStatus; label: string }[] = [
  { value: "CHO_XAC_NHAN", label: "Chờ xác nhận" },
  { value: "DANG_DONG_GOI", label: "Đang đóng gói chống vỡ" },
  { value: "DANG_GIAO", label: "Đang giao hàng" },
  { value: "HOAN_THANH", label: "Giao thành công" },
  { value: "DA_HUY", label: "Đã hủy" },
];

export function AdminDemoView() {
  const [orders, setOrders] = useState<OrderSummaryDTO[]>([]);
  const [stats, setStats] = useState<AdminDashboardStats>({
    totalOrders: 0,
    totalRevenue: 0,
    pendingOrders: 0,
    completedOrders: 0,
  });

  const loadData = () => {
    const data = OrderController.getAdminDashboard();
    setOrders(data.orders);
    setStats(data.stats);
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleStatusChange = (orderCode: string, nextStatus: OrderStatus) => {
    OrderController.changeOrderStatus(orderCode, nextStatus);
    loadData();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-stone-200 pb-6">
        <div>
          <span className="inline-block px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-semibold mb-2">
            Bản xem trước dành cho Chủ Shop
          </span>
          <h1 className="font-serif text-3xl font-semibold text-stone-900">
            Quản Trị Đơn Hàng (Mini Admin Demo)
          </h1>
          <p className="text-sm text-stone-500 mt-1">
            Mọi đơn hàng khách đặt ngoài website đều đổ về đây tức thì. Bạn có thể đổi trạng thái đơn và kiểm tra lại ở trang Tra cứu đơn!
          </p>
        </div>
        <button
          type="button"
          onClick={loadData}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-stone-300 text-xs font-semibold text-stone-700 hover:border-[#1F4E46] w-fit cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          Làm mới dữ liệu
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl p-5 border border-stone-200/80 shadow-xs">
          <div className="flex items-center justify-between text-stone-500 text-xs mb-2">
            <span>Tổng đơn hàng</span>
            <ClipboardList className="w-4 h-4 text-[#1F4E46]" />
          </div>
          <p className="text-2xl font-bold text-stone-900">{stats.totalOrders}</p>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-stone-200/80 shadow-xs">
          <div className="flex items-center justify-between text-stone-500 text-xs mb-2">
            <span>Doanh thu tạm tính</span>
            <DollarSign className="w-4 h-4 text-emerald-700" />
          </div>
          <p className="text-2xl font-bold text-[#1F4E46]">
            {formatVND(stats.totalRevenue)}
          </p>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-stone-200/80 shadow-xs">
          <div className="flex items-center justify-between text-stone-500 text-xs mb-2">
            <span>Cần xác nhận / Đóng gói</span>
            <Package className="w-4 h-4 text-amber-600" />
          </div>
          <p className="text-2xl font-bold text-amber-700">{stats.pendingOrders}</p>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-stone-200/80 shadow-xs">
          <div className="flex items-center justify-between text-stone-500 text-xs mb-2">
            <span>Giao thành công</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          </div>
          <p className="text-2xl font-bold text-emerald-700">{stats.completedOrders}</p>
        </div>
      </div>

      {/* Orders Table */}
      <div className="bg-white rounded-2xl border border-stone-200/80 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#FAF8F5] border-b border-stone-200 text-xs uppercase tracking-wider text-stone-500">
              <tr>
                <th className="px-5 py-3.5">Mã đơn &amp; Thời gian</th>
                <th className="px-5 py-3.5">Khách hàng</th>
                <th className="px-5 py-3.5">Sản phẩm</th>
                <th className="px-5 py-3.5">Tổng tiền</th>
                <th className="px-5 py-3.5">Cập nhật trạng thái</th>
                <th className="px-5 py-3.5 text-right">Tra cứu</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {orders.map((dto) => (
                <tr key={dto.orderCode} className="hover:bg-stone-50/70">
                  <td className="px-5 py-4 align-top">
                    <span className="font-bold text-[#1F4E46] block">{dto.orderCode}</span>
                    <span className="text-xs text-stone-400">
                      {formatDateTimeVN(dto.createdAt)}
                    </span>
                  </td>
                  <td className="px-5 py-4 align-top">
                    <span className="font-medium text-stone-900 block">
                      {dto.customerName}
                    </span>
                    <span className="text-xs text-stone-500 block">
                      {dto.customerPhone}
                    </span>
                    <span className="text-xs text-stone-400 line-clamp-1 max-w-xs">
                      {dto.fullAddress}
                    </span>
                  </td>
                  <td className="px-5 py-4 align-top text-xs text-stone-600 max-w-xs">
                    {dto.order.items.map((item) => (
                      <div key={`${item.productId}-${item.variantId}`} className="mb-1">
                        • {item.productName} ({item.variantLabel}) × {item.quantity}
                      </div>
                    ))}
                  </td>
                  <td className="px-5 py-4 align-top">
                    <span className="font-bold text-stone-900 block">
                      {formatVND(dto.totalAmount)}
                    </span>
                    <span className="text-[11px] text-stone-500">
                      {dto.order.paymentMethod}
                    </span>
                  </td>
                  <td className="px-5 py-4 align-top">
                    <select
                      value={dto.status}
                      onChange={(e) =>
                        handleStatusChange(dto.orderCode, e.target.value as OrderStatus)
                      }
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer focus:outline-none ${dto.statusMeta.colorClass}`}
                    >
                      {STATUS_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value} className="bg-white text-stone-900">
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="px-5 py-4 align-top text-right">
                    <Link
                      href={`/tra-cuu-don/?code=${dto.orderCode}`}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#1F4E46] hover:underline"
                    >
                      Xem <ExternalLink className="w-3.5 h-3.5" />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
