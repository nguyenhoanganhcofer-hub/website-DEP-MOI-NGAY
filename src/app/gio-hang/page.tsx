"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useCart } from "@/components/cart-provider";
import { formatPrice } from "@/lib/products";

export default function CartPage() {
  const { items, subtotal, setQuantity, removeItem, hydrated } = useCart();

  if (!hydrated) {
    return <div className="min-h-[55vh]" aria-label="Đang tải giỏ hàng" />;
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-xl px-6 py-24 text-center">
        <ShoppingBag size={36} strokeWidth={1} className="mx-auto text-rose" />
        <h1 className="mt-6 font-serif text-4xl">Giỏ hàng của bạn</h1>
        <p className="mt-3 text-sm text-black/55">Chưa có món nào ở đây cả. Mình đi tìm món yêu thích nhé?</p>
        <Link href="/#san-pham" className="mt-8 inline-flex items-center gap-3 bg-ink px-7 py-4 text-[10px] tracking-[0.14em] text-white hover:bg-rose">
          KHÁM PHÁ SẢN PHẨM <ArrowRight size={15} />
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1150px] px-6 py-12 md:px-10 md:py-16">
      <p className="text-[10px] tracking-[0.2em] text-rose">ĐÃ CHỌN CHO BẠN</p>
      <h1 className="mt-3 font-serif text-4xl md:text-[48px]">Giỏ hàng</h1>
      <div className="mt-9 grid gap-12 lg:grid-cols-[1fr_350px]">
        <div className="divide-y divide-black/10 border-y border-black/10">
          {items.map(({ product, quantity }) => (
            <article key={product.slug} className="flex gap-4 py-5 sm:gap-6">
              <Link href={`/san-pham/${product.slug}`} className="relative h-32 w-28 shrink-0 bg-sand sm:h-40 sm:w-32">
                <Image src={product.image} alt={product.imageAlt} fill sizes="128px" className="object-cover" />
              </Link>
              <div className="flex flex-1 flex-col justify-between py-1 sm:flex-row sm:items-center">
                <div>
                  <p className="text-[9px] uppercase tracking-[0.14em] text-black/45">{product.category}</p>
                  <Link href={`/san-pham/${product.slug}`} className="mt-2 block font-serif text-lg hover:text-rose">{product.name}</Link>
                  <p className="mt-2 text-xs">{formatPrice(product.price)}</p>
                </div>
                <div className="flex items-center justify-between gap-5 sm:justify-end">
                  <div className="flex h-9 items-center border border-black/15">
                    <button aria-label={`Giảm số lượng ${product.name}`} onClick={() => setQuantity(product.slug, quantity - 1)} className="px-2.5 hover:text-rose"><Minus size={13} /></button>
                    <span className="min-w-7 text-center text-xs">{quantity}</span>
                    <button aria-label={`Tăng số lượng ${product.name}`} onClick={() => setQuantity(product.slug, quantity + 1)} className="px-2.5 hover:text-rose"><Plus size={13} /></button>
                  </div>
                  <button aria-label={`Xóa ${product.name} khỏi giỏ`} onClick={() => removeItem(product.slug)} className="p-2 text-black/45 hover:text-rose"><Trash2 size={16} /></button>
                </div>
              </div>
            </article>
          ))}
        </div>
        <aside className="h-fit bg-white p-6 md:p-8">
          <h2 className="font-serif text-2xl">Tóm tắt đơn hàng</h2>
          <div className="mt-6 space-y-4 border-b border-black/10 pb-5 text-xs">
            <div className="flex justify-between text-black/60"><span>Tạm tính</span><span>{formatPrice(subtotal)}</span></div>
            <div className="flex justify-between text-black/60">
              <span>Phí vận chuyển</span>
              <span>{subtotal >= 699000 ? "Miễn phí" : "30.000₫"}</span>
            </div>
          </div>
          <div className="flex justify-between py-5 text-sm font-medium">
            <span>Tổng cộng</span>
            <span>{formatPrice(subtotal + (subtotal >= 699000 ? 0 : 30000))}</span>
          </div>
          <Link href="/thanh-toan" className="flex items-center justify-center gap-3 bg-ink px-6 py-4 text-[10px] tracking-[0.14em] text-white transition-colors hover:bg-rose">
            TIẾN HÀNH THANH TOÁN <ArrowRight size={15} />
          </Link>
          {subtotal < 699000 && (
            <p className="mt-4 text-center text-[10px] leading-5 text-black/50">Mua thêm {formatPrice(699000 - subtotal)} để được miễn phí vận chuyển.</p>
          )}
        </aside>
      </div>
    </div>
  );
}
