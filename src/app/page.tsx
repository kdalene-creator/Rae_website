import Image from "next/image";
import PromoBanner from "@/components/PromoBanner";
import ProductCard from "@/components/ProductCard";
import NewsletterSignup from "@/components/NewsletterSignup";
import { featuredProducts } from "@/lib/products";

export default function HomePage() {
  return (
    <>
      <PromoBanner message="New Ebook Out Now — Your Complete 4C Hair Care Guide ♡" />
      <div className="flex justify-center bg-surface py-6">
        <Image src="/images/hero.jpg?v=2" alt="Rae Cartiae — Natural Hair" width={400} height={500} className="object-contain max-h-[50vh]" priority unoptimized />
      </div>
      <section className="py-10 px-6 md:px-10">
        <div className="text-center mb-6">
          <h2 className="text-[13px] text-sage-light tracking-[4px] uppercase font-light">Featured</h2>
          <div className="w-[30px] h-px bg-mustard mx-auto mt-2.5" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
      <NewsletterSignup />
    </>
  );
}
