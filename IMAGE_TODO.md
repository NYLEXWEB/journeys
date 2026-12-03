# IMAGE_TODO.md — Journeys by Jibu Thomas (JBJT)

Inventory of image and video slots across the website requiring authentic owner-supplied photographs.  
**Rule:** Do not use synthetic faces, AI approximations of mismatched landmarks, or unverified web images. Drop the replacement file at the target path or update the corresponding asset path in CMS / data files.

---

## 1. Founder & About Slots (`src/config/siteConfig.ts`, `src/components/AboutUs.tsx`, `src/app/about/page.tsx`)

| Page | Item | Current File | Problem | Subject Needed | Target Path / Filename |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Homepage / About | Meet Jibu Thomas — Portrait | *(Hidden / text-led fallback)* | Previously used fishing-net scene (`fort-kochi-heritage.webp`); real founder portrait needed | Authentic high-resolution portrait of Jibu Thomas (warm natural light, shoulders-up) | `/images/about/jibu-thomas-portrait.jpg` |
| About (`/about#jibu`) | Founder with Guests | *(Hidden optional slot)* | Extra founder gallery slot awaiting real photo | Jibu Thomas welcoming or conversing with guests in Kerala | `/images/about/jibu-with-guests.jpg` |
| About (`/about#jibu`) | Founder with Local Hosts | *(Hidden optional slot)* | Extra founder gallery slot awaiting real photo | Jibu Thomas with homestay owners, boat crew, or plantation hosts | `/images/about/jibu-local-hosts.jpg` |
| About (`/about#jibu`) | Founder Itinerary Planning | *(Hidden optional slot)* | Extra founder gallery slot awaiting real photo | Jibu Thomas working on routes or maps in Calicut / Fort Kochi | `/images/about/jibu-planning-route.jpg` |
| Homepage / About | Our Story Featured Photo | `/images/generated/tea-plantation-approach.webp` | Generic generated hillside asset shared across tea hill slots | Authentic Western Ghats / Kerala landscape photographed for JBJT | `/images/about/our-story.jpg` |

---

## 2. Homepage Hero & Curtain Media (`Hero.tsx`, `CurtainVideoReveal.tsx`, `CurtainImageReveal.tsx`)

| Page | Item | Current File | Problem | Subject Needed | Target Path / Filename |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Homepage | Hero Slide 1 — Highlands | `/video/video-1.mp4` (+ `video-1-poster.webp`) | Stock/existing footage; check bright daylight grading for lightness | Crisp dawn mist over Munnar / Western Ghats tea slopes | `/video/video-1.mp4` |
| Homepage | Hero Slide 2 — Sanctuary | `/video/video-2.mp4` | Stock/existing footage | Calm Kerala backwater boat glide in soft morning light | `/video/video-2.mp4` |
| Homepage | Hero Slide 3 — Coastlines | `/video/video-4.mp4` | Stock/existing footage | Peaceful Arabian Sea coast (Bekal, Marari, or Varkala cliffs) | `/video/video-4.mp4` |
| Homepage | Hero Slide 4 — Traditions | `/video/video-5.mp4` | Stock/existing footage | Cultural arts / heritage scene from Fort Kochi or North Kerala | `/video/video-5.mp4` |
| Homepage | Curtain Banner — "Mornings Above the Mist Line" | `/images/generated/hero-kerala.webp` | Reuses generated hero image | Wide misty Western Ghats valley / plantation veranda photograph | `/images/banners/mornings-above-mist-line.jpg` |

---

## 3. Destinations Directory (`src/data/destinations.ts` — 25 Destinations)

| Page | Item | Current File | Problem | Subject Needed | Target Path / Filename |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Destinations | Kozhikode (Calicut) | `/images/DESTINATIONS/6.jpg` | Reuses Fort Kochi Chinese fishing-net photo | Kozhikode beach sunset / Kallayi river / Beypore uru shipyard | `/images/DESTINATIONS/kozhikode.jpg` |
| Destinations | Kannur | `/images/DESTINATIONS/7.jpg` | Reuses Varkala cliff photo | Drive-in Muzhappilangad beach, St. Angelo Fort, or Theyyam (respectful cultural photo) | `/images/DESTINATIONS/kannur.jpg` |
| Destinations | Thalassery | `/images/DESTINATIONS/6.jpg` | Reuses Fort Kochi fishing-net photo | Thalassery Fort & coastal sea bridge/pier | `/images/DESTINATIONS/thalassery.jpg` |
| Destinations | Kasaragod & Bekal | `/images/DESTINATIONS/8.jpg` | Reuses lighthouse beach scene | Iconic sweeping coastal ramparts of Bekal Fort | `/images/DESTINATIONS/bekal.jpg` |
| Destinations | Vagamon | `/images/DESTINATIONS/1.jpg` | Reuses Munnar tea hill image | Vagamon pine forest or rolling green meadows | `/images/DESTINATIONS/vagamon.jpg` |
| Destinations | Athirappilly | `/images/DESTINATIONS/2.jpg` | Reuses Wayanad / reservoir forest scene | Athirappilly waterfalls surrounded by Sholayar rainforest | `/images/DESTINATIONS/athirappilly.jpg` |
| Destinations | Thiruvananthapuram | `/images/DESTINATIONS/8.jpg` | Reuses Kovalam lighthouse photo | Napier Museum architecture or heritage Padmanabhapuram/city boulevard | `/images/DESTINATIONS/thiruvananthapuram.jpg` |
| Destinations | Kodaikanal | `/images/DESTINATIONS/10.jpg` | Shows mountain railway instead of Kodaikanal | Kodaikanal star-shaped lake, pine forests, or Pillar Rocks | `/images/DESTINATIONS/kodaikanal.jpg` |
| Destinations | Coonoor | `/images/DESTINATIONS/9.jpg` | Reuses Ooty mountain railway image | Coonoor tea estates, Sim's Park, or Nilgiri ridge views | `/images/DESTINATIONS/coonoor.jpg` |
| Destinations | Valparai | `/images/DESTINATIONS/10.jpg` | Shows mountain railway instead of Anamalai plateau | Valparai tea estate slopes or rainforest ghat bends | `/images/DESTINATIONS/valparai.jpg` |
| Destinations | Madurai | `/images/DESTINATIONS/11.jpg` | Shows houseboat/canal instead of Madurai | Meenakshi Amman Temple gopurams or flower market | `/images/DESTINATIONS/madurai.jpg` |
| Destinations | Rameswaram | `/images/DESTINATIONS/12.jpg` | Shows houseboat/canal instead of Rameswaram | Pamban sea bridge or Ramanathaswamy Temple colonnade | `/images/DESTINATIONS/rameswaram.jpg` |
| Destinations | Mysore | `/images/DESTINATIONS/14.jpg` | Shows plantation instead of Mysore | Mysore Palace architecture or Devaraja market scene | `/images/DESTINATIONS/mysore.jpg` |
| Destinations | Chikmagalur | `/images/DESTINATIONS/15.jpg` | Shows beach instead of coffee hills | Mullayanagiri misty coffee hills & estate trails | `/images/DESTINATIONS/chikmagalur.jpg` |
| Destinations | Hampi | `/images/DESTINATIONS/16.jpg` | Shows houseboat instead of Hampi | Vittala stone chariot & boulder-strewn Vijayanagara ruins | `/images/DESTINATIONS/hampi.jpg` |

---

## 4. Journeys (`src/data/journeys.ts` — 14 Journey Categories)

| Page | Item | Current File | Problem | Subject Needed | Target Path / Filename |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Journeys | Bespoke Kerala Holidays (`06`) | `/images/TRAVEL WITH JIBU/24.jpg` | Reuses Journey `01` image | Authentic mixed Kerala tea & backwater planning scene | `/images/journeys/bespoke-kerala.jpg` |
| Journeys | Private Chauffeur-Driven Journeys (`07`) | `/images/WAYS TO TRAVEL & STAYS/29.jpg` | Shared with Ways to Travel card `01` | Private chauffeur opening car door along scenic Western Ghats road | `/images/journeys/private-chauffeur.jpg` |
| Journeys | Malabar & North Kerala Journeys (`08`) | `/images/DESTINATIONS/6.jpg` | Uses Fort Kochi fishing-net image for Malabar | Bekal Fort, Beypore uru boat, or Malabar coastal heritage | `/images/journeys/malabar-north-kerala.jpg` |
| Journeys | Senior-Friendly Journeys (`09`) | `/images/WAYS TO TRAVEL & STAYS/31.jpg` | Shared with Ways to Travel card `03` | Calm accessible heritage veranda or lakeside walk | `/images/journeys/senior-friendly.jpg` |
| Journeys | Slow Travel & Immersive Journeys (`10`) | `/images/CURATED EXPERIENCES/23.jpg` | Shared with Village Experience `07` | Morning tea/coffee on heritage homestay veranda overlooking palms | `/images/journeys/slow-travel.jpg` |
| Journeys | Solo Traveller Journeys (`11`) | `/images/TRAVEL WITH JIBU/25.jpg` | Reuses Romantic Couples image for Solo Traveller | Independent traveller walking Fort Kochi lanes or backwater deck | `/images/journeys/solo-traveller.jpg` |
| Journeys | Luxury & Boutique Holidays (`12`) | `/images/WAYS TO TRAVEL & STAYS/30.jpg` | Shared with Handpicked Stays card `02` | Planters' bungalow courtyard or lakeside boutique pool terrace | `/images/journeys/luxury-boutique.jpg` |
| Journeys | Private Day Tours & Short Breaks (`13`) | `/images/CURATED EXPERIENCES/17.jpg` | Shared with Backwaters Experience `01` | Country boat canoe or heritage port day excursion | `/images/journeys/private-day-tours.jpg` |
| Journeys | Special Interest Journeys (`14`) | `/images/WAYS TO TRAVEL & STAYS/32.jpg` | Shared with Ways to Travel card `04` | Birdwatching / culinary / cultural fieldwork scene | `/images/journeys/special-interest.jpg` |

---

## 5. Curated Experiences (`src/data/experiences.ts` — 13 Themes)

| Page | Item | Current File | Problem | Subject Needed | Target Path / Filename |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Experiences | Malabar Food Trails (`08`) | `/images/generated/traditional-cuisine.webp` *(active in-repo interim match)* | Replace interim kitchen spread with dedicated Kozhikode / Thalassery food photo | `/images/experiences/malabar-food-trails.jpg` |
| Experiences | Local Markets & Walking Tours (`09`) | `/images/CURATED EXPERIENCES/20.jpg` | Reuses Culture & Heritage image `20.jpg` | Morning spice godown, flower bazaar, or Jew Town walking lane | `/images/experiences/local-markets-walks.jpg` |
| Experiences | Traditional Art & Cultural Performances (`10`) | `/images/CURATED EXPERIENCES/20.jpg` | Reuses Culture & Heritage image `20.jpg` | Classical Kathakali stage portrait / Kalaripayattu performance | `/images/experiences/art-cultural-performances.jpg` |
| Experiences | Photography Journeys (`11`) | `/images/CURATED EXPERIENCES/18.jpg` | Reuses Hill Stations image `18.jpg` | Golden hour misty landscape / silhouette fisherman with camera framing | `/images/experiences/photography-journeys.jpg` |
| Experiences | Scenic Drives & Countryside (`12`) | `/images/CURATED EXPERIENCES/18.jpg` | Reuses Hill Stations image `18.jpg` | Winding ghat road through misty rainforest or Valparai tea valley | `/images/experiences/scenic-drives.jpg` |
| Experiences | Wellness & Restorative Escapes (`13`) | `/images/generated/luxury-resort-stay.webp` *(active in-repo interim match)* | Replace interim garden stay image with authentic Ayurveda sanctuary courtyard or yoga pavilion | `/images/experiences/wellness-escapes.jpg` |

---

## 6. Travel Journal (`src/lib/seedData.ts` — 5 Dispatches)

| Page | Item | Current File | Problem | Subject Needed | Target Path / Filename |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Travel Guide | Article 01–05 Cover Photos | `/images/generated/*.webp` | Currently uses generated fallback assets | Authentic field photos matching Munnar, houseboats, spice gardens, monsoon coast, Fort Kochi | `/images/journal/munnar-guide.jpg`, `travel-tips.jpg`, `kettuvallam-culture.jpg`, `monsoon-season.jpg`, `fort-kochi-dawn.jpg` |
