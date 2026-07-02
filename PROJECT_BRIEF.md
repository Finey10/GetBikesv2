# GET-BIKES — MASTER PROJECT BRIEF FOR ANTIGRAVITY

> Paste this whole document into Antigravity as persistent project context before asking it to edit or extend the site. Re-paste it (or keep it pinned) whenever you start a new session, since it encodes decisions that must stay consistent across every future edit.

---

## 1. WHAT THIS PROJECT IS

Get-Bikes is a **real commercial business website**, not a demo, not a college project, not an e-commerce store, not a bike marketplace.

Its job is to generate:
- Customer service enquiries
- Dealership/franchise leads
- Brand credibility

It is the digital storefront for a real two-wheeler business operating in **Bangalore, Mysore, and Mandya (Karnataka, India)**, run by a **single manager** who personally handles every enquiry and technician assignment.

**Antigravity must treat every future instruction through this lens: does this change serve lead generation and brand trust, or does it just look "cool"? If a requested change conflicts with the business model below, flag it before implementing.**

---

## 2. THE OPERATING LOGIC (do not break this)

The website must never suggest instant/automatic booking. Real workflow:

```
Customer requests service
   ↓
Manager receives enquiry
   ↓
Manager calls customer
   ↓
Manager manually assigns technician
   ↓
Technician completes service
   ↓
Customer submits feedback
```

**Copy rules:**
- Use "Schedule Service" / "Request Service" — never "Book Now" or "Confirm Booking"
- Always pair a request action with: *"Our manager will contact you shortly."*
- Never imply real-time technician availability, live chat with technicians, or instant confirmation.

This applies to every service-related CTA, form, and confirmation screen site-wide.

---

## 3. TECH STACK (do not introduce alternatives without asking)

| Layer | Choice |
|---|---|
| Frontend | HTML5, CSS3, Vanilla JavaScript (no frameworks unless explicitly requested) |
| Data / Backend | Firebase Firestore |
| File storage | Firebase Storage |
| Auth | Firebase Authentication — **admin/manager only**, customers never log in |
| Automation | Self-hosted n8n (for notifications, e.g. new enquiry → WhatsApp/email alert to manager) |
| Hosting | Vercel |
| Domain | GoDaddy |

**Hard rule: nothing customer-facing is ever hardcoded if it can change over time.** Vehicles, products, brands, services, testimonials, hero banners, and future EV models must all be Firestore-driven so the manager can add/edit/remove them from the Admin Panel without touching code.

---

## 4. DESIGN SYSTEM

**Positioning:** premium tech startup, not a traditional dealership. Reference points for *inspiration only* — never copy layouts or assets: Tesla, Apple, Nothing, Rivian, Ducati, KTM.

**Palette**
- Primary: Black
- Secondary: Dark Gray
- Accent: Bright Orange `#FF6A00`
- Glassmorphism panels, rounded corners, soft shadows, subtle orange glow effects, smooth gradients

**Typography:** large, confident headline type; generous whitespace; strong visual hierarchy.

**Motion (use, don't overuse):**
- Fade-in on load
- Scroll reveal
- Smooth scrolling
- Hover lift on cards/buttons
- Glass navbar (blurs on scroll)
- Floating particles (sparingly, hero only)
- Background zoom on hero media
- Animated stat counters
- Smooth section transitions

Every animation should feel intentional and elegant, never gimmicky or performance-costly. If Antigravity proposes new animations, they should follow this same restrained, cinematic tone.

---

## 5. SITE MAP & PAGE REQUIREMENTS

### Home
- Full-bleed cinematic hero, background image/video
- Headline: **"Ride the Future."**
- Primary CTAs: `Explore Vehicles`, `Schedule Service`
- Sections pulling live data: featured vehicles, approved testimonials, animated stats

### About
Company story, vision, mission, why Get-Bikes exists — static content page, editable via Admin > Settings if possible.

### Services *(highest priority page)*
Cards for: Doorstep Service, Workshop Service, General Service, Engine Repair, EV Service, Bike Wash, Insurance Assistance.
- Each card: premium illustration/icon, short description, "Schedule Service" CTA
- Data source: Firestore `services` collection (manager-editable)

### How It Works
Visual 5-step timeline matching the operating logic in Section 2 exactly (Schedule → Manager Contact → Technician Assigned → Serviced → Feedback).

### Vehicles (single unified page — not separate Bike/EV pages)
- Filters: All / Petrol / Electric / Featured
- Brand filters: Honda, TVS, Hero, Suzuki, Bajaj, Triumph, KTM, Get-Bikes
- Get-Bikes' own EV line (GB07 and future models) always shown under **Featured**
- Cards generated dynamically from Firestore `vehicles` collection — new vehicles appear automatically, no code changes needed

### Riding Essentials
Categories: Helmets, Jackets, Gloves, T-Shirts, Caps, Accessories — Firestore-driven `products` collection, manager can add more later. This is a catalog/showcase, not a checkout flow (reinforce: not e-commerce).

### Dealership
Premium lead-gen section: investment tiers, benefits, business opportunity copy, application form → writes to Firestore `dealership_applications`.

### Track My Request
Customer enters a Request ID (format `GB-YYMMDD-####`, e.g. `GB-240702-1023`).
Displays live status pulled from Firestore: `Received → Manager Contacted → Scheduled → Completed`.

### Feedback
Star rating (1–5) + comment, tied to a completed service request. Only feedback marked "approved" by the manager appears on the homepage/testimonials.

### Locations
Cards for Bangalore, Mysore, Mandya — embedded Google Maps, business hours per location.

### Contact
Phone, WhatsApp, Email, Business Hours, Social links.

### Admin Panel (manager-only, behind Firebase Auth)
Pages: Dashboard, Vehicles, Products, Brands, Services, Service Requests, Track Requests, Dealership Applications, Feedback, Settings.

Manager capabilities:
- Add / Edit / Delete Vehicle (with image upload to Firebase Storage)
- Add / Edit Riding Essentials
- Approve/reject Feedback before it goes public
- Update a Service Request's status (drives the Track My Request page)

Every admin action must reflect on the public site immediately (or on next load) with zero code changes.

---

## 6. FIRESTORE COLLECTIONS (baseline — confirm/extend with Antigravity as needed)

- `vehicles` — brand, model, type (petrol/electric), price, images[], featured (bool), specs
- `products` — category (helmet/jacket/etc.), name, price, images[], description
- `services` — name, description, icon, active (bool)
- `service_requests` — customerName, phone, requestId, service, location, status, timestamps
- `dealership_applications` — name, phone, email, city, investmentTier, message
- `feedback` — requestId, rating, comment, approved (bool), customerName
- `testimonials` (or derived from approved `feedback`) — shown on Home
- `hero_banners` — image/video URL, headline override, active (bool)
- `locations` — city, address, mapEmbedUrl, businessHours

Antigravity should propose exact field names/types before writing security rules, and should always add Firestore security rules so only authenticated admin can write to management collections, while public read access is scoped to what's genuinely public.

---

## 7. CODING CONVENTIONS

- Reusable, componentized HTML sections (partials/includes pattern, since this is vanilla — use consistent naming)
- Maintainable CSS architecture (CSS variables for the color system in Section 4, BEM or similarly consistent naming)
- Clean vanilla JS — no inline scripts scattered across pages, group Firebase calls into a shared `firebase-config.js` / `data-service.js` layer
- Mobile-first, fully responsive
- Prioritize performance: lazy-load images, avoid heavy animation libraries, keep Lighthouse scores high

---

## 8. HARD "DO NOT" LIST

- Do NOT imply automatic/instant booking anywhere
- Do NOT build this as an e-commerce checkout flow
- Do NOT hardcode vehicles, products, brands, services, testimonials, or banners
- Do NOT let customers authenticate — auth is admin-only
- Do NOT copy layouts/assets from Tesla/Apple/Nothing/Rivian/Ducati/KTM — inspiration only
- Do NOT overuse animation to the point of hurting performance or feeling gimmicky

---

## 9. HOW TO USE THIS WITH ANTIGRAVITY

1. Paste this document as project context/system instructions before your first edit request in a session.
2. When asking Antigravity to build or edit a specific page/feature, reference the exact section above (e.g. "Per Section 5, build the Track My Request page against the `service_requests` schema in Section 6").
3. If Antigravity suggests something that conflicts with Sections 2 or 8, ask it to reconcile before proceeding.
4. Keep this file itself updated as decisions evolve (e.g. once real Firestore field names are finalized, update Section 6 so future sessions stay consistent).