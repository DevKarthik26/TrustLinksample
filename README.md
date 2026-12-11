# Trust Link – Heavy Equipment & Truck Spare Parts Website

A modern, responsive Next.js website for Trust Link, a leading UAE supplier of aftermarket spare parts for heavy machinery, trucks, and quarry equipment.

## 🚀 Quick Start

### Prerequisites
- **Node.js** 18+ (tested with v24.21.0)
- **npm** 9+ (tested with v11.19.0)

### Installation

```bash
# Navigate to project directory
cd TRUSTLINK_Pro1/Develpmt/trustlink

# Install dependencies
npm install

# Start development server
npm run dev
```

The site will be available at **http://localhost:3000**

### Production Build

```bash
# Build for production
npm run build

# Start production server
npm start
```

## 📁 Project Structure

```
trustlink/
├── public/
│   └── images/
│       ├── Brand_Logo.png          # Company logo (659×292)
│       └── Hero_img.avif           # Hero background image
├── src/
│   ├── app/
│   │   ├── api/contact/route.ts    # Contact form API endpoint
│   │   ├── globals.css             # Global styles + Tailwind v4 theme
│   │   ├── layout.tsx              # Root layout with metadata
│   │   └── page.tsx                # Main page composition
│   ├── components/
│   │   ├── Navigation.tsx          # Sticky header with mobile menu
│   │   ├── Hero.tsx                # Hero section with CTAs
│   │   ├── About.tsx               # About Trust Link section
│   │   ├── Products.tsx            # Products & Services grid
│   │   ├── WhyChooseUs.tsx         # 6 reasons to choose Trust Link
│   │   ├── Contact.tsx             # Contact form + info + map
│   │   └── Footer.tsx              # Footer with links & social
├── next.config.ts                  # Next.js configuration
├── postcss.config.mjs              # PostCSS config for Tailwind v4
├── tsconfig.json                   # TypeScript configuration
└── package.json                    # Dependencies & scripts
```

## 🎨 Design System

### Color Palette
| Name | Hex | Usage |
|------|-----|-------|
| Primary Dark | `#0A1C2F` | Header, footer, primary text |
| Primary Blue | `#1E3A5F` | Secondary backgrounds, accents |
| Accent Orange | `#E67E22` | CTAs, highlights, links |
| Accent Gold | `#F39C12` | Badge icons, subtle highlights |
| Gray Light | `#EDF2F7` | Section backgrounds |
| Gray Mid | `#CBD5E1` | Borders, dividers |
| Gray Dark | `#2D3E50` | Body text, secondary headings |
| White | `#FFFFFF` | Cards, form inputs |
| Black | `#111827` | High-contrast text |

### Typography
- **Font Family**: Inter (Google Fonts) – weights 300–800
- **Base Size**: 1rem (16px)
- **Line Height**: 1.5
- **Scale**: Modular scale via Tailwind utilities

### Spacing
- **Section padding**: `py-20` (5rem vertical)
- **Container max-width**: `max-w-7xl` (1280px)
- **Grid gaps**: `gap-6` / `gap-8` depending on breakpoint

## 🧩 Components

### Navigation (`Navigation.tsx`)
- Sticky header with scroll-aware background
- Logo link to home
- Desktop: horizontal nav + CTA button
- Mobile: hamburger menu with slide-down panel
- Active section highlighting via scroll spy
- Smooth scroll to sections

### Hero (`Hero.tsx`)
- Full-screen background image with dark gradient overlay
- Headline + supporting copy
- Three service badges (24/7 Support, UAE Express Delivery, Technical Sourcing)
- Dual CTAs: Primary (Contact Us) + Outline (View Products)
- Scroll indicator animation

### About (`About.tsx`)
- Two-column layout (text + image)
- Company description with value pills
- Feature list with checkmarks
- Floating "24/7 Support" callout card

### Products (`Products.tsx`)
- 4-column responsive grid (1/2/4 columns)
- Service cards with images, titles, descriptions
- Hover lift + scale animation
- "Request a Quote" CTA

### WhyChooseUs (`WhyChooseUs.tsx`)
- 3-column responsive grid of reason cards
- Icon + title + description per card
- Hover lift + shadow transition
- Icons rendered as inline SVGs

### Contact (`Contact.tsx`)
- **Form** (left): Name, Email, Phone, Message with validation
  - Client-side validation with inline errors
  - Server-side validation via API route
  - Loading/success/error states
  - Honeypot field for spam prevention
- **Info panel** (right): Address, phone, email, hours
- Embedded Google Maps iframe
- Accessible labels, ARIA attributes

### Footer (`Footer.tsx`)
- 4-column grid: Brand, Quick Links, Contact, Social
- Social links with SVG icons
- Copyright notice with current year

## 🔧 API Routes

### `POST /api/contact`
Handles contact form submissions.

**Request body:**
```json
{
  "name": "John Doe",
  "email": "john@company.com",
  "phone": "+971 50 123 4567",
  "message": "Inquiry about excavator parts..."
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Inquiry received successfully"
}
```

**Response (400):**
```json
{
  "error": "Missing required fields"
 }
```

## 🔌 Backend Integrations Needed

The contact form API route (`src/app/api/contact/route.ts`) is a **stub implementation**. Replace with one of:

| Option | Description | Setup |
|--------|-------------|-------|
| **Email Service** | SendGrid, Resend, Nodemailer, Postmark | Add API key, implement `sendEmail()` |
| **Database** | PostgreSQL (Prisma), MongoDB (Mongoose), Supabase | Add schema, create record |
| **CRM** | HubSpot, Salesforce, Pipedrive | Add webhook/API, create contact/lead |
| **Form Service** | Formspree, Netlify Forms, Typeform | Configure endpoint, remove custom API |
| **Slack/Teams** | Incoming webhook | Post to channel |
| **Zapier/Make** | Webhook to automation | Forward to 5000+ apps |

### Required Environment Variables
Create `.env.local` (not committed):

```env
# Email (example with Resend)
RESEND_API_KEY=re_xxxxxxxxxxxx
CONTACT_EMAIL=info@trustlink.ae

# Database (example with PostgreSQL)
DATABASE_URL=postgresql://user:pass@host:5432/db

# CRM (example with HubSpot)
HUBSPOT_API_KEY=xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx
```

## ♿ Accessibility

- Semantic HTML5 (`<header>`, `<main>`, `<section>`, `<footer>`, `<nav>`, `<article>`)
- ARIA labels on interactive elements
- Focus-visible outlines on all focusable elements
- Color contrast ratios meet WCAG AA
- Keyboard-navigable mobile menu
- Form labels associated with inputs
- `alt` text on all images
- Reduced motion respected via `@media (prefers-reduced-motion)`
- Live regions for form status announcements

## 📱 Responsive Breakpoints

| Breakpoint | Width | Layout Changes |
|------------|-------|----------------|
| Mobile | < 640px | Single column, stacked nav, full-width buttons |
| Tablet | 640–1023px | 2-column grids, side-by-side form/info |
| Desktop | ≥ 1024px | 3–4 column grids, horizontal nav |

## 🖼️ Image Optimization

- All remote images configured in `next.config.ts`
- Local images served from `/public/images`
- AVIF/WebP formats enabled
- Quality presets: 75, 85
- Lazy loading on below-fold images
- Priority loading on hero/logo
- Responsive `sizes` attributes

## 🧪 Testing Checklist

- [ ] Dev server starts without errors
- [ ] Production build completes (`npm run build`)
- [ ] All 5 sections render: Home, About, Products, Why Us, Contact
- [ ] Navigation links scroll to correct sections
- [ ] Mobile menu opens/closes
- [ ] Active section highlights on scroll
- [ ] Contact form validates required fields
- [ ] Contact form submits successfully
- [ ] Form shows success/error states
- [ ] Footer links navigate correctly
- [ ] Images load without console errors
- [ ] Page is responsive at 375px, 768px, 1024px, 1440px
- [ ] No TypeScript errors (`npm run build` passes)
- [ ] No console errors in browser DevTools

## 📦 Deployment

### Vercel (Recommended)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```
- Automatic HTTPS, CDN, edge functions
- Preview deployments for every push
- Environment variables in Vercel dashboard

### Docker
```dockerfile
FROM node:24-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

### Static Export (if no API routes needed)
Add to `next.config.ts`:
```ts
const nextConfig: NextConfig = {
  output: 'export',
  images: { unoptimized: true },
  // ...
}
```

## 🛠️ Development Notes

### Tailwind v4
Uses the new `@tailwindcss/postcss` plugin with CSS-first configuration in `globals.css`:
- `@theme` directive for design tokens
- `@layer` for component/utilities
- No `tailwind.config.js` needed

### TypeScript
Strict mode enabled. All components typed with React FC patterns.

### Path Aliases
- `@/*` maps to `src/*` (configured in `tsconfig.json`)

## 📄 License

© 2025 Trust Link Heavy Equipment Spare Parts Trading LLC. All rights reserved.

---

**Built with**: Next.js 16, React 19, TypeScript, Tailwind CSS v4