# Rae Cartiae Website — Design Spec

## Overview

A minimal, elegant landing website for Rae Cartiae, a natural hair specialist focused on 4C hair care. The site sells a digital ebook and offers bookable hair care services. Design is inspired by amayamonae.com — clean, airy, mostly white with generous whitespace and thin typography.

## Brand & Visual Identity

### Color Palette — Sage & Mustard

| Token          | Hex       | Usage                                          |
| -------------- | --------- | ---------------------------------------------- |
| `sage`         | `#4A6741` | Logo, headings, buttons, link text             |
| `sage-light`   | `#8AAD7E` | Subtitles, section labels, footer links        |
| `mustard`      | `#D4A017` | Accent dividers, hover highlights              |
| `mustard-light`| `#F0D98C` | Promo banner background                        |
| `surface`      | `#f2f5f0` | Image placeholder backgrounds, subtle fills    |
| `white`        | `#FFFFFF` | Main page background                           |
| `black`        | `#1a1a1a` | Primary body text                              |
| `gray`         | `#666666` | Secondary text, nav links                      |
| `gray-light`   | `#999999` | Tertiary text, labels                          |

### Typography

- **Logo:** EB Garamond Italic, ~52px, color `sage`. No tagline.
- **Section headings:** EB Garamond Italic, ~28px, color `sage`. Used for page titles and the newsletter heading.
- **Body font:** Inter (Google Fonts) or system sans-serif stack (`'Segoe UI', Helvetica, Arial, sans-serif`). Weight 300–400.
- **Nav links:** 13px, regular case (not uppercase), weight 400.
- **CTAs:** Underlined text links in `sage` for product actions (e.g., "Add to cart", "Book now"). Solid `sage` background buttons only for primary actions (Subscribe, Send Message, Add to Cart on product detail page).

### Design Principles

- Minimal and airy — almost all white, no heavy dark sections
- Generous whitespace between all sections (36–40px padding)
- Thin 1px divider lines (`#f0f0f0`) between sections
- Borderless product cards — image + text floating on white
- Heart symbols (♡) for personality touches
- Natural image placeholder spots throughout (hero, product covers, service images, feature icons)
- Mobile-first responsive design

## Site Structure

### Shared Layout (all pages)

**Top Bar:**
- Left: social media links (Instagram, TikTok, YouTube)
- Right: "Log in" link + cart icon (🛒)
- Style: 10px text, color `gray-light`, bottom border `#f0f0f0`

**Logo:**
- Centered, EB Garamond Italic, 52px, color `sage`
- Padding: 30px top, 18px bottom

**Navigation:**
- Centered horizontal links: Home · Ebook · Services · About · Contact
- 13px, regular case, 32px gap between items
- Active page: color `black` weight 500; inactive: color `gray`
- Bottom border `#f0f0f0`

**Footer:**
- Social media links (color `sage-light`)
- Payment method badges: Visa, Mastercard, PayPal, Apple Pay (color `sage-light` on `surface` background)
- Copyright: "© 2026 Rae Cartiae · Privacy Policy" (color `gray-light`)

### Page 1: Home

1. **Promo banner** — background `mustard-light`, centered text in `sage`, 12px. Used for announcements (e.g., "New Ebook Out Now — Your Complete 4C Hair Care Guide ♡").
2. **Hero image** — full-width placeholder. Large image area (~240px height in mockup, full viewport height on production). Space for Rae's photo or natural hair imagery.
3. **Featured section** — heading "Featured" in `sage-light`, uppercase, letter-spacing 4px. Mustard divider line below. 3-column grid showing:
   - The 4C Hair Bible (ebook) — image, title, subtitle, price, "Add to cart" link
   - 1-on-1 Consultation — image, title, subtitle, price, "Book now" link
   - Hair Styling Session — image, title, subtitle, price, "Book now" link
4. **Newsletter signup** — heading "Let's stay connected ♡" in EB Garamond Italic, 22px, `sage`. Subtext in `gray-light`. Inline email input + "Subscribe" button (background `sage`, white text).
5. **Footer** (shared)

### Page 2: Ebook

1. **Page title** — "The 4C Hair Bible" in EB Garamond Italic, 28px, `sage`. Subtitle below.
2. **Product layout** — two-column split:
   - Left: large ebook cover image placeholder (fills full height)
   - Right: title (22px), format label ("Digital Download — PDF" in `sage-light`), price (24px), description paragraph, feature checklist (✓ items), and **Add to Cart** button (solid `sage` background, white text, 14px padding)
3. **"What's Inside" section** — heading in `sage-light` uppercase. 3-column grid with icon/image placeholders and labels: "Daily Routines", "Product Guide", "Styling Tips" (content adjustable by Rae).
4. **Footer** (shared)

### Page 3: Services

1. **Page title** — "Services" in EB Garamond Italic, 28px, `sage`. Subtitle: "Expert hair care tailored to you".
2. **Service rows** — alternating image/text layout for visual rhythm:
   - **Row 1 (image left):** 1-on-1 Consultation — image placeholder, title, description, price, "Add to cart" link
   - **Row 2 (image right):** Hair Styling Session — same structure, image on opposite side
   - **Row 3 (image left):** Custom Hair Care Plan — same structure
   - Thin divider lines between rows
3. **Extensibility:** adding a new service = adding another alternating row. No code changes to the layout component, just data.
4. **Footer** (shared)

### Page 4: Contact

1. **Page title** — "Get in Touch" in EB Garamond Italic, 28px, `sage`. Subtitle: "Questions, bookings, or just to say hello ♡".
2. **Contact form** — centered, max-width 480px. Fields:
   - Name (text input)
   - Email (email input)
   - Subject (text input)
   - Message (textarea, ~100px height)
   - **Send Message** button (solid `sage` background, white text, full-width)
3. **Social links section** — "Or find me on social media" with underlined links to Instagram, TikTok, YouTube.
4. **Footer** (shared)

## Tech Stack

| Layer          | Technology                    | Purpose                                    |
| -------------- | ----------------------------- | ------------------------------------------ |
| Framework      | Next.js 15 (App Router)       | Pages, routing, SSG/SSR, API routes        |
| Styling        | Tailwind CSS                  | Utility-first CSS, responsive design       |
| E-commerce     | Snipcart                      | Drop-in shopping cart, checkout, payments   |
| Fonts          | Google Fonts                  | EB Garamond (logo), Inter (body)           |
| Contact form   | Next.js API route or Formspree| Email form submissions to Rae              |
| Deployment     | Vercel                        | Hosting, CI/CD, preview deployments        |
| Icons          | Lucide React (optional)       | Social media icons, UI icons               |

## Shopping Cart Flow (Snipcart)

1. Each purchasable item (ebook, services) has Snipcart `data-item-*` attributes on its Add to Cart button.
2. Clicking "Add to Cart" opens the Snipcart slide-out cart panel.
3. User can review items, adjust quantity, or remove items.
4. "Checkout" triggers Snipcart's hosted checkout flow.
5. Payment provider configured in Snipcart dashboard (Stripe, PayPal, etc. — to be decided later).
6. For the ebook: Snipcart supports digital goods — after purchase, buyer receives a download link via email.
7. For services: after purchase, Rae follows up manually to schedule (or a future booking integration).

## Responsive Behavior

- **Desktop (1024px+):** full layout as described above — multi-column grids, side-by-side product layouts.
- **Tablet (768–1023px):** 2-column grids reduce to 2 columns, service rows stack image above text.
- **Mobile (<768px):** single column throughout. Logo scales down slightly. Nav collapses to hamburger menu. Product detail stacks vertically (image on top, details below). Service rows stack vertically.

## File Structure (Planned)

```
src/
  app/
    layout.tsx          # Shared layout: top bar, logo, nav, footer
    page.tsx            # Home page
    ebook/
      page.tsx          # Ebook product page
    services/
      page.tsx          # Services listing page
    contact/
      page.tsx          # Contact form page
    api/
      contact/
        route.ts        # Contact form submission handler
  components/
    TopBar.tsx          # Social links + login + cart
    Logo.tsx            # EB Garamond italic logo
    NavBar.tsx          # Navigation links
    Footer.tsx          # Footer with socials, payment icons, copyright
    ProductCard.tsx     # Reusable product/service card (home page grid)
    ServiceRow.tsx      # Alternating image/text service row
    NewsletterSignup.tsx# Email signup section
    ContactForm.tsx     # Contact form with validation
    PromoBanner.tsx     # Announcement banner
    SnipcartButton.tsx  # Wrapper for Snipcart add-to-cart attributes
  lib/
    products.ts         # Ebook and service data (title, price, description, image)
  styles/
    globals.css         # Tailwind directives, Google Fonts import, Snipcart overrides
public/
  images/               # Placeholder directory for Rae's images
tailwind.config.ts      # Custom colors (sage, mustard palette)
```

## Data Model

Products and services are defined as static data in `lib/products.ts` — no database needed.

```ts
type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;         // path to image in /public/images
  type: 'ebook' | 'service';
  features?: string[];   // for ebook "what's inside" section
  format?: string;       // e.g., "Digital Download — PDF"
};
```

## Out of Scope

- User authentication / accounts (login link is a placeholder for future)
- Blog / content pages
- Booking/scheduling integration (services are cart-based for now; Rae follows up manually)
- Payment provider setup (deferred — Snipcart configured later)
- SEO optimization beyond basic meta tags
- Analytics integration
