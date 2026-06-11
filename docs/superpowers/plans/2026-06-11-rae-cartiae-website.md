# Rae Cartiae Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a minimal, elegant website for Rae Cartiae with 4 pages (Home, Ebook, Services, Contact), a Snipcart shopping cart, and a Sage & Mustard color palette.

**Architecture:** Next.js 15 App Router with static pages. Tailwind CSS for styling with custom color tokens. Snipcart loaded via script tag for drop-in cart/checkout. Product data defined as static TypeScript objects — no database. Contact form posts to a Next.js API route.

**Tech Stack:** Next.js 15, Tailwind CSS, Snipcart, Google Fonts (EB Garamond + Inter), Lucide React icons, Vercel deployment.

**Design spec:** `docs/superpowers/specs/2026-06-11-rae-cartiae-website-design.md`

---

## File Structure

```
src/
  app/
    layout.tsx              # Root layout: html/body, fonts, Snipcart script, TopBar, NavBar, Footer
    page.tsx                # Home page
    ebook/
      page.tsx              # Ebook product detail page
    services/
      page.tsx              # Services listing page
    contact/
      page.tsx              # Contact form page
    api/
      contact/
        route.ts            # POST handler — validates & sends contact email
  components/
    TopBar.tsx              # Social links (left) + login + cart icon (right)
    Logo.tsx                # EB Garamond Italic centered logo
    NavBar.tsx              # Centered nav with active-page highlighting
    Footer.tsx              # Socials, payment badges, copyright
    PromoBanner.tsx         # Mustard announcement strip
    ProductCard.tsx         # Card for featured grid on home (image, title, subtitle, price, CTA)
    ServiceRow.tsx          # Alternating image/text row for services page
    NewsletterSignup.tsx    # "Let's stay connected" section with email input
    ContactForm.tsx         # Client component: form with validation + submit
    SnipcartButton.tsx      # Wrapper rendering Snipcart data-item-* attributes
  lib/
    products.ts             # Static product/service data + Product type
  styles/
    globals.css             # Tailwind directives, Google Fonts @import, Snipcart theme overrides
public/
  images/
    placeholder-hero.svg    # Simple SVG placeholder for hero
    placeholder-ebook.svg   # Simple SVG placeholder for ebook cover
    placeholder-service.svg # Simple SVG placeholder for service images
tailwind.config.ts          # Custom colors, fonts
next.config.ts              # Next.js config
package.json
tsconfig.json
```

---

## Task 1: Project Scaffolding & Tailwind Config

**Files:**
- Create: `package.json`, `tsconfig.json`, `next.config.ts`, `tailwind.config.ts`, `postcss.config.mjs`, `src/styles/globals.css`, `src/app/layout.tsx`, `src/app/page.tsx`

- [ ] **Step 1: Create Next.js project**

Run:
```bash
npx create-next-app@latest . --typescript --tailwind --eslint --app --src-dir --import-alias "@/*" --use-npm
```

Select defaults when prompted. This scaffolds the project with App Router, Tailwind, TypeScript, and src directory.

Expected: Project files created, `npm run dev` starts without errors.

- [ ] **Step 2: Install additional dependencies**

Run:
```bash
npm install lucide-react
```

- [ ] **Step 3: Configure Tailwind with custom colors and fonts**

Replace `tailwind.config.ts` with:

```ts
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        sage: {
          DEFAULT: "#4A6741",
          light: "#8AAD7E",
        },
        mustard: {
          DEFAULT: "#D4A017",
          light: "#F0D98C",
        },
        surface: "#f2f5f0",
        brand: {
          black: "#1a1a1a",
          gray: "#666666",
          "gray-light": "#999999",
        },
      },
      fontFamily: {
        logo: ['"EB Garamond"', "Georgia", "serif"],
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
```

- [ ] **Step 4: Set up globals.css with fonts and base styles**

Replace `src/styles/globals.css` with:

```css
@import url('https://fonts.googleapis.com/css2?family=EB+Garamond:ital,wght@1,400&family=Inter:wght@300;400;500&display=swap');

@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  body {
    @apply bg-white text-brand-black font-sans font-light antialiased;
  }
}

/* Snipcart theme overrides to match Sage palette */
.snipcart-modal__close-icon,
.snipcart__icon--blue {
  color: #4A6741 !important;
}

.snipcart-cart-button,
.snipcart-cart-button--highlight {
  background-color: #4A6741 !important;
}
```

- [ ] **Step 5: Create minimal root layout**

Replace `src/app/layout.tsx` with:

```tsx
import type { Metadata } from "next";
import "@/styles/globals.css";

export const metadata: Metadata = {
  title: "Rae Cartiae — Natural Hair Specialist",
  description:
    "Expert 4C hair care guidance, ebooks, and services by Rae Cartiae.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
```

- [ ] **Step 6: Create placeholder home page**

Replace `src/app/page.tsx` with:

```tsx
export default function HomePage() {
  return (
    <main className="flex items-center justify-center min-h-screen">
      <h1 className="font-logo italic text-5xl text-sage">Rae Cartiae</h1>
    </main>
  );
}
```

- [ ] **Step 7: Verify dev server runs**

Run:
```bash
npm run dev
```

Expected: Page loads at http://localhost:3000 showing "Rae Cartiae" in EB Garamond Italic, sage green.

- [ ] **Step 8: Commit**

```bash
git add -A
git commit -m "feat: scaffold Next.js project with Tailwind and custom Sage & Mustard theme"
```

---

## Task 2: Product Data & Placeholder Images

**Files:**
- Create: `src/lib/products.ts`, `public/images/placeholder-hero.svg`, `public/images/placeholder-ebook.svg`, `public/images/placeholder-service.svg`

- [ ] **Step 1: Create product data file**

Create `src/lib/products.ts`:

```ts
export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  type: "ebook" | "service";
  features?: string[];
  format?: string;
  subtitle?: string;
};

export const ebook: Product = {
  id: "4c-hair-bible",
  name: "The 4C Hair Bible",
  description:
    "Everything you need to know about 4C hair care — from daily routines and product selection to protective styling and growth tips. Written by Rae Cartiae from years of experience as a natural hair specialist.",
  price: 29.99,
  image: "/images/placeholder-ebook.svg",
  type: "ebook",
  format: "Digital Download — PDF",
  subtitle: "Complete care guide",
  features: [
    "Daily care routines",
    "Product recommendations",
    "Protective styling guide",
    "Growth & retention tips",
  ],
};

export const services: Product[] = [
  {
    id: "consultation",
    name: "1-on-1 Consultation",
    description:
      "Personalized hair care assessment and custom routine plan. Virtual or in-person sessions available.",
    price: 75.0,
    image: "/images/placeholder-service.svg",
    type: "service",
    subtitle: "Personalized session",
  },
  {
    id: "styling-session",
    name: "Hair Styling Session",
    description:
      "In-person styling session for protective styles, wash days, and special occasions.",
    price: 120.0,
    image: "/images/placeholder-service.svg",
    type: "service",
    subtitle: "In-person styling",
  },
  {
    id: "custom-plan",
    name: "Custom Hair Care Plan",
    description:
      "A personalized regimen and product recommendation plan built specifically for your hair type and goals.",
    price: 50.0,
    image: "/images/placeholder-service.svg",
    type: "service",
    subtitle: "Tailored regimen",
  },
];

export const featuredProducts: Product[] = [ebook, services[0], services[1]];
```

- [ ] **Step 2: Create placeholder SVG images**

Create `public/images/placeholder-hero.svg`:

```svg
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="600" viewBox="0 0 1200 600">
  <rect fill="#f2f5f0" width="1200" height="600"/>
  <text x="600" y="300" text-anchor="middle" fill="#8AAD7E" font-family="sans-serif" font-size="18">Hero Image</text>
</svg>
```

Create `public/images/placeholder-ebook.svg`:

```svg
<svg xmlns="http://www.w3.org/2000/svg" width="400" height="520" viewBox="0 0 400 520">
  <rect fill="#f2f5f0" width="400" height="520"/>
  <text x="200" y="260" text-anchor="middle" fill="#8AAD7E" font-family="sans-serif" font-size="16">Ebook Cover</text>
</svg>
```

Create `public/images/placeholder-service.svg`:

```svg
<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400" viewBox="0 0 600 400">
  <rect fill="#f2f5f0" width="600" height="400"/>
  <text x="300" y="200" text-anchor="middle" fill="#8AAD7E" font-family="sans-serif" font-size="16">Service Image</text>
</svg>
```

- [ ] **Step 3: Commit**

```bash
git add src/lib/products.ts public/images/
git commit -m "feat: add product data and placeholder SVG images"
```

---

## Task 3: Shared Layout Components (TopBar, Logo, NavBar, Footer)

**Files:**
- Create: `src/components/TopBar.tsx`, `src/components/Logo.tsx`, `src/components/NavBar.tsx`, `src/components/Footer.tsx`
- Modify: `src/app/layout.tsx`

- [ ] **Step 1: Create TopBar component**

Create `src/components/TopBar.tsx`:

```tsx
import { Instagram, Music2, Youtube, ShoppingCart } from "lucide-react";

export default function TopBar() {
  return (
    <div className="flex items-center justify-between px-6 md:px-10 py-2.5 text-[10px] text-brand-gray-light border-b border-[#f0f0f0]">
      <div className="flex items-center gap-3.5">
        <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="hover:text-sage transition-colors">
          <Instagram size={14} />
        </a>
        <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer" aria-label="TikTok" className="hover:text-sage transition-colors">
          <Music2 size={14} />
        </a>
        <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="hover:text-sage transition-colors">
          <Youtube size={14} />
        </a>
      </div>
      <div className="flex items-center gap-3.5">
        <span className="cursor-pointer hover:text-sage transition-colors">Log in</span>
        <button className="snipcart-checkout cursor-pointer hover:text-sage transition-colors" aria-label="Cart">
          <ShoppingCart size={14} />
        </button>
      </div>
    </div>
  );
}
```

- [ ] **Step 2: Create Logo component**

Create `src/components/Logo.tsx`:

```tsx
import Link from "next/link";

export default function Logo() {
  return (
    <div className="text-center pt-7 pb-4 px-6 md:px-10">
      <Link href="/">
        <span className="font-logo italic text-[52px] text-sage tracking-wide leading-none">
          Rae Cartiae
        </span>
      </Link>
    </div>
  );
}
```

- [ ] **Step 3: Create NavBar component**

Create `src/components/NavBar.tsx`:

```tsx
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
      {/* Desktop nav */}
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

      {/* Mobile hamburger */}
      <div className="md:hidden flex items-center justify-between px-6 py-3">
        <span className="text-[13px] text-brand-gray">Menu</span>
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
          className="text-brand-gray"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden flex flex-col items-center gap-4 pb-4 border-b border-[#f0f0f0]">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className={`text-[14px] transition-colors ${
                pathname === link.href
                  ? "text-brand-black font-medium"
                  : "text-brand-gray hover:text-brand-black"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
```

- [ ] **Step 4: Create Footer component**

Create `src/components/Footer.tsx`:

```tsx
import { Instagram, Music2, Youtube } from "lucide-react";

const paymentMethods = ["Visa", "Mastercard", "PayPal", "Apple Pay"];

export default function Footer() {
  return (
    <footer className="border-t border-[#f0f0f0] py-6 px-6 md:px-10 text-center">
      <div className="flex justify-center gap-5 mb-3.5">
        <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="text-sage-light hover:text-sage transition-colors">
          <Instagram size={16} />
        </a>
        <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer" aria-label="TikTok" className="text-sage-light hover:text-sage transition-colors">
          <Music2 size={16} />
        </a>
        <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="text-sage-light hover:text-sage transition-colors">
          <Youtube size={16} />
        </a>
      </div>
      <div className="flex justify-center gap-2 mb-3.5">
        {paymentMethods.map((method) => (
          <span
            key={method}
            className="bg-surface text-sage-light text-[9px] px-2.5 py-1 rounded-sm"
          >
            {method}
          </span>
        ))}
      </div>
      <p className="text-[10px] text-brand-gray-light font-light">
        © 2026 Rae Cartiae · Privacy Policy
      </p>
    </footer>
  );
}
```

- [ ] **Step 5: Update root layout to use shared components + Snipcart**

Replace `src/app/layout.tsx` with:

```tsx
import type { Metadata } from "next";
import Script from "next/script";
import TopBar from "@/components/TopBar";
import Logo from "@/components/Logo";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import "@/styles/globals.css";

export const metadata: Metadata = {
  title: "Rae Cartiae — Natural Hair Specialist",
  description:
    "Expert 4C hair care guidance, ebooks, and services by Rae Cartiae.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://app.snipcart.com" />
        <link
          rel="stylesheet"
          href="https://cdn.snipcart.com/themes/v3.7.1/default/snipcart.css"
        />
      </head>
      <body>
        <TopBar />
        <Logo />
        <NavBar />
        <main>{children}</main>
        <Footer />

        {/* Snipcart — replace data-api-key with your key */}
        <Script
          src="https://cdn.snipcart.com/themes/v3.7.1/default/snipcart.js"
          strategy="afterInteractive"
        />
        <div
          hidden
          id="snipcart"
          data-api-key="YOUR_SNIPCART_PUBLIC_API_KEY"
          data-config-modal-style="side"
        />
      </body>
    </html>
  );
}
```

- [ ] **Step 6: Update home page to minimal placeholder**

Replace `src/app/page.tsx` with:

```tsx
export default function HomePage() {
  return (
    <div className="text-center py-20">
      <p className="text-brand-gray-light text-sm">Home page — coming next</p>
    </div>
  );
}
```

- [ ] **Step 7: Verify layout renders correctly**

Run:
```bash
npm run dev
```

Expected: Page shows TopBar (social icons + cart), centered "Rae Cartiae" logo in EB Garamond Italic, navigation links, placeholder text, and footer with social icons and payment badges.

- [ ] **Step 8: Commit**

```bash
git add src/components/ src/app/layout.tsx src/app/page.tsx
git commit -m "feat: add shared layout — TopBar, Logo, NavBar, Footer with Snipcart"
```

---

## Task 4: Home Page

**Files:**
- Create: `src/components/PromoBanner.tsx`, `src/components/ProductCard.tsx`, `src/components/SnipcartButton.tsx`, `src/components/NewsletterSignup.tsx`
- Modify: `src/app/page.tsx`

- [ ] **Step 1: Create SnipcartButton component**

Create `src/components/SnipcartButton.tsx`:

```tsx
import type { Product } from "@/lib/products";

type Props = {
  product: Product;
  label?: string;
  className?: string;
};

export default function SnipcartButton({
  product,
  label = "Add to cart",
  className = "",
}: Props) {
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
```

- [ ] **Step 2: Create PromoBanner component**

Create `src/components/PromoBanner.tsx`:

```tsx
type Props = {
  message: string;
};

export default function PromoBanner({ message }: Props) {
  return (
    <div className="bg-mustard-light text-center py-2.5 px-6 border-t border-b border-[#e8d080]">
      <span className="text-xs text-sage tracking-wide">{message}</span>
    </div>
  );
}
```

- [ ] **Step 3: Create ProductCard component**

Create `src/components/ProductCard.tsx`:

```tsx
import Image from "next/image";
import type { Product } from "@/lib/products";
import SnipcartButton from "./SnipcartButton";

type Props = {
  product: Product;
};

export default function ProductCard({ product }: Props) {
  return (
    <div className="text-center">
      <div className="relative w-full aspect-[4/5] mb-4 bg-surface">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover"
        />
      </div>
      <h3 className="text-sm text-brand-black mb-1">{product.name}</h3>
      <p className="text-xs text-sage-light mb-1">{product.subtitle}</p>
      <p className="text-[13px] text-brand-black mb-2.5">
        ${product.price.toFixed(2)} USD
      </p>
      <SnipcartButton
        product={product}
        label={product.type === "ebook" ? "Add to cart" : "Book now"}
        className="text-[11px] text-sage underline hover:text-sage-light transition-colors cursor-pointer"
      />
    </div>
  );
}
```

- [ ] **Step 4: Create NewsletterSignup component**

Create `src/components/NewsletterSignup.tsx`:

```tsx
"use client";

import { useState } from "react";

export default function NewsletterSignup() {
  const [email, setEmail] = useState("");

  return (
    <section className="border-t border-[#f0f0f0] py-9 px-6 md:px-10 text-center">
      <h2 className="font-logo italic text-[22px] text-sage mb-2">
        Let&apos;s stay connected ♡
      </h2>
      <p className="text-xs text-brand-gray-light font-light mb-4">
        Tips, updates &amp; exclusive offers straight to your inbox
      </p>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          setEmail("");
        }}
        className="inline-flex border border-[#ddd]"
      >
        <input
          type="email"
          required
          placeholder="Email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="px-5 py-2.5 text-xs text-brand-black placeholder:text-brand-gray-light w-44 md:w-56 outline-none"
        />
        <button
          type="submit"
          className="bg-sage text-white px-5 py-2.5 text-[11px] tracking-wider hover:bg-sage-light transition-colors cursor-pointer"
        >
          Subscribe
        </button>
      </form>
    </section>
  );
}
```

- [ ] **Step 5: Build the Home page**

Replace `src/app/page.tsx` with:

```tsx
import Image from "next/image";
import PromoBanner from "@/components/PromoBanner";
import ProductCard from "@/components/ProductCard";
import NewsletterSignup from "@/components/NewsletterSignup";
import { featuredProducts } from "@/lib/products";

export default function HomePage() {
  return (
    <>
      <PromoBanner message="New Ebook Out Now — Your Complete 4C Hair Care Guide ♡" />

      {/* Hero image */}
      <div className="relative w-full h-[50vh] md:h-[70vh] bg-surface">
        <Image
          src="/images/placeholder-hero.svg"
          alt="Rae Cartiae — Natural Hair"
          fill
          className="object-cover"
          priority
        />
      </div>

      {/* Featured section */}
      <section className="py-10 px-6 md:px-10">
        <div className="text-center mb-6">
          <h2 className="text-[13px] text-sage-light tracking-[4px] uppercase font-light">
            Featured
          </h2>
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
```

- [ ] **Step 6: Verify home page renders**

Run:
```bash
npm run dev
```

Expected: Full home page with promo banner, hero placeholder, 3 featured product cards with prices and CTA links, and newsletter signup. Snipcart cart icon in top bar is clickable.

- [ ] **Step 7: Commit**

```bash
git add src/components/PromoBanner.tsx src/components/ProductCard.tsx src/components/SnipcartButton.tsx src/components/NewsletterSignup.tsx src/app/page.tsx
git commit -m "feat: build Home page with promo banner, hero, featured products, newsletter"
```

---

## Task 5: Ebook Page

**Files:**
- Create: `src/app/ebook/page.tsx`

- [ ] **Step 1: Create the Ebook page**

Create `src/app/ebook/page.tsx`:

```tsx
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
      {/* Page title */}
      <div className="text-center pt-9 pb-3 px-6">
        <h1 className="font-logo italic text-[28px] text-sage">
          {ebook.name}
        </h1>
        <p className="text-xs text-sage-light mt-1.5 tracking-wide">
          Your complete guide to embracing and caring for 4C hair
        </p>
      </div>

      {/* Product layout */}
      <section className="flex flex-col md:flex-row gap-8 px-6 md:px-10 py-6 max-w-4xl mx-auto">
        {/* Ebook cover */}
        <div className="relative w-full md:w-1/2 aspect-[3/4] bg-surface">
          <Image
            src={ebook.image}
            alt={ebook.name}
            fill
            className="object-cover"
            priority
          />
        </div>

        {/* Details */}
        <div className="w-full md:w-1/2 pt-2">
          <h2 className="text-[22px] text-brand-black mb-2">{ebook.name}</h2>
          <p className="text-sm text-sage-light mb-4">{ebook.format}</p>
          <p className="text-2xl text-brand-black font-medium mb-4">
            ${ebook.price.toFixed(2)}{" "}
            <span className="text-[13px] text-brand-gray-light font-light">
              USD
            </span>
          </p>
          <p className="text-[13px] text-brand-gray leading-7 mb-5">
            {ebook.description}
          </p>
          <ul className="text-xs text-brand-gray-light mb-6 space-y-1">
            {ebook.features?.map((feature) => (
              <li key={feature}>✓&nbsp;&nbsp;{feature}</li>
            ))}
          </ul>
          <SnipcartButton
            product={ebook}
            label="Add to Cart"
            className="bg-sage text-white px-8 py-3.5 text-[13px] tracking-wider hover:bg-sage-light transition-colors cursor-pointer"
          />
        </div>
      </section>

      {/* Divider */}
      <div className="mx-6 md:mx-10 border-t border-[#f0f0f0]" />

      {/* What's Inside */}
      <section className="py-9 px-6 md:px-10 text-center">
        <h2 className="text-[13px] text-sage-light tracking-[4px] uppercase mb-6">
          What&apos;s Inside
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
          {whatsInside.map((item) => (
            <div key={item.label} className="text-center">
              <div className="bg-surface h-20 flex items-center justify-center mb-2.5">
                <span className="text-[9px] text-sage-light">
                  icon / image
                </span>
              </div>
              <h3 className="text-[13px] text-brand-black mb-1">
                {item.label}
              </h3>
              <p className="text-[11px] text-brand-gray-light">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
```

- [ ] **Step 2: Verify ebook page renders**

Run:
```bash
npm run dev
```

Navigate to http://localhost:3000/ebook

Expected: Page shows title, two-column layout with ebook cover placeholder (left) and details + Add to Cart button (right). "What's Inside" section below with 3 columns. On mobile, columns stack vertically.

- [ ] **Step 3: Commit**

```bash
git add src/app/ebook/
git commit -m "feat: build Ebook product page with details and What's Inside section"
```

---

## Task 6: Services Page

**Files:**
- Create: `src/components/ServiceRow.tsx`, `src/app/services/page.tsx`

- [ ] **Step 1: Create ServiceRow component**

Create `src/components/ServiceRow.tsx`:

```tsx
import Image from "next/image";
import type { Product } from "@/lib/products";
import SnipcartButton from "./SnipcartButton";

type Props = {
  product: Product;
  imagePosition: "left" | "right";
};

export default function ServiceRow({ product, imagePosition }: Props) {
  const imageBlock = (
    <div className="relative w-full md:w-1/2 aspect-[3/2] bg-surface">
      <Image
        src={product.image}
        alt={product.name}
        fill
        className="object-cover"
      />
    </div>
  );

  const textBlock = (
    <div className="w-full md:w-1/2 flex flex-col justify-center">
      <h3 className="text-base text-brand-black mb-1.5">{product.name}</h3>
      <p className="text-xs text-brand-gray leading-7 mb-2.5">
        {product.description}
      </p>
      <p className="text-[15px] text-brand-black mb-2.5">
        ${product.price.toFixed(2)}{" "}
        <span className="text-[11px] text-brand-gray-light">USD</span>
      </p>
      <SnipcartButton
        product={product}
        label="Add to cart"
        className="text-[11px] text-sage underline hover:text-sage-light transition-colors cursor-pointer self-start"
      />
    </div>
  );

  return (
    <div className="flex flex-col md:flex-row gap-6 items-center">
      {imagePosition === "left" ? (
        <>
          {imageBlock}
          {textBlock}
        </>
      ) : (
        <>
          {textBlock}
          {imageBlock}
        </>
      )}
    </div>
  );
}
```

- [ ] **Step 2: Create the Services page**

Create `src/app/services/page.tsx`:

```tsx
import ServiceRow from "@/components/ServiceRow";
import { services } from "@/lib/products";

export default function ServicesPage() {
  return (
    <>
      {/* Page title */}
      <div className="text-center pt-9 pb-3 px-6">
        <h1 className="font-logo italic text-[28px] text-sage">Services</h1>
        <p className="text-xs text-sage-light mt-1.5 tracking-wide">
          Expert hair care tailored to you
        </p>
      </div>

      {/* Service rows */}
      <section className="px-6 md:px-10 py-6 max-w-4xl mx-auto">
        {services.map((service, index) => (
          <div key={service.id}>
            <ServiceRow
              product={service}
              imagePosition={index % 2 === 0 ? "left" : "right"}
            />
            {index < services.length - 1 && (
              <div className="border-t border-[#f0f0f0] my-7" />
            )}
          </div>
        ))}
      </section>
    </>
  );
}
```

- [ ] **Step 3: Verify services page renders**

Run:
```bash
npm run dev
```

Navigate to http://localhost:3000/services

Expected: Page title, 3 service rows with alternating image position (left, right, left). Each row shows image placeholder, title, description, price, and "Add to cart" link. Divider lines between rows.

- [ ] **Step 4: Commit**

```bash
git add src/components/ServiceRow.tsx src/app/services/
git commit -m "feat: build Services page with alternating image/text rows"
```

---

## Task 7: Contact Page & API Route

**Files:**
- Create: `src/components/ContactForm.tsx`, `src/app/contact/page.tsx`, `src/app/api/contact/route.ts`

- [ ] **Step 1: Create the contact API route**

Create `src/app/api/contact/route.ts`:

```ts
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, subject, message } = body;

    // Validate required fields
    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { error: "All fields are required." },
        { status: 400 }
      );
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    // TODO: Integrate with email service (e.g., Resend, SendGrid, or Formspree)
    // For now, log the submission and return success
    console.log("Contact form submission:", { name, email, subject, message });

    return NextResponse.json(
      { success: true, message: "Message sent successfully!" },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
```

- [ ] **Step 2: Create ContactForm client component**

Create `src/components/ContactForm.tsx`:

```tsx
"use client";

import { useState } from "react";

type FormState = "idle" | "submitting" | "success" | "error";

export default function ContactForm() {
  const [formState, setFormState] = useState<FormState>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormState("submitting");
    setErrorMessage("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        setFormState("error");
        setErrorMessage(data.error || "Something went wrong.");
        return;
      }

      setFormState("success");
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch {
      setFormState("error");
      setErrorMessage("Something went wrong. Please try again.");
    }
  };

  if (formState === "success") {
    return (
      <div className="text-center py-10">
        <p className="font-logo italic text-xl text-sage mb-2">Thank you ♡</p>
        <p className="text-xs text-brand-gray-light">
          Your message has been sent. Rae will get back to you soon!
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-[11px] text-brand-gray-light mb-1.5 tracking-wide">
          Name
        </label>
        <input
          type="text"
          name="name"
          required
          value={formData.name}
          onChange={handleChange}
          placeholder="Your name"
          className="w-full border border-[#ddd] px-3.5 py-2.5 text-xs text-brand-black placeholder:text-brand-gray-light outline-none focus:border-sage transition-colors"
        />
      </div>
      <div>
        <label className="block text-[11px] text-brand-gray-light mb-1.5 tracking-wide">
          Email
        </label>
        <input
          type="email"
          name="email"
          required
          value={formData.email}
          onChange={handleChange}
          placeholder="your@email.com"
          className="w-full border border-[#ddd] px-3.5 py-2.5 text-xs text-brand-black placeholder:text-brand-gray-light outline-none focus:border-sage transition-colors"
        />
      </div>
      <div>
        <label className="block text-[11px] text-brand-gray-light mb-1.5 tracking-wide">
          Subject
        </label>
        <input
          type="text"
          name="subject"
          required
          value={formData.subject}
          onChange={handleChange}
          placeholder="What is this about?"
          className="w-full border border-[#ddd] px-3.5 py-2.5 text-xs text-brand-black placeholder:text-brand-gray-light outline-none focus:border-sage transition-colors"
        />
      </div>
      <div>
        <label className="block text-[11px] text-brand-gray-light mb-1.5 tracking-wide">
          Message
        </label>
        <textarea
          name="message"
          required
          value={formData.message}
          onChange={handleChange}
          placeholder="Your message..."
          rows={5}
          className="w-full border border-[#ddd] px-3.5 py-2.5 text-xs text-brand-black placeholder:text-brand-gray-light outline-none focus:border-sage transition-colors resize-none"
        />
      </div>

      {formState === "error" && (
        <p className="text-xs text-red-500">{errorMessage}</p>
      )}

      <button
        type="submit"
        disabled={formState === "submitting"}
        className="w-full bg-sage text-white py-3.5 text-[13px] tracking-wider hover:bg-sage-light transition-colors cursor-pointer disabled:opacity-50"
      >
        {formState === "submitting" ? "Sending..." : "Send Message"}
      </button>
    </form>
  );
}
```

- [ ] **Step 3: Create the Contact page**

Create `src/app/contact/page.tsx`:

```tsx
import { Instagram, Music2, Youtube } from "lucide-react";
import ContactForm from "@/components/ContactForm";

export default function ContactPage() {
  return (
    <>
      {/* Page title */}
      <div className="text-center pt-9 pb-3 px-6">
        <h1 className="font-logo italic text-[28px] text-sage">
          Get in Touch
        </h1>
        <p className="text-xs text-sage-light mt-1.5 tracking-wide">
          Questions, bookings, or just to say hello ♡
        </p>
      </div>

      {/* Contact form */}
      <section className="max-w-md mx-auto px-6 py-6">
        <ContactForm />
      </section>

      {/* Social links */}
      <section className="border-t border-[#f0f0f0] py-7 px-6 text-center">
        <p className="text-xs text-brand-gray-light mb-3">
          Or find me on social media
        </p>
        <div className="flex justify-center gap-6">
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-sage text-xs underline hover:text-sage-light transition-colors flex items-center gap-1">
            <Instagram size={14} /> Instagram
          </a>
          <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer" className="text-sage text-xs underline hover:text-sage-light transition-colors flex items-center gap-1">
            <Music2 size={14} /> TikTok
          </a>
          <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="text-sage text-xs underline hover:text-sage-light transition-colors flex items-center gap-1">
            <Youtube size={14} /> YouTube
          </a>
        </div>
      </section>
    </>
  );
}
```

- [ ] **Step 4: Verify contact page and API**

Run:
```bash
npm run dev
```

Navigate to http://localhost:3000/contact

Expected: Page shows title, centered form with 4 fields and "Send Message" button. Submitting shows "Thank you ♡" success state. Social links below. Check terminal for console.log of submission.

- [ ] **Step 5: Commit**

```bash
git add src/components/ContactForm.tsx src/app/contact/ src/app/api/contact/
git commit -m "feat: build Contact page with form, API route, and social links"
```

---

## Task 8: Final Polish & Build Verification

**Files:**
- Modify: `src/app/layout.tsx` (if needed)

- [ ] **Step 1: Run production build**

Run:
```bash
npm run build
```

Expected: Build completes with no errors. All 4 pages are statically generated.

- [ ] **Step 2: Test production build locally**

Run:
```bash
npm run start
```

Navigate through all pages:
- http://localhost:3000 — Home (promo banner, hero, featured products, newsletter)
- http://localhost:3000/ebook — Ebook (cover, details, Add to Cart, What's Inside)
- http://localhost:3000/services — Services (3 alternating rows with Add to Cart)
- http://localhost:3000/contact — Contact (form, social links)

Verify:
- Navigation highlights active page
- Mobile hamburger menu works (resize browser to <768px)
- Snipcart cart opens when clicking cart icon
- Add to Cart buttons add items to Snipcart cart
- Contact form submits and shows success state
- All fonts load (EB Garamond for logo/headings, Inter for body)
- Colors match the Sage & Mustard palette

- [ ] **Step 3: Add .gitignore entry for .superpowers**

Ensure `.gitignore` contains:

```
.superpowers/
```

- [ ] **Step 4: Final commit**

```bash
git add -A
git commit -m "feat: complete Rae Cartiae website — all 4 pages with Snipcart cart"
```

---

## Summary

| Task | What it builds | Key files |
|------|---------------|-----------|
| 1 | Project scaffold, Tailwind config, custom colors/fonts | `tailwind.config.ts`, `globals.css`, `layout.tsx` |
| 2 | Product data & placeholder images | `lib/products.ts`, `public/images/*.svg` |
| 3 | Shared layout (TopBar, Logo, NavBar, Footer) + Snipcart | `components/TopBar,Logo,NavBar,Footer.tsx` |
| 4 | Home page (promo, hero, featured, newsletter) | `components/PromoBanner,ProductCard,SnipcartButton,NewsletterSignup.tsx`, `app/page.tsx` |
| 5 | Ebook product page | `app/ebook/page.tsx` |
| 6 | Services page with alternating rows | `components/ServiceRow.tsx`, `app/services/page.tsx` |
| 7 | Contact page + API route | `components/ContactForm.tsx`, `app/contact/page.tsx`, `app/api/contact/route.ts` |
| 8 | Build verification & polish | Final testing |
