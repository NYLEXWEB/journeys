# Open Items & Pending Owner Inputs (`OPEN_ITEMS.md`)

This document tracks every provisional value, pending owner decision, asset replacement, and operational follow-up left cleanly structured in the **Journeys by Jibu Thomas** codebase so nothing relies on invented facts.

> Note: Image replacement slots across pages are documented separately in [`IMAGE_TODO.md`](./IMAGE_TODO.md).

---

## 1. Contact Details, Channels & Legal Address (`src/config/siteConfig.ts`)

| Field | Current Provisional Value | Status / Action Needed |
| :--- | :--- | :--- |
| Primary Phone / WhatsApp | `+91 94470 00123` (`919447000123`) | **TODO (Owner)**: Replace provisional number in `src/config/siteConfig.ts` (`siteConfig.contact`) with Jibu Thomas's verified business line. Also note one remaining phone occurrence in `src/lib/seo.ts:21` was left untouched as SEO structured data is out of scope. |
| Official Enquiry Email | `contact@journeysbyjibuthomas.com` | Active default in `siteConfig.contact.email`. A one-line comment inside `src/config/siteConfig.ts` explains how to switch to `hello@journeysbyjibuthomas.com` once live. |
| Street / Office Address | `Calicut (Kozhikode), Kerala, India` | **TODO (Owner)**: Add verified street address / registration office details if required for legal notices once finalized. |
| Social Channels | Instagram, Facebook, YouTube, X, Threads (`""`) | Empty strings (`""`) in `siteConfig.social`. The **"Follow Our Journeys"** strip and Footer automatically show only non-empty verified URLs; fill URLs in `siteConfig.social` (and/or CMS Footer Manager) once channels are live. |
| External Review Profiles | Google Business Profile & TripAdvisor links (`""`) | Empty strings (`""`) in `siteConfig.reviewProfiles`. Populate real profile URLs once verified. |

---

## 2. Founder Portraits & Authentic Photography

- **Founder portrait (`siteConfig.founderMedia.portraitUrl` / CMS `about.jibuImage`)**:
  - Placeholder Fort Kochi image has been removed from `/`, `/about`, and `/journeys`; a calm typographic `JT` fallback card is rendered until Jibu supplies an authentic portrait.
  - Extra founder gallery slots (`siteConfig.founderMedia.galleryUrls`) are supported cleanly on `/about#jibu`.
- **Remaining Photography Slots**: See [`IMAGE_TODO.md`](./IMAGE_TODO.md) for the complete slot-by-slot replacement list (Destinations, 14 Journeys, 13 Experiences, About, Hero/Curtains, Travel Journal). Note that `traditional-cuisine.webp` and `luxury-resort-stay.webp` are active only as interim in-repo matches for *Malabar Food Trails* (`08`) and *Wellness & Restorative Escapes* (`13`) until real owner photos are supplied.

---

## 3. Verified Traveller Reviews (`src/data/reviews.ts`)

- `VERIFIED_REVIEWS_DATA` in `src/data/reviews.ts` is intentionally empty (`[]`) with zero fabricated names, quotes, star ratings, or badges.
- The `GoogleReviews` homepage band stays hidden (`returns null`) until real verified reviews are added in `src/data/reviews.ts` (each with `id, name, source, rating, excerpt, date, link`) or published via the CMS Reviews Manager, OR external profile links are populated in `siteConfig.reviewProfiles`.

---

## 4. Legal & Policy Pages (`src/data/policies.ts`)

All 5 policies carry clear `"Draft, pending owner approval"` notices (`effectiveDate`):

- `/privacy-policy` — **Draft, pending owner approval**
- `/terms-and-conditions` — **Draft, pending owner approval**
- `/booking-policy` — **Draft, pending owner approval**
- `/cancellation-refund-policy` — **Draft, pending owner approval**
- `/cookie-policy` — **Draft, pending owner approval**

**Action Needed (Owner / Legal)**: Review and approve cancellation schedule windows, deposit ratios, force majeure / monsoon disruption clauses, governing law / jurisdiction (Calicut/Kozhikode courts), and privacy contact email in `src/data/policies.ts` or via Admin CMS Policies Manager (`/admin/jibu`).

---

## 5. Place-Name Spellings & Destination Verifications (`src/data/destinations.ts`)

Verified across all 25 destinations; confirm owner preference for dual naming:
- **Alleppey (`alleppey`)** displayed as `Alleppey (Alappuzha)` — confirm whether shorter `Alleppey` or dual form is preferred across cards and meta.
- **Kozhikode (`kozhikode`)** displayed as `Kozhikode (Calicut)`.
- **Chikmagalur (`chikmagalur`)** displayed as `Chikkamagaluru (Chikmagalur)` — official civic rename vs. common travel usage.
- **Coorg / Mysore**: Kept `Coorg` (`region: Kodagu Coffee Highlands`) and `Mysore` (`Mysuru` is the modern civic spelling; let owner confirm preference).
- **Thekkady / Kumarakom / Kovalam / Varkala / Munnar / Wayanad / Kannur / Thalassery / Kasaragod & Bekal / Vagamon / Athirappilly / Thiruvananthapuram / Ooty / Kodaikanal / Madurai / Rameswaram / Hampi / Coonoor / Valparai**: Spellings verified accurately against Indian regional usage.

---

## 6. Journey & Planner Operational Notes

- **4-Step Planner Notification Delivery (`POST /api/enquiries`)**:
  - Currently persists enquiries reliably to **MongoDB (`EnquiryModel`)** AND a local JSON fallback store (`data/enquiries-backup.json` or runtime fallback), viewable inside **Admin -> Enquiries (`/admin/jibu`)**, with duplicate protection, email/phone validation, rate limiting, and honeypot (`website`).
  - **TODO (Owner / Infrastructure)**: No outbound SMTP / Resend email service credential is configured in `.env.local` yet. Enquiries are safely stored in MongoDB and visible in the admin dashboard, or can trigger transactional email forwarding to `siteConfig.contact.email` once an email provider (e.g., Resend or SMTP) is configured in environment variables.
- **Live MongoDB Seed Sync (`npm run seed` / CMS)**:
  - `src/lib/seedData.ts` now sources `INITIAL_DESTINATIONS`, `INITIAL_EXPERIENCES`, `INITIAL_JOURNEYS`, and `INITIAL_JOURNAL` directly from the updated codebase definitions (`14` journeys, `13` experiences, `25` destinations, `5` journal articles, honest FAQ wording).
  - Wait: if a live production MongoDB instance already holds older seeded documents (`nature-wildlife-circuit`, `coastal-escapes`, `"Fleet & Drivers"`, `919847030110`), run the admin dashboard review / database seed refresh carefully or clear/update existing CMS records via `/admin/jibu` so live MongoDB content matches the refined copy and IDs cleanly.

---

## 7. Security, Auth & Database Backup / Recovery

- **Admin Auth (`/admin/jibu`)**: Protected by HTTP-only signed session cookie (`SESSION_SECRET`) and verified via `/api/auth/*`; write routes (`POST /api/content/reorder`, enquiry listing `GET /api/enquiries`, etc.) verify `getAdminSession()`. Ensure strong production `ADMIN_*` credentials and a unique 32+ character `SESSION_SECRET` are set in Vercel/hosting environment variables (never commit secrets).
- **Database Backup & Recovery Notes**:
  - Enable automated daily snapshots + Point-in-Time Recovery (PITR) on MongoDB Atlas for the `journeys` database (`websitecontents`, `enquiries`, `destinations`, `experiences`, `journeys`, `journals`, `faqs`, `policies`, `reviews`).
  - Before bulk CMS updates or re-seeding, export collections using `mongodump --uri="$MONGODB_URI" --out=backups/jbjt-$(date +%Y%m%d)` and verify recovery quarterly via `mongorestore`.
- **Out-of-Scope Confirmation**:
  - SEO metadata titles/descriptions, canonical URLs, `sitemap.ts`, `robots.ts`, JSON-LD schemas (`src/lib/schemas.ts`, `src/lib/seo.ts`), URL redirects, GA4, Google Search Console, and GTM were deliberately left untouched as requested.
