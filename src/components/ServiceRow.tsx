import Image from "next/image";
import type { Product } from "@/lib/products";
import SnipcartButton from "./SnipcartButton";

type Props = { product: Product; imagePosition: "left" | "right" };

export default function ServiceRow({ product, imagePosition }: Props) {
  const imageBlock = (
    <div className="relative w-full md:w-1/2 aspect-[3/2] bg-surface">
      <Image src={product.image} alt={product.name} fill className="object-cover" />
    </div>
  );
  const textBlock = (
    <div className="w-full md:w-1/2 flex flex-col justify-center">
      <h3 className="text-base text-brand-black mb-1.5">{product.name}</h3>
      <p className="text-xs text-brand-gray leading-7 mb-2.5">{product.description}</p>
      <p className="text-[15px] text-brand-black mb-2.5">
        ${product.price.toFixed(2)} <span className="text-[11px] text-brand-gray-light">USD</span>
      </p>
      <SnipcartButton product={product} label="Add to cart"
        className="text-[11px] text-sage underline hover:text-sage-light transition-colors cursor-pointer self-start" />
    </div>
  );
  return (
    <div className="flex flex-col md:flex-row gap-6 items-center">
      {imagePosition === "left" ? <>{imageBlock}{textBlock}</> : <>{textBlock}{imageBlock}</>}
    </div>
  );
}
