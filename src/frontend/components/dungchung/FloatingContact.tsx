"use client";

import React from "react";
import { CheckCircle2, MessageCircle, Phone } from "lucide-react";
import { useCart } from "@/frontend/components/dungchung/CartContext";

export function FloatingContact() {
  const { toastMessage, showToast } = useCart();

  return (
    <>
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-24 right-4 sm:right-6 z-50 bg-[#1F4E46] text-white px-4 py-3 rounded-xl shadow-lg flex items-center gap-2.5 text-sm font-medium animate-fade-in">
          <CheckCircle2 className="w-4 h-4 text-amber-300 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Floating Zalo & Hotline */}
      <div className="fixed bottom-5 right-4 sm:right-6 z-40 flex flex-col gap-2.5">
        <button
          type="button"
          onClick={() =>
            showToast("Zalo tư vấn An Nhiên: 0909 888 666 (Demo nút chat nhanh)")
          }
          className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#0068FF] text-white text-xs sm:text-sm font-semibold shadow-lg hover:bg-[#0055D4] transition-all cursor-pointer"
          aria-label="Chat Zalo tư vấn"
        >
          <MessageCircle className="w-4 h-4" />
          <span>Chat Zalo</span>
        </button>
        <a
          href="tel:0909888666"
          className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-white text-[#1F4E46] border border-[#1F4E46]/25 text-xs sm:text-sm font-semibold shadow-md hover:bg-stone-50 transition-all"
        >
          <Phone className="w-4 h-4" />
          <span>0909 888 666</span>
        </a>
      </div>
    </>
  );
}
