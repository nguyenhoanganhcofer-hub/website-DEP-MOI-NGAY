"use client";

import { Check, ShoppingBag } from "lucide-react";
import { useState } from "react";
import type { Product } from "@/lib/products";
import { useCart } from "@/components/cart-provider";

export function AddToCartButton({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  function handleAdd() {
    addItem(product);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1800);
  }

  return (
    <button
      onClick={handleAdd}
      className="flex w-full items-center justify-center gap-3 bg-ink px-6 py-4 text-[11px] tracking-[0.15em] text-white transition-colors hover:bg-rose"
    >
      {added ? <Check size={17} /> : <ShoppingBag size={17} />}
      {added ? "ĐÃ THÊM VÀO GIỎ" : "THÊM VÀO GIỎ HÀNG"}
    </button>
  );
}
