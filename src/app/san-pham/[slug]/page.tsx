import React from "react";
import { notFound } from "next/navigation";
import { ProductController } from "@/backend/controllers/ProductController";
import { ProductDetailView } from "@/frontend/components/views/ProductDetailView";

export function generateStaticParams() {
  return ProductController.listAllSlugs().map((slug) => ({ slug }));
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const bundle = ProductController.getProductDetail(slug);
  if (!bundle) {
    notFound();
  }
  return <ProductDetailView bundle={bundle} />;
}
