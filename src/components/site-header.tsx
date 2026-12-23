"use client";

import Link from "next/link";
import { ArrowRight, Heart, Menu, Search, ShoppingBag, X } from "lucide-react";
import { useState } from "react";
import { useCart } from "@/components/cart-provider";

export function SiteHeader() {
  const { itemCount } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <div className="bg-ink px-4 py-2 text-center text-[11px] tracking-[0.12em] text-white sm:text-xs">
        GỬI TẶNG BẠN MỘT CHÚT DỊU DÀNG · MIỄN PHÍ VẬN CHUYỂN TỪ 699.000₫
      </div>
      <header className="sticky top-0 z-30 border-b border-black/[0.06] bg-paper/95 backdrop-blur-md">
        <div className="mx-auto flex h-[76px] max-w-[1320px] items-center justify-between px-5 md:px-10">
          <button
            aria-label={menuOpen ? "Đóng menu" : "Mở menu"}
            className="p-2 md:hidden"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
          <Link href="/" className="group flex flex-col items-center leading-none">
            <span className="font-serif text-[21px] font-semibold tracking-[0.13em] text-ink">
              ĐẸP MỖI NGÀY
            </span>
            <span className="mt-1.5 text-[8px] tracking-[0.24em] text-rose">
              ĐẸP THEO CÁCH CỦA BẠN
            </span>
          </Link>
          <nav className="hidden items-center gap-8 text-[12px] tracking-[0.1em] md:flex">
            <Link href="/#san-pham" className="transition-colors hover:text-rose">SẢN PHẨM</Link>
            <Link href="/#cau-chuyen" className="transition-colors hover:text-rose">CÂU CHUYỆN</Link>
            <Link href="/#lien-he" className="transition-colors hover:text-rose">LIÊN HỆ</Link>
          </nav>
          <div className="flex items-center gap-1">
            <button aria-label="Tìm kiếm" className="hidden p-2 transition-colors hover:text-rose sm:block">
              <Search size={19} strokeWidth={1.5} />
            </button>
            <button aria-label="Yêu thích" className="hidden p-2 transition-colors hover:text-rose sm:block">
              <Heart size={19} strokeWidth={1.5} />
            </button>
            <Link href="/gio-hang" aria-label="Giỏ hàng" className="relative p-2 transition-colors hover:text-rose">
              <ShoppingBag size={20} strokeWidth={1.5} />
              <span className="absolute -right-0.5 -top-0.5 flex h-[17px] min-w-[17px] items-center justify-center rounded-full bg-rose px-1 text-[9px] text-white">
                {itemCount}
              </span>
            </Link>
          </div>
        </div>
        {menuOpen && (
          <nav className="absolute inset-x-0 top-full flex flex-col gap-5 border-t border-black/5 bg-paper px-6 py-6 text-xs tracking-[0.12em] shadow-lg md:hidden">
            <Link href="/#san-pham" onClick={() => setMenuOpen(false)}>SẢN PHẨM</Link>
            <Link href="/#cau-chuyen" onClick={() => setMenuOpen(false)}>CÂU CHUYỆN</Link>
            <Link href="/#lien-he" onClick={() => setMenuOpen(false)}>LIÊN HỆ</Link>
            <Link href="/gio-hang" onClick={() => setMenuOpen(false)} className="flex items-center justify-between">
              GIỎ HÀNG <ArrowRight size={15} />
            </Link>
          </nav>
        )}
      </header>
    </>
  );
}
