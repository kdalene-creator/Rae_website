import ServiceRow from "@/components/ServiceRow";
import { services } from "@/lib/products";

export default function ServicesPage() {
  return (
    <>
      <div className="text-center pt-9 pb-3 px-6">
        <h1 className="font-logo italic text-[28px] text-sage">Services</h1>
        <p className="text-xs text-sage-light mt-1.5 tracking-wide">Expert hair care tailored to you</p>
      </div>
      <section className="px-6 md:px-10 py-6 max-w-4xl mx-auto">
        {services.map((service, index) => (
          <div key={service.id}>
            <ServiceRow product={service} imagePosition={index % 2 === 0 ? "left" : "right"} />
            {index < services.length - 1 && <div className="border-t border-[#f0f0f0] my-7" />}
          </div>
        ))}
      </section>
    </>
  );
}
