"use client";

import { useMemo, useState } from "react";
import { ArrowDown, ArrowRight, Search } from "lucide-react";
import { ProductCard } from "@/components/product-card";
import { categories, products, type CategoryFilter } from "@/lib/products";

export function Storefront() {
  const [category, setCategory] = useState<CategoryFilter>("Tất cả");
  const [search, setSearch] = useState("");
  const visibleProducts = useMemo(
    () =>
      products.filter((product) => {
        const matchesCategory = category === "Tất cả" || product.category === category;
        const matchesSearch = product.name.toLocaleLowerCase("vi").includes(search.toLocaleLowerCase("vi"));
        return matchesCategory && matchesSearch;
      }),
    [category, search],
  );

  return (
    <>
      <section className="relative min-h-[570px] overflow-hidden bg-[#eee8df] md:min-h-[680px]">
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(244,239,231,0.96)_0%,rgba(244,239,231,0.78)_43%,rgba(244,239,231,0.05)_100%)] md:bg-[linear-gradient(90deg,rgba(244,239,231,0.98)_0%,rgba(244,239,231,0.84)_36%,rgba(244,239,231,0.02)_78%)]" />
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?auto=format&fit=crop&w=2000&q=90')] bg-cover bg-[center_45%] md:bg-[center_42%]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#f3eee6]/90 via-[#f3eee6]/55 to-transparent" />
        <div className="relative mx-auto flex min-h-[570px] max-w-[1320px] items-center px-6 py-16 md:min-h-[680px] md:px-10">
          <div className="max-w-[550px]">
            <p className="text-[10px] tracking-[0.25em] text-rose md:text-xs">CHỌN MÌNH, MỖI NGÀY</p>
            <h1 className="mt-6 font-serif text-[50px] font-normal leading-[1.08] tracking-[-0.035em] text-ink sm:text-[64px] md:text-[76px]">
              Dịu dàng với
              <br />
              <span className="italic text-rose">chính mình.</span>
            </h1>
            <p className="mt-6 max-w-[380px] text-sm leading-7 text-ink/70 md:text-[15px]">
              Những món đồ nhỏ xinh, những nghi thức chăm sóc thật riêng — để mỗi ngày đều là một ngày bạn yêu mình hơn.
            </p>
            <a href="#san-pham" className="mt-9 inline-flex items-center gap-4 border-b border-ink pb-2 text-[10px] tracking-[0.16em] transition-colors hover:border-rose hover:text-rose">
              KHÁM PHÁ BỘ SƯU TẬP <ArrowRight size={15} />
            </a>
          </div>
          <div className="absolute bottom-8 right-7 hidden items-center gap-3 text-[9px] tracking-[0.18em] text-ink/70 md:flex">
            <span className="h-px w-9 bg-ink/50" /> NHỮNG ĐIỀU ĐẸP ĐẼ BẮT ĐẦU TỪ BẠN
          </div>
        </div>
      </section>

      <section className="border-b border-black/[0.05] bg-white">
        <div className="mx-auto grid max-w-[1320px] grid-cols-1 divide-y divide-black/[0.08] px-6 py-5 text-center sm:grid-cols-3 sm:divide-x sm:divide-y-0 md:px-10">
          <div className="py-3 text-[10px] tracking-[0.13em] text-ink/70 sm:py-1">TỬ TẾ VỚI BẠN · TỬ TẾ VỚI LÀN DA</div>
          <div className="py-3 text-[10px] tracking-[0.13em] text-ink/70 sm:py-1">GÓI GHÉM CẨN THẬN TỪNG ĐƠN HÀNG</div>
          <div className="py-3 text-[10px] tracking-[0.13em] text-ink/70 sm:py-1">ĐỔI TRẢ TRONG 7 NGÀY</div>
        </div>
      </section>

      <section id="san-pham" className="mx-auto max-w-[1320px] px-6 py-20 md:px-10 md:py-28">
        <div className="flex flex-col justify-between gap-7 md:flex-row md:items-end">
          <div>
            <p className="text-[10px] tracking-[0.22em] text-rose">ĐƯỢC CHỌN CHO BẠN</p>
            <h2 className="mt-3 font-serif text-4xl font-normal tracking-[-0.03em] md:text-[48px]">Những điều thương mến</h2>
          </div>
          <div className="flex items-center gap-2 self-start border-b border-black/20 pb-2 md:self-auto">
            <Search size={15} className="text-black/45" />
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Tìm một món xinh..."
              aria-label="Tìm sản phẩm"
              className="w-44 bg-transparent text-xs outline-none placeholder:text-black/40 md:w-52"
            />
          </div>
        </div>

        <div className="mt-9 flex gap-2 overflow-x-auto pb-2">
          {categories.map((item) => (
            <button
              key={item}
              onClick={() => setCategory(item)}
              className={`shrink-0 rounded-full border px-4 py-2 text-[11px] transition-colors ${
                category === item
                  ? "border-ink bg-ink text-white"
                  : "border-black/15 text-ink/65 hover:border-ink hover:text-ink"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        {visibleProducts.length > 0 ? (
          <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-2 sm:gap-x-6 md:grid-cols-3 md:gap-y-14 lg:grid-cols-4">
            {visibleProducts.map((product, index) => (
              <ProductCard key={product.slug} product={product} index={index} />
            ))}
          </div>
        ) : (
          <p className="py-20 text-center text-sm text-black/55">Chưa tìm thấy món nào phù hợp. Bạn thử từ khóa khác nhé.</p>
        )}
      </section>

      <section id="cau-chuyen" className="bg-[#eee9df]">
        <div className="mx-auto grid max-w-[1320px] md:grid-cols-2">
          <div className="relative min-h-[380px] bg-[url('https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=1200&q=85')] bg-cover bg-center md:min-h-[520px]" />
          <div className="flex flex-col justify-center px-7 py-16 md:px-16 md:py-20">
            <p className="text-[10px] tracking-[0.2em] text-rose">CÂU CHUYỆN CỦA CHÚNG MÌNH</p>
            <h2 className="mt-5 max-w-md font-serif text-[38px] font-normal leading-tight md:text-[52px]">
              Đẹp không phải để trở thành ai khác.
            </h2>
            <p className="mt-5 max-w-md text-sm leading-7 text-ink/70">
              Đẹp Mỗi Ngày ra đời từ một điều giản dị: ai cũng xứng đáng được yêu thương, bắt đầu từ chính mình. Chúng mình chọn những món đồ hữu ích, đẹp vừa đủ và khiến ngày thường trở nên dịu dàng hơn.
            </p>
            <a href="#san-pham" className="mt-8 inline-flex items-center gap-2 text-[10px] tracking-[0.15em] hover:text-rose">
              TÌM MÓN DÀNH CHO BẠN <ArrowDown size={14} />
            </a>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1320px] px-6 py-16 text-center md:px-10 md:py-24">
        <p className="font-serif text-2xl italic text-rose md:text-3xl">“Mỗi ngày, mình lại chọn mình.”</p>
        <p className="mt-4 text-[9px] tracking-[0.22em] text-black/45">MỘT LỜI NHẮN NHỎ TỪ ĐẸP MỖI NGÀY</p>
      </section>
    </>
  );
}
