"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Check, CreditCard, PackageCheck, Truck } from "lucide-react";
import { useState, type FormEvent } from "react";
import { useCart } from "@/components/cart-provider";
import { formatPrice } from "@/lib/products";

type PaymentMethod = "cod" | "transfer";

export function CheckoutForm() {
  const { items, subtotal, clearCart, hydrated } = useCart();
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("cod");
  const [orderNumber, setOrderNumber] = useState("");
  const total = subtotal + (subtotal >= 699000 ? 0 : 30000);

  function submitOrder(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (items.length === 0) return;
    setOrderNumber(`DMN${Date.now().toString().slice(-7)}`);
    clearCart();
  }

  if (orderNumber) {
    return (
      <div className="mx-auto max-w-xl px-6 py-24 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#e8eee4] text-[#52704e]">
          <Check size={28} />
        </div>
        <p className="mt-7 text-[10px] tracking-[0.2em] text-rose">ĐẶT HÀNG THÀNH CÔNG</p>
        <h1 className="mt-3 font-serif text-4xl">Cảm ơn bạn thật nhiều.</h1>
        <p className="mt-5 text-sm leading-7 text-black/60">
          Mã đơn hàng của bạn là <strong className="text-ink">{orderNumber}</strong>. Chúng mình sẽ liên hệ xác nhận sớm nhất nhé.
        </p>
        {paymentMethod === "transfer" && (
          <p className="mt-3 text-xs leading-6 text-black/50">
            Đây là bản xem trước giao diện. Thanh toán chuyển khoản chưa được kết nối với ngân hàng.
          </p>
        )}
        <Link href="/" className="mt-8 inline-flex bg-ink px-7 py-4 text-[10px] tracking-[0.14em] text-white hover:bg-rose">
          TIẾP TỤC KHÁM PHÁ
        </Link>
      </div>
    );
  }

  if (!hydrated) {
    return <div className="min-h-[55vh]" aria-label="Đang tải đơn hàng" />;
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-xl px-6 py-24 text-center">
        <PackageCheck size={36} strokeWidth={1} className="mx-auto text-rose" />
        <h1 className="mt-6 font-serif text-4xl">Giỏ hàng đang trống</h1>
        <p className="mt-3 text-sm text-black/55">Mình chọn vài món xinh trước khi thanh toán nhé.</p>
        <Link href="/#san-pham" className="mt-8 inline-flex bg-ink px-7 py-4 text-[10px] tracking-[0.14em] text-white hover:bg-rose">
          KHÁM PHÁ SẢN PHẨM
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1150px] px-6 py-12 md:px-10 md:py-16">
      <Link href="/gio-hang" className="inline-flex items-center gap-2 text-xs text-black/55 hover:text-rose">
        <ArrowLeft size={15} /> Quay lại giỏ hàng
      </Link>
      <div className="mt-6 grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
        <form onSubmit={submitOrder}>
          <p className="text-[10px] tracking-[0.2em] text-rose">CHỈ CÒN MỘT BƯỚC NỮA</p>
          <h1 className="mt-3 font-serif text-4xl md:text-[46px]">Thông tin nhận hàng</h1>
          <div className="mt-9 grid gap-5">
            <label className="block text-xs">
              Họ và tên <span className="text-rose">*</span>
              <input required name="name" autoComplete="name" className="form-input" placeholder="Tên người nhận" />
            </label>
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block text-xs">
                Số điện thoại <span className="text-rose">*</span>
                <input required name="phone" type="tel" autoComplete="tel" pattern="[0-9+ ().-]{9,16}" className="form-input" placeholder="09xx xxx xxx" />
              </label>
              <label className="block text-xs">
                Email
                <input name="email" type="email" autoComplete="email" className="form-input" placeholder="ban@email.com" />
              </label>
            </div>
            <label className="block text-xs">
              Địa chỉ nhận hàng <span className="text-rose">*</span>
              <input required name="address" autoComplete="street-address" className="form-input" placeholder="Số nhà, tên đường, phường/xã" />
            </label>
            <label className="block text-xs">
              Tỉnh / Thành phố <span className="text-rose">*</span>
              <input required name="city" autoComplete="address-level1" className="form-input" placeholder="Tỉnh hoặc thành phố" />
            </label>
            <label className="block text-xs">
              Lời nhắn cho chúng mình
              <textarea name="note" rows={3} className="form-input resize-y" placeholder="Thời gian nhận hàng hoặc điều bạn muốn nhắn..." />
            </label>
          </div>

          <div className="mt-10">
            <h2 className="font-serif text-2xl">Cách thanh toán</h2>
            <div className="mt-5 grid gap-3">
              <label className={`flex cursor-pointer items-center gap-4 border p-4 ${paymentMethod === "cod" ? "border-ink bg-white" : "border-black/10"}`}>
                <input type="radio" name="payment" value="cod" checked={paymentMethod === "cod"} onChange={() => setPaymentMethod("cod")} className="accent-rose" />
                <Truck size={19} strokeWidth={1.5} />
                <span className="flex-1 text-xs">Thanh toán khi nhận hàng (COD)</span>
              </label>
              <label className={`flex cursor-pointer items-center gap-4 border p-4 ${paymentMethod === "transfer" ? "border-ink bg-white" : "border-black/10"}`}>
                <input type="radio" name="payment" value="transfer" checked={paymentMethod === "transfer"} onChange={() => setPaymentMethod("transfer")} className="accent-rose" />
                <CreditCard size={19} strokeWidth={1.5} />
                <span className="flex-1 text-xs">Chuyển khoản qua mã QR</span>
              </label>
            </div>
            {paymentMethod === "transfer" && (
              <div className="mt-4 flex gap-4 border border-dashed border-rose/40 bg-[#f7f1ed] p-4">
                <div className="relative h-24 w-24 shrink-0 overflow-hidden border border-black/10 bg-white">
                  <Image
                    src="https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=DEPMOINGAY-DEMO-NOT-A-REAL-PAYMENT"
                    alt="Mã QR minh họa, chưa kết nối thanh toán"
                    fill
                    sizes="96px"
                    unoptimized
                  />
                </div>
                <div className="self-center text-xs leading-5 text-ink/70">
                  <p className="font-medium text-ink">Mã QR minh họa</p>
                  <p className="mt-1">Chưa kết nối ngân hàng. Đơn hàng thử nghiệm sẽ không phát sinh giao dịch.</p>
                </div>
              </div>
            )}
          </div>
          <button type="submit" className="mt-8 w-full bg-ink px-6 py-4 text-[11px] tracking-[0.15em] text-white transition-colors hover:bg-rose">
            HOÀN TẤT ĐẶT HÀNG · {formatPrice(total)}
          </button>
          <p className="mt-3 text-center text-[10px] text-black/45">Bằng việc đặt hàng, bạn đồng ý với chính sách mua hàng của chúng mình.</p>
        </form>

        <aside className="h-fit bg-white p-6 md:p-8">
          <h2 className="font-serif text-2xl">Đơn hàng của bạn</h2>
          <div className="mt-6 space-y-5">
            {items.map(({ product, quantity }) => (
              <div key={product.slug} className="flex gap-4">
                <div className="relative h-[72px] w-[62px] shrink-0 bg-sand">
                  <Image src={product.image} alt={product.imageAlt} fill sizes="62px" className="object-cover" />
                  <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-ink px-1 text-[10px] text-white">{quantity}</span>
                </div>
                <div className="flex flex-1 items-center justify-between gap-2">
                  <p className="text-xs">{product.name}</p>
                  <p className="shrink-0 text-xs">{formatPrice(product.price * quantity)}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-7 space-y-3 border-t border-black/10 pt-5 text-xs">
            <div className="flex justify-between text-black/60"><span>Tạm tính</span><span>{formatPrice(subtotal)}</span></div>
            <div className="flex justify-between text-black/60"><span>Phí vận chuyển</span><span>{subtotal >= 699000 ? "Miễn phí" : "30.000₫"}</span></div>
            <div className="flex justify-between border-t border-black/10 pt-4 text-sm font-medium"><span>Tổng cộng</span><span>{formatPrice(subtotal + (subtotal >= 699000 ? 0 : 30000))}</span></div>
          </div>
        </aside>
      </div>
    </div>
  );
}
