import React, { Suspense } from "react";
import { CatalogView } from "@/frontend/components/views/CatalogView";

export default function CatalogPage() {
  return (
    <Suspense fallback={<div className="max-w-7xl mx-auto px-4 py-16 text-center text-stone-500">Đang tải danh sách sản phẩm...</div>}>
      <CatalogView />
    </Suspense>
  );
}
