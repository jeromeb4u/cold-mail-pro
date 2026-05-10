# ColdMailPro — Specification

## 1. Concept & Vision

ColdMailPro is an AI-powered cold email platform for freelancers and agencies who need to land clients fast. The product promise: turn a prospect's name, company, and goal into a personalized cold email sequence in seconds. The vibe is sharp, dark, and conversion-obsessed — like a sales machine built by someone who hates sales paperwork.

## 2. Design Language

### Aesthetic
Dark-mode SaaS, high-contrast, conversion-focused. Think Stripe meets a high-end agency portfolio — but with orange fire.

### Color Palette
| Role        | Hex       |
|-------------|-----------|
| Background  | `#0f0f0f` |
| Surface     | `#1a1a1a` |
| Border      | `#2a2a2a` |
| Primary     | `#f97316` |
| Secondary   | `#ffffff` |
| Success     | `#22c55e` |
| Text        | `#fafafa` |
| Muted       | `#a3a3a3` |

### Typography
- **Font:** Inter (Google Fonts)
- **Weights:** 400, 500, 600, 700, 800

### Motion
- Subtle fade-in on scroll (CSS only)
- Hover transitions on buttons/cards (150ms ease)
- No JS-heavy animations

## 3. Layout & Structure

### Page Sections (top to bottom)
1. **NavBar** — sticky, logo left, nav links center, Login + CTA right
2. **Hero** — full-width, headline + sub + CTA button + mock preview
3. **Email Preview** — interactive mock showing input → output flow
4. **Features Grid** — 6 feature cards in 3×2 grid
5. **How It Works** — 4-step horizontal flow
6. **Stats Bar** — 3 numbers (emails sent, reply rate, users)
7. **Testimonials** — 3 cards, freelancers/agency owners
8. **Pricing** — 3 tiers, middle highlighted
9. **CTA Banner** — final conversion push
10. **Footer** — logo, links, copyright

### Responsive
- Desktop: max-w-6xl centered
- Tablet: 2-col grids collapse to 1-col
- Mobile: full stack

## 4. Features & Interactions

### Email Preview Section
- 3 input fields: Prospect Name, Company, Goal
- "Generate" button (orange, primary)
- On click: mock delay → reveal generated email card with subject + body + CTA
- Subject line shown as pill/tag; body as readable text; CTA as button

### NavBar
- Logo: "ColdMailPro" with orange accent on "Pro"
- Links: Features, Pricing (smooth scroll anchors)
- Login: ghost/outline button
- Try Free: solid orange button

### Pricing Cards
- Hover: slight scale + border glow
- "Most Popular" badge on Growth tier
- Feature list with checkmarks
- CTA button per tier

### Footer
- Simple 3-column: brand, product, legal
- Social icons (Twitter/X, LinkedIn, GitHub)

## 5. Component Inventory

### NavBar
- Default: transparent bg, blur on scroll (CSS only via sticky)
- States: normal, scrolled (surface bg)

### Button (Primary)
- Default: bg-orange-500, text-white, rounded-lg
- Hover: bg-orange-600, slight scale
- Active: bg-orange-700

### Button (Ghost)
- Default: border-white/20, text-white
- Hover: border-white/40

### Feature Card
- Surface bg, border, rounded-xl
- Icon (Lucide) + title + description
- Hover: border-primary/30

### Pricing Card
- Standard: surface bg, border
- Highlighted: border-primary, "Popular" badge

### Testimonial Card
- Surface bg, border, rounded-xl
- Avatar placeholder, name, role, quote

### Stats Number
- Big bold number (orange), label below

## 6. Technical Approach

### Stack
- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4 (`@import "tailwindcss"`, `@theme {}`)
- **Icons:** Lucide React
- **Font:** Inter via next/font/google

### File Structure
```
cold-mail-pro/
├── SPEC.md
├── package.json
├── next.config.js
├── tsconfig.json
├── postcss.config.js
├── .gitignore
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
```

### Build & Deploy
- `npm install`
- `npx vercel --yes`
- Output: production URL

## 7. Pricing Tiers

| Tier     | Price     | Emails/mo | Sequences | Team | Custom Domain |
|----------|-----------|-----------|-----------|------|---------------|
| Starter  | $29/mo    | 100       | No        | No   | No            |
| Growth   | $79/mo    | 500       | Yes       | No   | No            |
| Agency   | $199/mo   | Unlimited | Yes       | Yes  | Yes           |
