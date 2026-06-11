import Image from "next/image";
import type { Product } from "@/lib/products";
import SnipcartButton from "./SnipcartButton";

type Props = { product: Product };

export default function ProductCard({ product }: Props) {
  return (
    <div className="text-center">
      <div className="relative w-full aspect-[4/5] mb-4 bg-surface">
        <Image src={product.image} alt={product.name} fill className="object-cover" />
      </div>
      <h3 className="text-sm text-brand-black mb-1">{product.name}</h3>
      <p className="text-xs text-sage-light mb-1">{product.subtitle}</p>
      <p className="text-[13px] text-brand-black mb-2.5">${product.price.toFixed(2)} USD</p>
      <SnipcartButton
        product={product}
        label={product.type === "ebook" ? "Add to cart" : "Book now"}
        className="text-[11px] text-sage underline hover:text-sage-light transition-colors cursor-pointer"
      />
    </div>
  );
}
