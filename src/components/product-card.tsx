import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Product } from "@/lib/products";
import { formatPrice } from "@/lib/products";

export function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  return (
    <article className="group">
      <Link href={`/san-pham/${product.slug}`} className="relative block overflow-hidden bg-sand">
        <div className="relative aspect-[4/5] overflow-hidden">
          <Image
            src={product.image}
            alt={product.imageAlt}
            fill
            priority={index < 4}
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]"
          />
        </div>
        {product.label && (
          <span className="absolute left-3 top-3 bg-paper/90 px-2.5 py-1.5 text-[9px] tracking-[0.11em] text-ink">
            {product.label}
          </span>
        )}
        <span className="absolute bottom-3 right-3 flex h-9 w-9 translate-y-2 items-center justify-center rounded-full bg-paper opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <ArrowUpRight size={16} />
        </span>
      </Link>
      <div className="pt-4">
        <p className="text-[9px] uppercase tracking-[0.16em] text-black/45">{product.category}</p>
        <Link href={`/san-pham/${product.slug}`} className="mt-2 block font-serif text-[17px] leading-snug hover:text-rose">
          {product.name}
        </Link>
        <div className="mt-2.5 flex items-center gap-2 text-xs">
          <span className="font-medium">{formatPrice(product.price)}</span>
          {product.originalPrice && (
            <span className="text-black/40 line-through">{formatPrice(product.originalPrice)}</span>
          )}
        </div>
      </div>
    </article>
  );
}
