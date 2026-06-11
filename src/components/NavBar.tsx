"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { href: "/", label: "Home" },
  { href: "/ebook", label: "Ebook" },
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact" },
];

export default function NavBar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="border-b border-[#f0f0f0]">
      <div className="hidden md:flex justify-center gap-8 px-10 py-3.5">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={`text-[13px] transition-colors ${
              pathname === link.href
                ? "text-brand-black font-medium"
                : "text-brand-gray hover:text-brand-black"
            }`}
          >
            {link.label}
          </Link>
        ))}
      </div>
      <div className="md:hidden flex items-center justify-between px-6 py-3">
        <span className="text-[13px] text-brand-gray">Menu</span>
        <button onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu" className="text-brand-gray">
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
      {mobileOpen && (
        <div className="md:hidden flex flex-col items-center gap-4 pb-4 border-b border-[#f0f0f0]">
          {links.map((link) => (
            <Link key={link.href} href={link.href} onClick={() => setMobileOpen(false)}
              className={`text-[14px] transition-colors ${pathname === link.href ? "text-brand-black font-medium" : "text-brand-gray hover:text-brand-black"}`}>
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
