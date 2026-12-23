import Link from "next/link";
import { Instagram, MoveUpRight } from "lucide-react";

export function SiteFooter() {
  return (
    <footer id="lien-he" className="bg-ink text-white">
      <div className="mx-auto grid max-w-[1320px] gap-12 px-6 py-16 md:grid-cols-[1.4fr_1fr_1fr] md:px-10 md:py-20">
        <div>
          <Link href="/" className="font-serif text-2xl tracking-[0.1em]">ĐẸP MỖI NGÀY</Link>
          <p className="mt-5 max-w-sm text-sm leading-7 text-white/60">
            Vẻ đẹp không cần khuôn mẫu. Chỉ cần là bạn, theo cách dịu dàng nhất.
          </p>
        </div>
        <div>
          <p className="text-[11px] tracking-[0.18em] text-white/50">CHĂM SÓC KHÁCH HÀNG</p>
          <a href="mailto:xinchao@depmoi.ngay" className="mt-5 block text-sm hover:text-rose">xinchao@depmoi.ngay</a>
          <a href="tel:19001234" className="mt-2 block text-sm hover:text-rose">1900 1234 · 9:00–18:00</a>
        </div>
        <div>
          <p className="text-[11px] tracking-[0.18em] text-white/50">CÙNG NHAU RẠNG RỠ</p>
          <a href="https://instagram.com" className="mt-5 inline-flex items-center gap-2 text-sm hover:text-rose">
            <Instagram size={16} /> Instagram <MoveUpRight size={13} />
          </a>
          <p className="mt-7 text-xs leading-6 text-white/45">© 2025 Đẹp Mỗi Ngày. Một chút thương yêu dành cho bạn.</p>
        </div>
      </div>
    </footer>
  );
}
