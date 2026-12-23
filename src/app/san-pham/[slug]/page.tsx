import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Check, Heart, Truck } from "lucide-react";
import { notFound } from "next/navigation";
import { AddToCartButton } from "@/components/add-to-cart-button";
import { ProductCard } from "@/components/product-card";
import { products, formatPrice } from "@/lib/products";

export function generateStaticParams() {
  return products.map(({ slug }) => ({ slug }));
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);
  if (!product) notFound();

  const suggestions = products.filter((item) => item.slug !== slug).slice(0, 4);

  return (
    <div className="mx-auto max-w-[1320px] px-6 py-10 md:px-10 md:py-14">
      <Link href="/#san-pham" className="inline-flex items-center gap-2 text-xs text-black/55 hover:text-rose">
        <ArrowLeft size={15} /> Tất cả sản phẩm
      </Link>
      <div className="mt-8 grid gap-10 md:grid-cols-2 md:gap-16">
        <div className="relative aspect-[4/5] overflow-hidden bg-sand">
          <Image
            src={product.image}
            alt={product.imageAlt}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
          {product.label && (
            <span className="absolute left-4 top-4 bg-paper/90 px-3 py-2 text-[9px] tracking-[0.12em]">{product.label}</span>
          )}
        </div>
        <div className="flex flex-col justify-center py-2 md:py-8">
          <p className="text-[10px] tracking-[0.18em] text-rose">{product.category.toLocaleUpperCase("vi")}</p>
          <h1 className="mt-4 font-serif text-[38px] font-normal leading-tight md:text-[52px]">{product.name}</h1>
          <div className="mt-5 flex items-center gap-3">
            <span className="text-lg">{formatPrice(product.price)}</span>
            {product.originalPrice && (
              <span className="text-sm text-black/40 line-through">{formatPrice(product.originalPrice)}</span>
            )}
          </div>
          <p className="mt-7 max-w-lg text-sm leading-7 text-black/65">{product.description}</p>
          <ul className="mt-6 space-y-3">
            {product.details.map((detail) => (
              <li key={detail} className="flex items-center gap-3 text-xs text-black/70">
                <Check size={15} className="text-rose" /> {detail}
              </li>
            ))}
          </ul>
          <div className="mt-9 max-w-md">
            <AddToCartButton product={product} />
          </div>
          <div className="mt-5 flex max-w-md items-center justify-between border-y border-black/10 py-4 text-[10px] tracking-[0.06em] text-black/60">
            <span className="flex items-center gap-2"><Truck size={15} /> Giao hàng toàn quốc</span>
            <span className="flex items-center gap-2"><Heart size={15} /> Gói ghém yêu thương</span>
          </div>
        </div>
      </div>

      <section className="mt-20 border-t border-black/10 pt-12 md:mt-28 md:pt-16">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-[10px] tracking-[0.2em] text-rose">CÓ THỂ BẠN SẼ THÍCH</p>
            <h2 className="mt-3 font-serif text-3xl md:text-4xl">Những món xinh khác</h2>
          </div>
          <Link href="/#san-pham" className="hidden text-[10px] tracking-[0.14em] hover:text-rose sm:block">XEM TẤT CẢ</Link>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-2 sm:gap-x-6 md:grid-cols-4">
          {suggestions.map((item, index) => <ProductCard key={item.slug} product={item} index={index} />)}
        </div>
      </section>
    </div>
  );
}
