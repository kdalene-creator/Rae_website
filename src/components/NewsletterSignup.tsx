"use client";

import { useState } from "react";

export default function NewsletterSignup() {
  const [email, setEmail] = useState("");

  return (
    <section className="border-t border-[#f0f0f0] py-9 px-6 md:px-10 text-center">
      <h2 className="font-logo italic text-[22px] text-sage mb-2">Let&apos;s stay connected &#9825;</h2>
      <p className="text-xs text-brand-gray-light font-light mb-4">Tips, updates &amp; exclusive offers straight to your inbox</p>
      <form onSubmit={(e) => { e.preventDefault(); setEmail(""); }} className="inline-flex border border-[#ddd]">
        <input type="email" required placeholder="Email address" value={email} onChange={(e) => setEmail(e.target.value)}
          className="px-5 py-2.5 text-xs text-brand-black placeholder:text-brand-gray-light w-44 md:w-56 outline-none" />
        <button type="submit" className="bg-sage text-white px-5 py-2.5 text-[11px] tracking-wider hover:bg-sage-light transition-colors cursor-pointer">Subscribe</button>
      </form>
    </section>
  );
}
