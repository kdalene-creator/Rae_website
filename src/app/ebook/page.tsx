import Image from "next/image";
import { ebook } from "@/lib/products";
import SnipcartButton from "@/components/SnipcartButton";

const whatsInside = [
  { label: "Daily Routines", description: "Step-by-step care guides" },
  { label: "Product Guide", description: "What works for 4C hair" },
  { label: "Styling Tips", description: "Protective & everyday styles" },
];

export default function EbookPage() {
  return (
    <>
      <div className="text-center pt-9 pb-3 px-6">
        <h1 className="font-logo italic text-[28px] text-sage">{ebook.name}</h1>
        <p className="text-xs text-sage-light mt-1.5 tracking-wide">Your complete guide to embracing and caring for 4C hair</p>
      </div>
      <section className="flex flex-col md:flex-row gap-8 px-6 md:px-10 py-6 max-w-4xl mx-auto">
        <div className="relative w-full md:w-1/2 aspect-[3/4] bg-surface">
          <Image src={ebook.image} alt={ebook.name} fill className="object-cover" priority />
        </div>
        <div className="w-full md:w-1/2 pt-2">
          <h2 className="text-[22px] text-brand-black mb-2">{ebook.name}</h2>
          <p className="text-sm text-sage-light mb-4">{ebook.format}</p>
          <p className="text-2xl text-brand-black font-medium mb-4">
            ${ebook.price.toFixed(2)} <span className="text-[13px] text-brand-gray-light font-light">USD</span>
          </p>
          <p className="text-[13px] text-brand-gray leading-7 mb-5">{ebook.description}</p>
          <ul className="text-xs text-brand-gray-light mb-6 space-y-1">
            {ebook.features?.map((feature) => (<li key={feature}>{"✓"}&nbsp;&nbsp;{feature}</li>))}
          </ul>
          <SnipcartButton product={ebook} label="Add to Cart"
            className="bg-sage text-white px-8 py-3.5 text-[13px] tracking-wider hover:bg-sage-light transition-colors cursor-pointer" />
        </div>
      </section>
      <div className="mx-6 md:mx-10 border-t border-[#f0f0f0]" />
      <section className="py-9 px-6 md:px-10 text-center">
        <h2 className="text-[13px] text-sage-light tracking-[4px] uppercase mb-6">What&apos;s Inside</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
          {whatsInside.map((item) => (
            <div key={item.label} className="text-center">
              <div className="bg-surface h-20 flex items-center justify-center mb-2.5">
                <span className="text-[9px] text-sage-light">icon / image</span>
              </div>
              <h3 className="text-[13px] text-brand-black mb-1">{item.label}</h3>
              <p className="text-[11px] text-brand-gray-light">{item.description}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
