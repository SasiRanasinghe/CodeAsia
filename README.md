# CodeAsia Landing Page — v2 Cinematic Edition

A production-ready, cinematic elite-tier landing page for **CodeAsia**, engineered to match the aesthetic quality of Stripe, Vercel, and Linear.

---

## ✨ What's New in v2

### Animations
- **SVG Logo Draw-On** — Framer Motion `pathLength` animation draws the logo strokes on page load
- **Magnetic Buttons** — Spring-physics cursor tracking on all primary CTAs
- **LayoutId Tab Transitions** — Smooth sliding pill indicator on nav and service tabs (Framer Motion `layoutId`)
- **Scroll-triggered Reveals** — Every card/section uses `whileInView` with `viewport={{ once: true, margin: "-100px" }}`
- **AnimatePresence** — Smooth enter/exit on project filter cards, testimonial carousel, form states, FAQ accordion, tech panel
- **Hero Stagger** — `staggerChildren` spring animation for headline, subtext, and CTAs

### New Sections
| Section | Description |
|---|---|
| 📊 **Scope Calculator** | Interactive platform/screen/speed selector with live timeline + budget estimate |
| 🗂 **Case Studies** | 6 project cards with animated category filter (All / Web App / Mobile / Enterprise / Cloud) |
| ⚙️ **Tech Stack Matrix** | 8 clickable tech tiles — click to reveal why each tool was chosen |
| 💬 **Testimonial Carousel** | 4 client testimonials with auto-play, dot nav, and prev/next controls |
| ❓ **FAQ Accordion** | 6 animated height-expansion questions with spring-eased open/close |

### Design Polish
- **Glassmorphism** — `backdrop-filter: blur(16px)` on all cards, nav, and overlays
- **Gradient borders** — CSS `padding-box / border-box` trick for coral→violet border glow
- **Coral/Violet gradient scrollbar** — 5px wide, coral-to-violet, matches brand
- **Ambient orbs** — Blurred radial gradient blobs subtly animate behind sections
- **Floating tech badges** — Orbit in the hero section with staggered float animations
- **Color-coded project cards** — Each case study has a unique accent color and top-border glow

---

## 🛠 Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 18 + TypeScript (strict) |
| Build | Vite 5 with manual chunk splitting |
| Styling | Tailwind CSS 3 + custom CSS utilities |
| Animation | **Framer Motion 11** (LayoutGroup, AnimatePresence, useSpring, useMotionValue, useInView) |
| Data Fetching | TanStack React Query v5 |
| UI Primitives | Radix UI (Dialog, Dropdown, Tabs, Tooltip, Accordion) |
| Routing | Wouter |
| Fonts | Inter + Space Grotesk + JetBrains Mono (Google Fonts) |

---

## 🚀 Quick Start

```bash
# 1. Unzip and enter the project
unzip codeasia-landing-v2.zip && cd codeasia-v2

# 2. Install dependencies
npm install

# 3. Start the dev server (opens at http://localhost:3000)
npm run dev

# 4. Type-check
npm run type-check

# 5. Build for production
npm run build

# 6. Preview production build locally
npm run preview
```

---

## 📁 Project Structure

```
codeasia-v2/
├── index.html                  # HTML entry with full meta/OG tags
├── vercel.json                 # Vercel SPA routing + security headers
├── vite.config.ts              # Vite + manual chunk splitting
├── tsconfig.json               # TypeScript strict config
├── tailwind.config.js          # Full custom token system
├── postcss.config.js
├── package.json
├── public/
│   ├── favicon.svg             # Gradient coral diamond SVG favicon
│   └── _redirects              # Netlify SPA routing
└── src/
    ├── main.tsx                # Entry + QueryClientProvider
    ├── App.tsx                 # Complete landing page (single file)
    └── index.css               # Global styles, design tokens, animations
```

---

## 🎨 Design System

### Color Palette
| Token | Hex | Usage |
|---|---|---|
| Coral | `#FF4D5A` → `#FF8C60` | Primary CTA, accent, highlights |
| Violet | `#7C3AED` → `#A855F7` | Secondary accent, gradient endings |
| Background | `#060810` | Deep midnight — darker than v1 |
| Text Primary | `#E2E4EF` | Headlines, body |
| Text Muted | `#5B5F75` | Descriptive copy |
| Text Subtle | `#3F4255` | Labels, metadata |
| Border | `rgba(255,255,255,0.07)` | Glass card borders |

### Typography
| Role | Family | Usage |
|---|---|---|
| Display | Space Grotesk | All H1–H3, brand name, phase numbers |
| Body | Inter | Body copy, UI labels, form text |
| Mono | JetBrains Mono | Tech stack icons, code references |

### Animation Philosophy
- **Spring physics** everywhere: `type: "spring", stiffness: 100, damping: 20`
- **Once-only reveals**: `viewport={{ once: true, margin: "-100px" }}`
- **Magnetic buttons**: `useMotionValue` + `useSpring` for cursor-tracking pull
- **LayoutId transitions**: Framer Motion's shared layout for tab indicators

---

## 🌐 Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel --prod
```
`vercel.json` handles SPA routing and cache headers automatically.

### Netlify
`public/_redirects` handles SPA routing. Build command: `npm run build`, publish dir: `dist`.

### Docker
```dockerfile
FROM node:20-alpine AS builder
WORKDIR /app
COPY . .
RUN npm ci && npm run build

FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/nginx.conf
EXPOSE 80
```

---

## 🔄 Next.js App Router Migration

All components use `"use client"` and are fully compatible with Next.js 14+.

1. Copy `src/App.tsx` → `app/page.tsx`
2. Replace Google Fonts `@import` in `index.css` with `next/font/google` in `app/layout.tsx`
3. Remove `vite.config.ts`, `postcss.config.js` is shared
4. Install same npm dependencies
5. `tailwind.config.js` works unchanged — update `content` paths for Next.js structure

---

## ♿ Accessibility

- All interactive elements have visible focus states
- Color contrast ratios meet WCAG AA for text on dark backgrounds
- `prefers-reduced-motion` respected via Framer Motion's global `reducedMotion` setting
- Semantic HTML throughout (`nav`, `section`, `footer`, `h1–h3`, `button`, `label`)
- Form inputs have associated `label` elements
- SVG logo has `aria-label`
