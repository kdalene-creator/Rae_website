import type { Product } from "@/lib/products";

type Props = {
  product: Product;
  label?: string;
  className?: string;
};

export default function SnipcartButton({ product, label = "Add to cart", className = "" }: Props) {
  return (
    <button
      className={`snipcart-add-item ${className}`}
      data-item-id={product.id}
      data-item-name={product.name}
      data-item-price={product.price}
      data-item-url={product.type === "ebook" ? "/ebook" : "/services"}
      data-item-description={product.subtitle || product.description}
      data-item-image={product.image}
    >
      {label}
    </button>
  );
}
