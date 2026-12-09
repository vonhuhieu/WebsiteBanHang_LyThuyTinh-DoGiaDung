import type { Metadata } from "next";
import "./globals.css";
import { CartProvider } from "@/frontend/components/dungchung/CartContext";
import { Header } from "@/frontend/components/dungchung/Header";
import { Footer } from "@/frontend/components/dungchung/Footer";
import { CartDrawer } from "@/frontend/components/dungchung/CartDrawer";
import { FloatingContact } from "@/frontend/components/dungchung/FloatingContact";

export const metadata: Metadata = {
  title: "An Nhiên Glass & Home — Ly Thủy Tinh Cao Cấp & Đồ Gia Dụng Tinh Gọn",
  description:
    "Chuyên ly thủy tinh Borosilicate chịu nhiệt, bình trà và đồ gia dụng tối giản. Đóng gói chống vỡ 3 lớp, đổi mới 1-1, kiểm hàng trước khi thanh toán.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700&family=Playfair+Display:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen flex flex-col">
        <CartProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <CartDrawer />
          <FloatingContact />
        </CartProvider>
      </body>
    </html>
  );
}
