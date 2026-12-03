export type JourneyFilterCategory =
  | "all"
  | "classic"
  | "couples"
  | "family"
  | "senior"
  | "solo"
  | "nature"
  | "heritage"
  | "slow-travel"
  | "short-breaks";

export interface JourneyItem {
  id: string;
  number: string;
  title: string;
  route: string;
  duration: string;
  shortVibe: string;
  overview: string;
  highlights: string[];
  image: string;
  imageAlt?: string;
  bestFor: string;
  stayStyle: string;
  pace: string;
  categories: Exclude<JourneyFilterCategory, "all">[];
}

export const SIGNATURE_JOURNEYS: JourneyItem[] = [
  {
    id: "kerala-discovery",
    number: "01",
    title: "Kerala Discovery Journeys",
    route: "KOCHI · MUNNAR · THEKKADY · ALLEPPEY · MARARI",
    duration: "10 Days · 9 Nights",
    shortVibe: "Tea hills, spice valleys, backwaters & a quiet Arabian Sea coast.",
    overview:
      "A balanced first journey through central Kerala crafted with sensible drive times. Move smoothly from colonial Fort Kochi into high-altitude Munnar tea estates, Thekkady's forest foothills, an overnight backwater cruise in Alleppey, and peaceful Marari shores.",
    highlights: [
      "Suggested highland stays in planters' bungalows or hillside cottages",
      "Optional overnight kettuvallam cruise along quieter canals",
      "Quiet coastal bungalow time in Marari at route's end",
      "Dedicated private chauffeur throughout the route",
    ],
    image: "/images/TRAVEL WITH JIBU/24.jpg",
    imageAlt: "Private Kerala discovery journey across backwaters, hills and coastline",
    bestFor: "First-time visitors to Kerala wanting hills, wildlife habitats, backwaters & coast in one unhurried loop.",
    stayStyle: "Heritage Fort Kochi inns, tea-estate bungalows, private houseboat & coastal cottages.",
    pace: "Balanced (mostly 2-night stays with 3–4.5 hr scenic transfers).",
    categories: ["classic", "couples", "nature", "heritage"],
  },
  {
    id: "romantic-escapes",
    number: "02",
    title: "Romantic Kerala Escapes",
    route: "FORT KOCHI · MUNNAR · KUMARAKOM · VARKALA",
    duration: "8 Days · 7 Nights",
    shortVibe: "Quiet suites, private sunset cruises & unhurried privacy for couples.",
    overview:
      "Designed specifically for couples and honeymooners who prefer quiet privacy over crowded sightseeing schedules. Unwind in hillside estate suites, enjoy an evening cruise on Vembanad Lake, optional couples' Ayurveda sessions, and calm cliffside dinners by the Arabian Sea.",
    highlights: [
      "Intimate hillside cottages or veranda pool suites (subject to availability)",
      "Private evening sunset boat time on Vembanad Lake",
      "Optional Ayurveda wellness sessions arranged on request",
      "Quiet Arabian Sea cliffside accommodation in Varkala",
    ],
    image: "/images/TRAVEL WITH JIBU/25.jpg",
    imageAlt: "Couple overlooking serene Kerala backwaters and hills on a tailored romantic escape",
    bestFor: "Couples and honeymooners seeking privacy, scenic viewpoints, and unrushed mornings.",
    stayStyle: "Boutique heritage suites, lakeside cottages & secluded cliffside retreats.",
    pace: "Calm & unhurried (late morning departures and 2–3 nights per region).",
    categories: ["couples", "classic", "slow-travel"],
  },
  {
    id: "family-holidays",
    number: "03",
    title: "Family Holiday Journeys",
    route: "WAYANAD · THEKKADY · ALLEPPEY · KOVALAM",
    duration: "9 Days · 8 Nights",
    shortVibe: "Spacious family transport, interconnecting stays & engaging outdoor days.",
    overview:
      "Built specifically for parents travelling with children or multi-generational families. We plan manageable road hours, request interconnecting or cottage rooms, and suggest hands-on farm walks, gentle canoe rides, and swim-friendly coastal bases.",
    highlights: [
      "Interconnecting suites or family cottages requested in advance",
      "Guided Periyar lake boat excursion & spice garden walks (wildlife sightings seasonal)",
      "Hands-on village craft or home-kitchen visits suitable for children",
      "Spacious air-conditioned SUV or family van with an attentive chauffeur",
    ],
    image: "/images/TRAVEL WITH JIBU/26.jpg",
    imageAlt: "Family travelling comfortably across green Kerala backwaters and spice estates",
    bestFor: "Parents with children and multi-generational family groups balancing activity with rest.",
    stayStyle: "Family-friendly plantation estates, two-bedroom cottages & crescent-bay beach resorts.",
    pace: "Measured (shorter afternoon drives with pool or garden downtime built in).",
    categories: ["family", "classic", "nature"],
  },
  {
    id: "nature-wildlife",
    number: "04",
    title: "Nature & Wildlife Journeys",
    route: "PERIYAR · WAYANAD · SILENT VALLEY · NAGARHOLE",
    duration: "11 Days · 10 Nights",
    shortVibe: "Western Ghats rainforests, birding corridors & naturalist-led walks.",
    overview:
      "Designed for naturalists and outdoors-focused travellers exploring key biodiversity reserves along the Western Ghats. Pair lowland birding hides and Forest Department nature walks with quiet tea-forest lodges—always respecting seasonal sanctuary regulations.",
    highlights: [
      "Forest Department guided treks and rafting permits (subject to seasonal quotas)",
      "Early-morning birdwatching outings with regional naturalists",
      "Edge-of-reserve nature lodges and eco-conscious cottages",
      "Wildlife viewing across Periyar, Wayanad & Kabini corridors (sightings never guaranteed)",
    ],
    image: "/images/TRAVEL WITH JIBU/27.jpg",
    imageAlt: "Misty rainforest canopy and wildlife corridor in the Western Ghats",
    bestFor: "Nature enthusiasts, birdwatchers & hikers comfortable with early-morning starts.",
    stayStyle: "Rainforest lodges, hillside cabin stays & safari-border retreats.",
    pace: "Active mornings with quiet afternoon veranda hours.",
    categories: ["nature", "slow-travel"],
  },
  {
    id: "south-india-heritage",
    number: "05",
    title: "South India Heritage Journeys",
    route: "FORT KOCHI · MADURAI · CHETTINAD · MYSORE · HAMPI",
    duration: "14 Days · 13 Nights",
    shortVibe: "Maritime spice ports, Dravidian temples, Chettinad mansions & UNESCO Hampi.",
    overview:
      "An overland architectural arc linking Kerala's spice coast with neighbouring Tamil Nadu and Karnataka. Explore historic Jewish heritage and spice godowns in Fort Kochi, Madurai's soaring gopurams, Chettinad courtyards, Mysore Palace, and the granite boulders of Hampi.",
    highlights: [
      "Guided evening temple and courtyard visits (subject to local timings and attire rules)",
      "Mansion stays in Chettinad and heritage hotels in Mysore",
      "Expert regional historian walks at UNESCO Vijayanagara ruins in Hampi",
      "Continuous overland coordination with one private chauffeur vehicle",
    ],
    image: "/images/TRAVEL WITH JIBU/28.jpg",
    imageAlt: "Historic temple architecture and carved stone heritage in South India",
    bestFor: "Culture, architecture & history-focused travellers extending beyond Kerala.",
    stayStyle: "Heritage mansion hotels, historic port residences & charming boutique towns.",
    pace: "Overland touring (mix of multi-state drives, internal flights or rail links where helpful).",
    categories: ["heritage", "classic"],
  },
  {
    id: "bespoke-kerala-holidays",
    number: "06",
    title: "Bespoke Kerala Holidays",
    route: "KOZHIKODE · WAYANAD · MUNNAR · ALLEPPEY",
    duration: "Custom Duration",
    shortVibe: "Starts from a blank canvas around your travel dates, pace & stay level.",
    overview:
      "Every Bespoke Kerala Holiday is drawn fresh around your flights, interests, dietary preferences, and budget tier—guided personally from our base in Kozhikode rather than fitted around a fixed group departure.",
    highlights: [
      "Custom route drawn around your arrival airport & travel dates",
      "Honest stay options shared across homely, boutique, or heritage tiers",
      "Private air-conditioned chauffeur vehicle dedicated to your party",
      "Direct communication with Jibu Thomas before and during your stay",
    ],
    image: "/images/TRAVEL WITH JIBU/24.jpg",
    imageAlt: "Custom-planned private Kerala itinerary through hills and quiet canals",
    bestFor: "Travellers who want a personally tailored Kerala route across preferred stay tiers.",
    stayStyle: "Flexible mix of homestays, boutique plantation retreats & handpicked resorts.",
    pace: "Tailored entirely to your preferred morning starts and transit comfort.",
    categories: ["classic", "couples", "family", "solo"],
  },
  {
    id: "private-chauffeur-journeys",
    number: "07",
    title: "Private Chauffeur-Driven Journeys",
    route: "KOCHI · MUNNAR · THEKKADY · KUMARAKOM",
    duration: "Flexible Pacing",
    shortVibe: "Door-to-door scenic touring with seasoned English-speaking chauffeurs.",
    overview:
      "Enjoy complete freedom on South India's scenic mountain and coastal roads without self-drive stress. Your dedicated private chauffeur handles luggage, hill-pass navigation, and practical local timing while leaving room for spontaneous tea and photo stops.",
    highlights: [
      "Experienced, polite regional chauffeurs familiar with ghat roads",
      "Well-maintained air-conditioned sedans, SUVs, or multi-seat vans",
      "Freedom to pause at roadside spice stalls, waterfalls, and viewpoints",
      "Smooth airport, station, hotel, and jetty coordination",
    ],
    image: "/images/WAYS TO TRAVEL & STAYS/29.jpg",
    imageAlt: "Private chauffeur-driven touring along scenic South Indian tree-lined roads",
    bestFor: "Travellers who already have stay ideas or simply want seamless private road touring.",
    stayStyle: "Adaptable to self-selected stays or paired with our handpicked property recommendations.",
    pace: "Flexible daily schedule set each morning with your chauffeur.",
    categories: ["classic", "family", "senior", "solo"],
  },
  {
    id: "malabar-north-kerala",
    number: "08",
    title: "Malabar & North Kerala Journeys",
    route: "KOZHIKODE · THALASSERY · KANNUR · BEKAL · WAYANAD",
    duration: "7 Days · 6 Nights",
    shortVibe: "Jibu's home region — storied spice ports, kitchens, Theyyam & wild green hills.",
    overview:
      "Created from our own home base in Kozhikode (Calicut). Discover North Kerala's unhurried character—Beypore wooden boatyards, soulful Malabar family kitchens, seasonal village Theyyam (typically November–May), Bekal's coastal ramparts, and Wayanad's cool rainforests.",
    highlights: [
      "Guided evening Malabar culinary walks in historic Kozhikode",
      "Seasonal Theyyam rituals in Kannur villages (Nov–May festival calendar)",
      "Bekal Sea Fort ramparts and Valiyaparamba backwater quiet",
      "Wayanad coffee and cardamom estate stays in northern hills",
    ],
    image: "/images/DESTINATIONS/6.jpg",
    imageAlt: "North Kerala coastline and living heritage of the Malabar region",
    bestFor: "Returning India travellers & food/culture lovers eager to explore beyond southern Kerala's busiest loop.",
    stayStyle: "Coastal heritage villas, northern homestays & forest-edge Wayanad estates.",
    pace: "Relaxed regional exploration with short 1.5–3 hr coastal hops.",
    categories: ["heritage", "slow-travel", "classic", "couples"],
  },
  {
    id: "senior-friendly-journeys",
    number: "09",
    title: "Senior-Friendly Journeys",
    route: "FORT KOCHI · KUMARAKOM · VARKALA · KOVALAM",
    duration: "8 Days · 7 Nights",
    shortVibe: "Realistic shorter road distances, gentle sightseeing & accessibility requests.",
    overview:
      "Specifically structured for older travellers who appreciate comfort and sensible daily logistics. We avoid strenuous hairpin mountain drives where preferred, favour 3-night minimum stays, request ground-floor or lift-accessible rooms, and build unhurried rest hours into each afternoon.",
    highlights: [
      "Shorter flat or gentle-gradient routes avoiding exhausting transit days",
      "Advance requests for ground-floor rooms, walk-in showers, or minimal steps (subject to property layout)",
      "Private calm-water day cruises instead of mandatory overnight boarding",
      "Trusted chauffeur support with patient pacing and luggage care",
    ],
    image: "/images/WAYS TO TRAVEL & STAYS/31.jpg",
    imageAlt: "Calm lakeside terrace ideal for unhurried senior-friendly travel in Kerala",
    bestFor: "Senior travellers & retirees seeking comfortable road distances, thoughtful accessibility, and calm hospitality.",
    stayStyle: "Low-rise lakeside retreats, ground-floor garden suites & accessible heritage wings.",
    pace: "Gentle & unhurried (short drives under 3.5 hrs, 3-night hubs, zero early alarms).",
    categories: ["senior", "slow-travel"],
  },
  {
    id: "slow-travel-immersive",
    number: "10",
    title: "Slow Travel & Immersive Journeys",
    route: "FORT KOCHI · AYMANAM · MUNNAR · KOZHIKODE",
    duration: "12 Days · 11 Nights",
    shortVibe: "Fewer hotel changes, extended stays & deeper connection with local hosts.",
    overview:
      "Built on the philosophy that two good stops beat five hurried ones. Settle into welcoming homestays and small regional retreats for 3 or 4 nights at a time—sharing unhurried meals, walking village canal paths, and experiencing everyday Kerala rhythm.",
    highlights: [
      "Minimum 3-night stays in most destinations to avoid constant packing",
      "Time spent with weavers, potters, spice farmers, and local families",
      "Gentle country-canoe routes along quiet backwater lanes",
      "Slow regional dining and home-cooked Malabar or Travancore meals",
    ],
    image: "/images/CURATED EXPERIENCES/23.jpg",
    imageAlt: "Quiet country canoe gliding slowly down a Kerala village canal",
    bestFor: "Long-stay travellers, writers, sabbaticals & guests tired of packing every 48 hours.",
    stayStyle: "Warm host-run homestays, restored rural manors & tranquil lakeside cottages.",
    pace: "Slow (extended 3–4 night anchors with open, unscheduled afternoons).",
    categories: ["slow-travel", "solo", "couples", "senior"],
  },
  {
    id: "solo-traveller-journeys",
    number: "11",
    title: "Solo Traveller Journeys",
    route: "FORT KOCHI · MUNNAR · ALLEPPEY · VARKALA",
    duration: "7 to 10 Days",
    shortVibe: "Independent exploration supported by vetted hosts & direct local check-ins.",
    overview:
      "Crafted especially for solo men and women who value freedom alongside trustworthy ground support. Stay in welcoming family-run guesthouses and boutique retreats, travel with a vetted chauffeur, and keep direct personal contact with Jibu Thomas whenever advice is helpful.",
    highlights: [
      "Welcoming host-led boutique stays chosen for comfort and warmth",
      "Same vetted English-speaking private chauffeur throughout the route",
      "Guided walking tours and day experiences easily joined solo",
      "Direct WhatsApp & phone check-ins from our Kozhikode desk",
    ],
    image: "/images/TRAVEL WITH JIBU/25.jpg",
    imageAlt: "Reflective morning veranda overlooking calm Kerala waterways for a solo journey",
    bestFor: "Independent solo travellers seeking safe, warm hospitality without single-group tour rigidities.",
    stayStyle: "Safe, centrally placed heritage guesthouses, homestays & calm coastal cottages.",
    pace: "Self-directed (free time to linger, balanced with optional local companions/guides).",
    categories: ["solo", "slow-travel", "heritage"],
  },
  {
    id: "luxury-boutique-holidays",
    number: "12",
    title: "Boutique & Heritage Stays Route",
    route: "MUNNAR · KUMARAKOM · BEKAL · COORG",
    duration: "9 Days · 8 Nights",
    shortVibe: "Character architecture, heritage planters' bungalows & calm refined hospitality.",
    overview:
      "Centred on intimate properties with real architectural soul rather than flashy chain hotels. Pair restored tea and coffee estate bungalows in the Ghats with serene lagoon villas in Kumarakom or northern Bekal and private boat time.",
    highlights: [
      "Handpicked heritage planters' bungalows & private estate verandas",
      "Carefully maintained private kettuvallam cruises with fresh coastal fare",
      "Authentic Ayurveda suites arranged on request",
      "Discreet on-ground timing handled smoothly in the background",
    ],
    image: "/images/WAYS TO TRAVEL & STAYS/30.jpg",
    imageAlt: "Warm lantern-lit heritage estate courtyard framed by greenery in Kerala",
    bestFor: "Travellers who care deeply about atmospheric architecture, gardens & attentive personal hosting.",
    stayStyle: "Restored heritage estates, boutique coastal pavilions & low-density retreats.",
    pace: "Measured (2–3 nights per sanctuary so you truly enjoy the property).",
    categories: ["couples", "classic", "slow-travel"],
  },
  {
    id: "private-day-tours",
    number: "13",
    title: "Private Day Tours & Short Breaks",
    route: "FORT KOCHI · ALLEPPEY · ATHIRAPPILLY · KOZHIKODE",
    duration: "1 to 4 Days",
    shortVibe: "Thoughtful weekend breaks, port excursions & regional extensions.",
    overview:
      "Ideal if you are visiting Kerala for a short break, attending a family event, extending a business stay in Kochi or Bengaluru, or docking on a cruise ship. Pick one or two adjacent regions and enjoy an authentic half-day or 3-night escape.",
    highlights: [
      "Timed around cruise-port calls, flights, or weekend leave",
      "Private backwater canoe rides, spice walks, or Malabar supper trails",
      "Athirappilly waterfall & rainforest day drives from Kochi",
      "Private air-conditioned chauffeur vehicle from doorstep back to terminal",
    ],
    image: "/images/CURATED EXPERIENCES/17.jpg",
    imageAlt: "Traditional wooden boat drifting calmly along palm-fringed Kerala water",
    bestFor: "Time-short visitors, weekenders & cruise or business travellers adding a meaningful taste of Kerala.",
    stayStyle: "Overnight houseboat, day-use boutique stays, or central heritage hotels.",
    pace: "Compact & purposeful (close to port/airport with minimal transfer fatigue).",
    categories: ["short-breaks", "solo", "family"],
  },
  {
    id: "special-interest-journeys",
    number: "14",
    title: "Special Interest Journeys",
    route: "THATTEKAD · KOZHIKODE · KANNUR · CHETTINAD",
    duration: "Custom Thematic",
    shortVibe: "Routes shaped around birdwatching, documentary photography, food, textiles, or Ayurveda.",
    overview:
      "When travel is driven by a clear personal passion, we plan routes around the right season and knowledgeable local specialists—whether dawn bird hides in Thattekkad, Chettinad weavers and brassware, Malabar street photography, or extended doctor-guided Ayurveda.",
    highlights: [
      "Thattekkad & Western Ghats birding walks with regional naturalists (sightings seasonal)",
      "Culinary heritage trails through Kozhikode, Fort Kochi & Chettinad",
      "Early-morning & twilight timing geared to photographers",
      "Extended resident-doctor Ayurveda stays (min. 7–14 nights recommended for traditional courses)",
    ],
    image: "/images/WAYS TO TRAVEL & STAYS/32.jpg",
    imageAlt: "Craft, spice & cultural detail discovered on a special-interest South India journey",
    bestFor: "Photographers, birders, food researchers, craft lovers & committed Ayurveda guests.",
    stayStyle: "Birding lodges, quiet heritage homes & established Ayurvedic retreats.",
    pace: "Purpose-led (early field mornings paired with quiet midday pauses).",
    categories: ["nature", "heritage", "slow-travel"],
  },
];
