import React, { Suspense } from "react";
import { OrderTrackingView } from "@/frontend/components/views/OrderTrackingView";

export default function OrderTrackingPage() {
  return (
    <Suspense fallback={<div className="max-w-4xl mx-auto px-4 py-16 text-center text-stone-500">Đang tải tra cứu đơn hàng...</div>}>
      <OrderTrackingView />
    </Suspense>
  );
}
