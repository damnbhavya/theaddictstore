# Product Requirements Document
## The Addict — theaddict.store

**Version:** 1.0
**Owner:** Bhavya (Website Developer / Freelance)
**Client:** The Addict (clothing brand)
**Last updated:** July 2026

---

## 1. Purpose of this Document

This PRD defines what is being built, in what order, using what technology, and why each decision was made. It is the single source of truth for scope across all build stages. Every stage below is shippable and demoable on its own — the site is never "half-broken" between stages.

---

## 2. Brand & Domain

| Item | Value |
|---|---|
| Brand name | **The Addict** |
| Domain | **theaddict.store** |
| Logo | Not finalized — placeholder wordmark used until final logo is delivered |
| Industry | D2C clothing / streetwear |

**Design direction (from client):** Denim/blue-led, edgy, Gen-Z coded, funky — not monochrome, one dominant brand color with supporting secondary colors, bold expressive typography.

---

## 3. Design System

### 3.1 Color Palette

The brand needs one unmistakable "signature" color the way Claude has its orange. Given the name and the denim direction, that anchor is a deep, saturated denim blue — everything else supports it.

| Role | Name | Hex (starting point) | Usage |
|---|---|---|---|
| **Primary / Brand** | Addict Blue | `#1E3A8A` (deep indigo-denim) | Logo, primary buttons, nav accents, links |
| Primary — bright variant | Denim Pop | `#3B5FE0` | Hover states, active states, highlights |
| **Secondary / Accent** | Rust Pop | `#FF5A1F` | "Notify me" CTA, sale tags, badges — the pop-color that breaks the blue |
| Secondary support | Acid Yellow | `#E8FF3D` | Sparingly — "New Drop" tags, micro-accents, never large surfaces |
| Neutral — dark | Ink Black | `#0B0B0D` | Text, dark backgrounds, footer |
| Neutral — light | Bone White | `#F5F3EE` | Page background (off-white, not pure white — keeps the funky/worn feel) |
| Neutral — grey scale | Grit Grey | `#8A8A8E` | Secondary text, borders, disabled states |

#### Dark Theme Surface Palette

The site supports a dark/light theme toggle. In dark mode, brand colors (Addict Blue, Rust Pop, Acid Yellow) stay the same — they're already high-saturation and pop well on dark surfaces. Text and interactive elements that use Addict Blue in light mode shift to Denim Pop in dark mode for better contrast against dark backgrounds.

| Role | Name | Hex | Usage |
|---|---|---|---|
| Dark background | Dark BG | `#0C0C0E` | Main page background in dark mode |
| Dark card/surface | Dark Surface | `#161618` | Input fields, cards, elevated sections in dark mode |
| Dark elevated | Dark Elevated | `#1E1E21` | Hover states, popovers, dropdowns in dark mode |
| Dark primary text | Dark Text | `#E8E6E1` | Primary text in dark mode (dimmed bone-white) |
| Dark secondary text | Dark Muted | `#6E6E73` | Secondary/placeholder text in dark mode |

**Rule of thumb:** Addict Blue dominates ~60% of brand surfaces, Bone White/Ink Black form the base 30%, Rust Pop and Acid Yellow are used as the remaining ~10% for emphasis only. Never let two accent colors (Rust + Acid) sit adjacent at equal visual weight — one always leads.

*Exact hex values are a starting proposal — once the final logo is delivered, colors should be re-checked against it for consistency, but the roles (1 dominant, 1 hero-accent, 1 sparing-accent, neutrals) should stay fixed.*

### 3.2 Typography

Gen-Z streetwear reads as: bold display headlines, tight tracking on uppercase labels, clean and legible body text underneath. Recommended pairing (both free, self-hostable via `next/font`, no external CDN dependency):

- **Display / Headings:** `Bricolage Grotesque` (bold/extrabold weights) — has the funky, slightly irregular character that reads as intentional rather than generic-Helvetica.
- **Body text:** `Inter` or `General Sans` (regular/medium) — needs to stay highly legible for product descriptions, checkout, and long-form text like policies.
- **Utility/Labels:** A monospace, e.g. `JetBrains Mono` or `Space Mono`, uppercase, letter-spaced — for SKU tags, size labels, "IN STOCK" badges, price tags. This is a classic streetwear-label device (think care-tag / hangtag typography) and reinforces the "Addict" branding without needing the final logo.

**Type scale (base 16px):** Hero H1 ~64–80px (mobile ~36–44px), Section H2 ~40px, H3 ~28px, Body ~16–18px, Labels/Tags ~12px uppercase tracked +0.05em.

### 3.3 Visual/Motion Language

- Bold, high-contrast blocks over soft gradients — no glassmorphism, no glow effects (keeps it street/utility rather than generic SaaS)
- Moderately rounded corners (`rounded-md`, `rounded-xl` for large cards) rather than extremely sharp or fully rounded. No floating pill navigation — Navbar and Footer must stick to the screen edges.
- Denim/texture motifs are welcome in **imagery and product photography treatment**, not baked into UI chrome — don't put a denim texture behind buttons or text, keep UI surfaces clean and let photography carry the texture
- Micro-interactions: subtle hover scale/skew on product cards, marquee/ticker text for drops or announcements (a common streetwear-site device) is a good fit
- **Entry animations:** Blur-to-focus reveal (elements enter with `blur(10px)` and resolve to sharp, combined with vertical slide) and typewriter/text-cycling effects on taglines. These give the site a premium, cinematic first impression without feeling gimmicky — each element sharpens into view rather than just fading in.
- Motion library: Framer Motion (already used in the personal portfolio, consistent skill reuse)

### 3.5 Copywriting Tone

- All UI copy, subheadings, and microcopy must read as natural, human-written text - never generic or AI-generated sounding.
- Tone is direct, slightly irreverent, and streetwear-native. Speak like the brand's audience, not at them. Examples: "We didn't start this to blend in" over "Bold. Edgy. Unapologetically real."
- Error messages, form labels, and system text should feel conversational, not robotic. Example: "That doesn't look like a real email" over "Please enter a valid email address."
- SEO meta descriptions should still be clear and keyword-rich, but written like a human would pitch the brand to a friend.

### 3.4 Design Constraints (hard rules)

- No glassmorphism
- No gradients as primary surfaces (fine only as a subtle photo overlay if needed)
- No glow/neon shadow effects
- **No em dashes (`U+2014`) anywhere on the site** - in copy, meta tags, comments, or UI text. Use hyphens, pipes, periods, or rewrite the sentence instead. This is a hard global rule across all stages.
- **Mobile-first, pixel-perfect on every screen size.** Design starts at 375px (mobile) and must look intentional and polished at every breakpoint: small phones (320-375px), regular phones (375-428px), tablets (768px), laptops (1024-1280px), desktop monitors (1440-1920px), large/ultrawide monitors (2560px+), and TVs. Use explicit Tailwind breakpoints (`sm`, `md`, `lg`, `xl`, `2xl`) with appropriate padding, font sizes, max-widths, and spacing at each tier. No layout should feel "stretched" or "cramped" at any viewport.
- **Dark/light theme toggle is supported from Stage 0 onwards.** The toggle is user-controlled (manual button in navbar), defaults to system preference on first visit, and persists the choice in `localStorage`. Dark theme uses the surface palette defined in S3.1. Theme transitions use a 350ms ease for background, text, and border colors to avoid jarring flashes. An inline `<script>` in `<head>` reads the stored preference before first paint to prevent flash of wrong theme (FOUC).
- **No browser-default UI for form validation.** All forms use `noValidate` and handle validation in JavaScript with custom-styled inline error messages matching the brand design system. Never show browser-native popups, tooltips, or validation bubbles.
- Accessibility floor: WCAG AA contrast minimum on all text, all interactive elements keyboard-navigable

---

## 4. Technology Stack (confirmed)

| Layer | Technology | Recommended version (as of July 2026) | Why |
|---|---|---|---|
| Frontend | Next.js | **16.2.x / 16.3.x** (Turbopack default, Node 20+ required) | Full UI control, SSR/SEO, image optimization |
| UI library | React | **19.x** (paired with Next.js 16) | Required by Next.js 16, Server Components |
| Language | TypeScript | **6.x for now** (see note below on TS 7) | Type safety across frontend + backend |
| Backend / Commerce | Medusa | **v2.17.x** (current v2 line) | Products, orders, inventory, customers, admin — no Shopify subscription |
| Runtime | Node.js | **24.x (Active LTS)** | Node 20 reached end-of-life in April 2026 — do not build on it. Node 22 is Maintenance LTS (fine as a fallback); Node 24 is the current Active LTS and the safer default for a new project starting today |
| Database | Supabase PostgreSQL | Latest managed Postgres (Supabase auto-manages version) | Managed, backed up, decoupled from VPS |
| Cache / Queue | Redis | Latest stable (7.x) | Required by Medusa v2 for event bus, workflows, caching |
| Styling | Tailwind CSS | **v4.x** | Utility-first CSS, matches frontend-design conventions |
| Image/Asset storage | Cloudflare R2 | N/A (managed service) | S3-compatible, no egress fees, cheap |
| Deployment | Coolify on Hetzner VPS | Latest Coolify release, Docker Engine current stable | Self-hosted Vercel/Railway alternative, Docker-based |
| DNS/CDN | Cloudflare | N/A (managed service) | Free, fast, pairs with R2 |
| Payments | Razorpay / Cashfree | Latest SDK/API version per provider docs | No subscription, transaction-fee only |
| Shipping | Shiprocket | Latest API version per Shiprocket docs | Courier aggregation, COD support, tracking |
| Transactional email | Resend (via Medusa notification module) | Latest `resend` npm package | Order confirmations, shipping updates |
| Auth | Google OAuth (via Medusa customer auth) | N/A (protocol-based) | Low-friction signup, no password management |
| Monitoring | Sentry + UptimeRobot (free tier) | Latest `@sentry/nextjs` SDK | Error tracking + uptime alerts from day one |
| Analytics | GA4 + Meta Pixel | N/A (managed service) | Standard for ad-driven D2C brands |
| Search (MVP) | Postgres full-text search | Built into Supabase Postgres | Sufficient for small catalog; revisit Meilisearch only if catalog grows large |
| Version control | GitHub | N/A | Source of truth, triggers Coolify deploys |

### 4.1 Note on TypeScript 7 (important for whoever/whatever writes the code)

TypeScript 7.0 reached general availability on **July 8, 2026** — it's a from-scratch native port of the compiler to Go, and it is genuinely fast (Microsoft's own benchmarks show roughly 8–12x faster full builds). However, **it should not be adopted for this project yet**, for one concrete reason: TypeScript 7.0 shipped without the stable programmatic compiler API that tools depend on — that API isn't expected until TypeScript 7.1. This means ecosystem tooling several parts of this stack likely touch (ESLint's TypeScript plugin, certain framework template tooling, codegen tools) is not guaranteed compatible with 7.0 yet.

**Practical instruction for the AI coding agent or any developer on this project:** pin `typescript` to the latest stable **6.x** release for now. Re-evaluate TypeScript 7 once 7.1 ships and once `typescript-eslint` and other tooling in this project's dependency tree explicitly confirm support — don't upgrade opportunistically mid-build.

### 4.2 General instruction on versions

Software versions move fast and this document will age. **Before scaffolding the project, whoever is building it (developer or AI agent) should check the actual latest stable release of each package at that moment** rather than trusting the version numbers above verbatim — treat this table as "what was current in July 2026 and the reasoning for the choice," not a permanently pinned lockfile. The one hard rule that shouldn't change based on "latest": always use an LTS/stable line for Node.js in production, never a Current/odd-numbered release, and never a framework's release-candidate or beta for anything client-facing.

---

## 5. Build Stages

The project ships in stages. Each stage is a complete, working deliverable — nothing is left half-built and shipped.

---

### **Stage 0 — Coming Soon Page** *(current stage)*

**Goal:** A live, branded placeholder at theaddict.store that captures interested customers' emails before the real store exists — zero ongoing hosting cost.

**What it includes:**
- Single-page site with a split layout: prominent "COMING SOON" typography on the left, sign-up card on the right.
- Full-width fixed navbar with placeholder wordmark + dark/light theme toggle, marquee ticker, full-width footer with social links.
- Fully responsive, matches the design system above (Addict Blue + Bone White base in light mode, Dark BG + Dark Surface base in dark mode, Rust Pop CTA button in both)
- Dark/light theme toggle with system-preference default and localStorage persistence
- SEO meta tags (title, description, keywords) + Open Graph + Twitter Card tags — copy written in natural, non-AI tone
- Entry animations: blur-to-focus reveal on all hero elements (staggered), typewriter effect cycling through brand taglines in monospace, marquee ticker for announcements

**Tech for this stage specifically (kept separate from the main stack since Medusa/Hetzner isn't needed yet):**

| Piece | Choice | Why |
|---|---|---|
| Hosting | Cloudflare Pages | Free, unlimited bandwidth, pairs natively with the domain's Cloudflare DNS |
| Frontend | Static Next.js (or plain HTML/CSS/JS) | No backend dependency, fastest possible load |
| Email capture API | Cloudflare Worker | Free tier (100k requests/day) — no server to manage |
| Email storage | Cloudflare D1 (serverless SQLite) | Free tier, structured storage, trivial to export as CSV or migrate straight into Medusa's customer/newsletter list in Stage 1 — avoids throwaway infrastructure |
| Spam protection | Cloudflare Turnstile | Free CAPTCHA alternative, prevents bot-filled email lists |

**Why this approach over alternatives:** A third-party form tool (Mailchimp embed) would be zero-code but locks the design to their widget's look, which breaks the custom Gen-Z aesthetic. A full Hetzner VPS this early means paying for and maintaining infrastructure a coming-soon page doesn't need. Cloudflare's free tier gives full design control and zero cost, and the captured emails migrate cleanly into the real system later — nothing is thrown away when Stage 1 launches.

**Definition of done:** theaddict.store resolves live, is mobile-responsive, submitting an email stores it in D1 and shows a success state, and Turnstile blocks obvious bot submissions.

---

### **Stage 1 — Core Storefront**

**Goal:** The real store goes live — customers can browse and view products, but not yet check out (that's Stage 3).

**Infrastructure setup:**
- Hetzner VPS provisioned, Docker + Coolify installed
- Medusa v2 backend deployed, connected to Supabase Postgres + Redis
- Next.js frontend deployed via Coolify
- Cloudflare R2 connected for product images
- Domain fully cut over from the Stage 0 Cloudflare Pages site to the new Coolify-hosted app

**Storefront features:**
- Homepage: hero section, highlighted/featured products, active discounts/promo banner if any
- Navbar: logo, category links, search icon, account icon, cart icon (cart functional in UI, checkout arrives Stage 3)
- Product listing pages (by category/collection)
- Product detail pages: images, variant selection (color/size), price, **size guide component** (see below), stock status
- Collections pages

**Shipped from day one (per client requirement — not deferred):**
- **Search:** Postgres full-text search across product name/description/category — sufficient for a launch catalog, upgrade path to Meilisearch documented but not built until catalog size demands it
- **SEO:** dynamic sitemap.xml, robots.txt, per-product meta tags + Open Graph tags, JSON-LD `Product` structured data (so Google can show price/availability in search results directly)
- **Analytics:** GA4 + Meta Pixel wired into page views, product views, and add-to-cart events (even though checkout isn't live yet, view/interest events matter for later ad retargeting)
- **Monitoring:** Sentry for frontend + backend error tracking, UptimeRobot pinging the live site and Medusa health endpoint
- **Size chart / size guide component:** a reusable modal/drawer component pulling size data per product category (tees vs. pants will have different measurement fields) — built once, reused across all product pages

**Why size guide ships now, not later:** Every clothing product page needs it before it can be called "done" — building product pages without it means revisiting every single page later. Cheaper to build it into the product-page template from the start.

**Definition of done:** A visitor can land on the homepage, browse categories, open a product, see accurate size guidance, and the whole flow is tracked in GA4/Sentry and indexable by Google.

---

### **Stage 2 — Accounts & Engagement**

**Goal:** Customers can create accounts and save things.

- Google OAuth login (via Medusa customer auth module)
- Customer account area: saved name, saved addresses
- Wishlist: custom Medusa module (`customer_id` + `product_id` table — Medusa has no native wishlist) with a heart-icon toggle on product cards/pages
- Cart: persisted per logged-in customer (guest cart also supported, merges on login)

**Why after Stage 1, not before:** Accounts are only valuable once there's a catalog to save things from. Building auth against an empty store adds no testable value and delays the more urgent storefront work.

**Definition of done:** A customer can sign in with Google, add products to a wishlist and cart, and see both persist across sessions/devices.

---

### **Stage 3 — Checkout & Payments**

**Goal:** Customers can actually buy something.

- Checkout flow: address selection/entry, order summary, payment method selection
- Razorpay/Cashfree integration (online payments)
- COD (Cash on Delivery) as a payment option, since it materially affects conversion for Indian D2C apparel
- Order confirmation page + order stored in Medusa

**Definition of done:** A real (test-mode, then live) end-to-end purchase can be completed and appears correctly in Medusa admin.

---

### **Stage 4 — Shipping & Fulfillment**

**Goal:** Orders become real shipments.

- Shiprocket integration: automatic shipment creation on order confirmation
- Courier/rate selection logic
- Customer-facing order tracking page pulling live Shiprocket status
- Shipping policy enforcement in checkout (serviceable pin codes, COD availability by zone)

**Definition of done:** A confirmed order automatically generates a Shiprocket shipment and the customer can track it from their account.

---

### **Stage 5 — Post-Purchase Operations**

**Goal:** Everything that happens *after* "order placed" is handled without manual client intervention.

- **Transactional email** via Resend, triggered off Medusa events: order confirmation, shipping update, delivery confirmation, password reset, welcome email
- **GST invoicing:** PDF generated on order completion, containing seller GSTIN/address, buyer details, per-line HSN codes, taxable value, CGST+SGST (same-state) or IGST (inter-state) split calculated automatically from seller vs. buyer state, and total invoice value. GST rate stored as a configurable field per product/HSN (not hardcoded), since rates are set by GST Council notification and can change.
- **Returns/exchange customer flow:** "Request Return" on order detail page → reason + return-or-exchange selection → request goes to Medusa admin for approval → on approval, Shiprocket reverse pickup triggered → refund processed through Razorpay/Cashfree on receipt

**Definition of done:** A completed order automatically emails the customer with a compliant invoice attached, and a return can be requested, approved, and refunded without a developer touching the database.

---

### **Stage 6 — Admin Handover & Launch Checklist**

**Goal:** The client can run the store without you in the room.

- Medusa Admin walkthrough/training for the client: adding products, managing inventory, viewing orders, issuing discounts/coupons
- Legal pages finalized and live: Privacy Policy, Terms of Service, Shipping Policy, Refund & Return Policy
- Payment gateway account fully approved and live (not test mode)
- Final QA pass: full purchase flow, return flow, mobile responsiveness, page speed check
- Handover doc: how to update products, how to update GST rates if they change, how to check for errors (Sentry), how to check uptime

**Definition of done:** Client can independently add a new product, run a discount, and see an order through to delivery.

---

### **Future / Post-Launch (not MVP, revisit after real traffic data)**

- Product reviews & ratings
- WhatsApp order notifications
- PWA / add-to-homescreen
- Meilisearch upgrade (only if catalog/search volume demands it)
- Social proof widgets, loyalty/rewards program

---

## 6. Open Items / To Confirm With Client

- Final logo delivery date — placeholder wordmark used in Stage 0 and Stage 1 until then
- GSTIN, registered business address & state, and business registration type
- Razorpay vs. Cashfree decision
- Return window length and who bears return shipping cost
- Whether Google Workspace / Zoho email is being set up on theaddict.store

---

## 7. Success Criteria (overall project)

- Site loads fast and doesn't lag under normal launch-day traffic (Core Web Vitals in the "Good" range on mobile)
- Zero data loss risk — database backups via Supabase, images durable in R2
- Client can operate day-to-day (products, orders, discounts) without developer involvement
- GST-compliant invoicing from the first real sale
- Infrastructure cost stays close to the original estimate (~₹600–1,000/month fixed, excluding transaction/shipping fees) until traffic genuinely demands scaling up the VPS
