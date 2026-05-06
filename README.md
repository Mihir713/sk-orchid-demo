# Ambreen's Attire — Demo Website

**Client:** Ambreen's Attire (Brampton, ON)  
**Agency:** Midgrove Designs (midulan + mihir grover)  
**Status:** Demo complete — pitching client  
**Live URL:** http://localhost:8888 (development)

---

## Quick Start

```bash
cd ambreens-attire-project
npm install
npm run dev
# → http://localhost:8888
```

Build for production:
```bash
npm run build
npm run preview
```

---

## Project Overview

This is a demo website for Ambreen's Attire, a South Asian bridal boutique with two locations in Brampton, ON. The site serves as a pitch piece — something to show the client during an in-person meeting on an iPad.

**Key facts about the client:**
- Two locations: 1783 Steeles Ave W, Unit 8 & 6121 Mayfield Rd, Unit 23
- Phone: (647) 332-4444
- TikTok: 26.4K followers, 178K likes, @ambreensattire
- Google rating: 5.0★
- NO existing web presence (relies on TikTok/Instagram)
- Target: convert social media traffic into actual appointments

---

## Design System — "Regal Warmth" Theme

The entire site follows a cohesive design language:

### Colors
| Token | Value | Usage |
|-------|-------|-------|
| `--color-gold` | #B8860B | Primary — headings, accents, gradients |
| `--color-gold-light` | #D4A853 | Light gold — gradients, secondary accents |
| `--color-burgundy` | #800020 | Brand accent — CTAs, highlights, special sections |
| `--color-cream` | #FFF8F0 | Page background — warm, inviting base |
| `--color-ivory` | #FFFFF0 | Card backgrounds, contrast areas |
| `--color-warm-black` | #1C1C1C | Body text — softer than pure black |
| `--color-rose-gold` | #B76E79 | Gradient accents, decorative elements |
| `--color-emerald` | #1B5E20 | Secondary accent, location cards |

### Typography
- **Headings:** Playfair Display (Google Fonts) — serif, editorial feel
- **Body:** Inter (Google Fonts) — clean, readable sans-serif
- **Accent text:** Cormorant Garamond (Google Fonts) — elegant, decorative

### Visual Patterns
- **Ornament dividers:** `◆` and `✦` characters between sections
- **Gold gradients:** `gold-gradient` utility class (linear gradient from gold → rose-gold → gold-light)
- **Burgundy gradients:** `burgundy-gradient` for contrasting CTAs
- **Card hover:** subtle lift + gold shadow (`card-hover` class)
- **Pattern borders:** decorative diamond-pattern backgrounds

---

## Site Structure

### Pages / Sections (single-page app)

1. **Navbar** — Fixed, transparent-to-solid on scroll, mobile hamburger menu
2. **Hero** — Full-screen with gradient background, social proof badges (5.0★, 26.4K followers, 178K likes), dual CTAs
3. **About / Our Story** — Brand narrative with stats (2 locations, 26K+ community, 5.0★ rating), feature cards
4. **Collections** — Filterable grid (All/Bridal/Formal/Traditional/Contemporary), each with icon, description, item list
5. **Look Builder** — Interactive feature: mix-and-match outfit/fabric/color/embellishment → generates custom look preview
6. **Wedding Timeline** — Step-by-step bridal journey (Dream It → Visit Us → Try On → Customize → Perfect It → Show Up), expandable cards
7. **Locations** — Two location cards with addresses, hours, features, Google Maps directions links
8. **Testimonials** — 4 testimonials + social proof bar (5.0★, 26.4K, 178K+), TikTok follow link
9. **Contact Form** — Lead capture: name, email, phone, location preference, occasion type, message
10. **Footer** — Brand, quick links, contact info, social links

---

## Technical Architecture

### Stack
- **Framework:** React 19 + Vite 6
- **Styling:** Tailwind CSS v4 (via @import in index.css)
- **Icons:** Lucide React
- **Fonts:** Google Fonts (Playfair Display, Inter, Cormorant Garamond)

### Component Structure
```
src/
├── App.jsx              # Root component, font loading
├── main.jsx             # React entry point
├── index.css            # Tailwind v4 config + custom utilities
├── theme.js             # Color/font token definitions (reference)
└── components/
    ├── Navbar.jsx       # Fixed nav with scroll state + mobile menu
    ├── Hero.jsx         # Full-screen hero with gradients + badges
    ├── About.jsx        # Brand story + stats grid
    ├── Collections.jsx  # Filterable collection cards
    ├── LookBuilder.jsx  # Interactive look builder (state management)
    ├── WeddingTimeline.jsx # Step-by-step timeline (expandable)
    ├── Locations.jsx    # Dual location cards with hours
    ├── Testimonials.jsx  # Social proof + testimonial grid
    ├── ContactForm.jsx   # Lead capture form with validation
    └── Footer.jsx       # Multi-column footer with links
```

### Key Implementation Details

**Navbar scroll behavior:** Transparent → white background with shadow on scroll (50px threshold). Uses window scroll event listener.

**Look Builder state:** Each category (outfit/fabric/color/embellishment) stores selected value. "Generate My Look" only activates when all 4 categories have selections.

**Wedding Timeline:** Click any step to expand it (activeState). On mobile, steps collapse/expand with chevron controls.

**Collections filter:** Click category buttons to filter cards. "All" shows everything.

**Contact Form:** Simple controlled form with validation. On submit, shows success state (no backend — for demo purposes).

---

## Pitch Strategy Notes

### What to present
- Open on iPad at http://localhost:8888 (or deployed URL)
- Walk through: Hero → Collections → Look Builder → Timeline → Locations
- Let them interact with the Look Builder — hands-on experience sells
- End at Contact Form → "This is what we built for you"

### Pricing (from pitch document)
- **Website build:** $2,500 one-time
- **Domain (.ca):** $25/year (included)
- **Hosting + maintenance:** $100/month
- **Year 1 total:** $3,725

### Why this works
- One bridal booking ($2K–$5K) pays for the entire website
- No Shopify fees (shopify = $624+/year + transaction fees)
- Custom design vs template limitations
- Local agency advantage (in-person meetings, understand the market)

---

## Deployment Plan

### Option A: Vercel (recommended)
```bash
# Push to GitHub first (see below)
npx vercel deploy --prod
```

### Option B: Custom domain
1. Buy `ambreensattire.ca` (~$25 from namespro.ca or namecheap)
2. Point DNS to Vercel
3. Demo lives at `www.ambreensattire.ca`

### Option C: ngrok (quick share)
```bash
ngrok http 8888
```

---

## GitHub Setup (for collaboration with mihir)

### Creating the private repo
```bash
cd ~/Downloads/ambreens-attire-project
git init
git add .
git commit -m "Initial: Ambreen's Attire demo website"

# Create private repo on GitHub (via CLI or web UI)
gh repo create midgrove/ambreens-attire --private
gh remote add origin git@github.com:midgrove/ambreens-attire.git
git push -u origin main
```

### Sharing with mihir grover
1. Go to repo → Settings → Collaborators
2. Add mihir's GitHub username
3. He can clone: `git clone git@github.com:midgrove/ambreens-attire.git`

---

## Future Enhancements (post-pitch)

### If they say yes:
- [ ] Replace placeholder content with real product photos
- [ ] Add actual pricing for specific outfits
- [ ] Build out the Look Builder with real inventory items
- [ ] Add Google Analytics / SEO meta tags
- [ ] Connect Contact Form to actual email (emailjs or backend)
- [ ] Add Instagram/TikTok feed integration
- [ ] Build out a blog for SEO content

### If they say no:
- Keep as portfolio piece / case study
- Adapt template for next client (other South Asian boutiques in GTA)

---

## Files Reference

| File | Purpose |
|------|---------|
| `index.html` | HTML entry point with meta tags, OG tags, favicon |
| `package.json` | Dependencies (react, vite, tailwindcss, lucide-react) |
| `vite.config.js` | Dev server config (port 8888) |
| `src/index.css` | Tailwind v4 theme config + custom utility classes |
| `src/theme.js` | Color/font token reference (not imported, for documentation) |
| `src/App.jsx` | Root component + Google Fonts loader |
| `src/main.jsx` | React entry point |
| `src/components/*.jsx` | Individual page components |

---

## Notes for Mihir (cofounder)

Welcome aboard! Here's what you need to know:

1. **This is a client demo** — Ambreen's Attire hasn't been pitched yet. Everything here is draft content and could change based on the conversation.

2. **The site is intentionally rich** — last time we built a simpler version and it felt too template-y. This version has:
   - Detailed brand storytelling (not generic boutique copy)
   - Interactive features (Look Builder, Wedding Timeline)
   - Real client data (addresses, phone, TikTok stats, ratings)
   - Specific collections tied to South Asian bridal fashion

3. **Design decisions were intentional:**
   - Gold/burgundy/cream palette = regal, warm, South Asian bridal aesthetic
   - Playfair Display headings = editorial, premium feel
   - Ornament dividers (◆ ✦) = subtle cultural reference without being cliché
   - Every section includes real client data, not lorem ipsum

4. **Tech is straightforward:** React + Tailwind v4 + Vite. No build complexity. Anyone with basic React knowledge can modify it.

5. **Next steps after pitching:**
   - If yes → populate with real photos, connect form to email, deploy to custom domain
   - If no → adapt as portfolio piece for next client

6. **Pricing is negotiable** — the $2,500 figure came from GTA market research but the actual pitch conversation will determine final numbers.

---

*Built with ♥ for Ambreen's Attire — Brampton, ON*  
*Midgrove Designs — midulan + mihir grover*
