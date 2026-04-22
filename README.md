# Accredian Enterprise Page — Full Stack Developer Intern Assignment

🔗 **Live Demo:** [Deploy to Vercel](#deployment)  
📁 **GitHub:** Upload this repository to GitHub

---

## 🚀 Overview

A production-grade **partial clone** of [enterprise.accredian.com](https://enterprise.accredian.com/) built with **Next.js 15 App Router**, **Framer Motion**, and **Tailwind CSS**. Every section from the reference site is recreated with enhanced animations, scroll-based reveals, and a polished enterprise aesthetic.

---

## ✅ Sections Implemented

| Section | Description |
|---|---|
| **Navbar** | Sticky with scroll-blur glass effect, active link underline, mobile hamburger |
| **Hero** | Animated gradient blobs, floating stat cards, wave bars, dual CTA |
| **Track Record / Stats** | Animated counter numbers (scroll-triggered), spring hover effects |
| **Proven Partnerships** | Infinite auto-scrolling marquee with client logos (2 tracks, opposite directions) |
| **Accredian Edge** | Interactive timeline with 7 pillars, desktop horizontal + mobile grid |
| **Domain Expertise** | 7 domain cards with hover color glows and animated icons |
| **Course Segmentation** | 4 category cards with gradient image areas and floating circles |
| **CAT / Who Should Join** | Blue banner with audience grid + animated CAT Framework circles |
| **How It Works** | 4-step process flow with animated connector line |
| **Testimonials** | Auto-carousel with dot indicators + mini thumbnail cards |
| **FAQs** | Animated accordion with smooth expand/collapse |
| **Contact / Enquire** | Full lead capture form with client-side validation + success state |
| **Footer** | Multi-column links, social icons, scroll-to-top |

---

## 🛠️ Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS + custom CSS animations
- **Animations:** Framer Motion (scroll triggers, spring physics, stagger reveals)
- **Icons:** Lucide React
- **API:** Next.js Route Handlers (`/api/leads`)
- **Fonts:** DM Sans (Google Fonts)
- **Deployment:** Vercel

---

## ⚙️ Setup Instructions

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/accredian-enterprise.git
cd accredian-enterprise

# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

---

## 🚀 Deployment on Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Or connect your GitHub repo at vercel.com for auto-deploy
```

**Steps:**
1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com) → Import Project
3. Select the repository
4. Click Deploy (zero config needed — Next.js auto-detected)

---

## 📡 API Route

### `POST /api/leads` — Capture Lead

**Request body:**
```json
{
  "name": "John Doe",
  "email": "john@company.com",
  "phone": "+91 9876543210",
  "company": "Acme Corp",
  "industry": "Technology",
  "teamSize": "201-500",
  "message": "We need Gen-AI training for 300 engineers"
}
```

**Success response (201):**
```json
{
  "success": true,
  "message": "Thank you! Our team will reach out within 24 hours.",
  "id": "lead_1234567890"
}
```

### `GET /api/leads` — View Captured Leads (admin)

Returns all submitted leads. Add authentication before production use.

---

## 🎨 Approach Taken

### Design Philosophy
The goal was to exceed the reference design in polish and interactivity while maintaining the brand identity (blue `#1a6fe8`, white backgrounds, clean enterprise aesthetic). Every section uses **scroll-triggered entry animations** via Framer Motion's `useInView` hook.

### Animation Strategy
- **Hero:** Floating gradient blobs (CSS keyframes) + Framer Motion stagger reveals
- **Stats:** Scroll-triggered counter increment using `requestAnimationFrame`
- **Clients:** CSS `marquee` infinite scroll (two tracks, opposite directions)
- **Edge Timeline:** Spring-physics circle icons + animated SVG connector line
- **Cards:** Hover lift with `y: -8` + dynamic `box-shadow` color matching domain color
- **FAQs:** `AnimatePresence` + `height: 0 → auto` for smooth accordion
- **Testimonials:** `AnimatePresence` slide transitions between testimonials

### Component Architecture
Each section is a self-contained component in `/app/components/`, imported in `page.tsx`. All components use:
- `'use client'` directive for interactivity
- `useRef` + `useInView` for scroll triggers
- Props-driven (reusable patterns)

---

## 🤖 AI Usage Explanation

| Area | AI Tool | Contribution |
|---|---|---|
| **Component scaffolding** | Claude | Generated base structure for all 12+ sections |
| **Animation logic** | Claude | Framer Motion variants, stagger delays, spring configs |
| **API route** | Claude | Next.js Route Handler boilerplate with validation |
| **TypeScript types** | Claude | Interface definitions, event handler types |

**What I manually improved:**
- Tuned all animation timings and easing curves for feel
- Fixed TypeScript errors (lucide-react icon names, JSX dynamic components)
- Adjusted layout spacing and responsive breakpoints
- Crafted all copy, color values, and gradient combinations
- Structured the component architecture and file organization

---

## ⏱️ Improvements With More Time

1. **Database integration** — Replace in-memory leads store with PostgreSQL via Prisma or Supabase
2. **Email notifications** — Trigger confirmation emails via Resend or SendGrid on form submit
3. **Admin dashboard** — Password-protected `/admin` page to view and export leads
4. **CMS integration** — Connect to Sanity or Contentful for editable copy
5. **Animations** — Add parallax scrolling on hero, magnetic cursor on CTAs
6. **Performance** — Next.js Image optimization for all visuals, lazy loading sections
7. **Testing** — Add Jest + React Testing Library for component tests
8. **SEO** — `sitemap.xml`, `robots.txt`, structured data (JSON-LD)
9. **Analytics** — Integrate PostHog or Plausible for conversion tracking
10. **i18n** — Multi-language support with `next-intl`

---

## 📁 Project Structure

```
accredian-enterprise/
├── app/
│   ├── api/
│   │   └── leads/
│   │       └── route.ts          # Lead capture API
│   ├── components/
│   │   ├── Navbar.tsx            # Sticky nav with mobile menu
│   │   ├── HeroSection.tsx       # Hero with floating animations
│   │   ├── StatsSection.tsx      # Animated counters
│   │   ├── ClientsSection.tsx    # Infinite marquee logos
│   │   ├── EdgeSection.tsx       # Interactive timeline
│   │   ├── DomainSection.tsx     # Domain expertise grid
│   │   ├── CourseSegmentation.tsx# Course category cards
│   │   ├── CATSection.tsx        # CAT framework + who should join
│   │   ├── HowItWorksSection.tsx # 4-step process
│   │   ├── TestimonialsSection.tsx# Carousel testimonials
│   │   ├── FAQSection.tsx        # Accordion FAQs
│   │   ├── ContactSection.tsx    # Lead form + CTA
│   │   └── Footer.tsx            # Multi-column footer
│   ├── globals.css               # Custom animations + CSS vars
│   ├── layout.tsx                # Root layout + metadata
│   └── page.tsx                  # Main page assembly
├── public/
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── README.md
```

---

*Built with ❤️ for the Accredian Full Stack Developer Intern assignment.*
# 1. Navigate to the project folder
cd "c:\Users\arjun\OneDrive\Documents\PYTHON\accredian-enterprise"

# 2. Install dependencies (only needed first time or after adding packages)
npm install

# 3. Start the development server
npm run dev

