import { siteConfig } from "@/config/siteConfig";
import { DESTINATIONS_DATA } from "@/data/destinations";
import { EXPERIENCES_DATA } from "@/data/experiences";
import { SIGNATURE_JOURNEYS } from "@/data/journeys";

export const INITIAL_HERO_SLIDES = [
  {
    slideId: 1,
    word: "Highlands",
    subWord: "Untouched.",
    tag: "Highlands",
    location: "Munnar & Western Ghats",
    description: "Misty tea estates and tranquil hill trails carved into South India's western peaks.",
    src: "/video/video-1.mp4",
    order: 1,
  },
  {
    slideId: 2,
    word: "Sanctuary",
    subWord: "Unhurried.",
    tag: "Waterways",
    location: "Alleppey & Kumarakom",
    description: "Slow, sunlit canals and private kettuvallam houseboats moving at gentle backwater rhythms.",
    src: "/video/video-2.mp4",
    order: 2,
  },
  {
    slideId: 4,
    word: "Coastlines",
    subWord: "Timeless.",
    tag: "Shores",
    location: "Varkala & Arabian Sea",
    description: "Red laterite cliffs, calm fishing shores, and coastal stays along Kerala's Arabian Sea horizon.",
    src: "/video/video-4.mp4",
    order: 3,
  },
  {
    slideId: 5,
    word: "Traditions",
    subWord: "Living.",
    tag: "Heritage",
    location: "Fort Kochi & Malabar",
    description: "Centuries of living ritual arts, spice-port heritage, and authentic local hospitality.",
    src: "/video/video-5.mp4",
    order: 4,
  },
];

export const INITIAL_DESTINATIONS = DESTINATIONS_DATA.map((d, idx) => ({
  ...d,
  order: idx + 1,
}));

export const INITIAL_EXPERIENCES = EXPERIENCES_DATA.map((e, idx) => ({
  ...e,
  order: idx + 1,
}));

export const INITIAL_JOURNEYS = SIGNATURE_JOURNEYS.map((j, idx) => ({
  ...j,
  order: idx + 1,
}));

export const INITIAL_REVIEWS: any[] = [];

export const INITIAL_CONTACT_INFO = {
  whatsappNumber: siteConfig.contact.whatsappNumber,
  whatsappMessage: siteConfig.contact.whatsappMessage,
  phoneNumber: siteConfig.contact.phoneNumber,
  phoneDisplay: siteConfig.contact.phoneDisplay,
  email: siteConfig.contact.email,
  address: siteConfig.contact.address,
  conciergeTitle: "Direct Consultation with Jibu Thomas",
  conciergeSubtitle: "Personalised Kerala, India & international travel planning",
  conciergeNote:
    "Personalised assistance before, during and throughout your journey, with dedicated on-trip support.",
};

export const INITIAL_FOOTER_CONTENT = {
  brandName: siteConfig.brand.name,
  tagline: siteConfig.brand.tagline,
  atelierDescription: siteConfig.brand.description,
  copyrightText: "© 2026 Journeys by Jibu Thomas. All rights reserved.",
  socialLinks: [
    {
      platform: "WhatsApp",
      url: `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(siteConfig.contact.whatsappMessage)}`,
      active: true,
    },
  ],
};

export const INITIAL_SERVICES = [
  {
    id: "private-chauffeur",
    number: "01",
    title: "Private Chauffeur-Driven Journeys",
    shortVibe: "Comfortable air-conditioned vehicles with experienced local chauffeurs.",
    image: "/images/ways-to-travel/29.jpg",
    description: "Travel through South India in comfortable, air-conditioned private vehicles with experienced local chauffeurs who know the mountain passes, backwater roads, and scenic detours.",
    points: [
      "Comfortable SUVs, sedans, and family vans suited to your group size",
      "Experienced, courteous chauffeurs familiar with regional routes",
      "Flexibility to pause at scenic viewpoints and local stops along the way",
      "Thoughtful coordination around your daily schedule and comfort",
    ],
    order: 1,
  },
  {
    id: "handpicked-stays",
    number: "02",
    title: "Handpicked Stays & Accommodation",
    shortVibe: "Plantation bungalows, backwater retreats & characterful boutique stays.",
    image: "/images/ways-to-travel/30.jpg",
    description: "We select properties for character, setting, and hospitality rather than size—from hillside plantation bungalows and lakeside resorts to traditional backwater vessels and quiet coastal hideaways.",
    points: [
      "Heritage planters' bungalows set amidst Western Ghats tea and coffee estates",
      "Private backwater houseboats and lakeside retreats around Vembanad",
      "Intimate eco-resorts and quiet coastal boutique properties",
      "Matched carefully to your preferred comfort level and travel style",
    ],
    order: 2,
  },
  {
    id: "family-senior",
    number: "03",
    title: "Family & Senior-Friendly Travel Planning",
    shortVibe: "Gentle travel pace, accessible rooms & multi-generational comfort.",
    image: "/images/ways-to-travel/31.jpg",
    description: "South India should be enjoyed without exhausting long drives or rushed early departures. We plan balanced daily distances, ground-floor or step-free room requests, and gentle schedules ideal for children and older parents alike.",
    points: [
      "Balanced daily travel distances with unhurried comfort stops",
      "Ground-floor and accessible room preferences requested in advance",
      "Dietary preferences coordinated ahead of time with your hosts",
      "Child-friendly, hands-on local activities at a comfortable pace",
    ],
    order: 3,
  },
  {
    id: "special-interest",
    number: "04",
    title: "Special-Interest & Thematic Journeys",
    shortVibe: "Wellness retreats, spice culinary trails, wildlife & living traditions.",
    image: "/images/ways-to-travel/32.jpg",
    description: "Whether your interest lies in traditional Ayurvedic rejuvenation, birdwatching in forested foothills, regional South Indian cooking, or temple architecture, we shape routes around what matters most to you.",
    points: [
      "Traditional Ayurvedic wellness retreats tailored to your stay length",
      "Forest walks and birdwatching guided by regional naturalists",
      "Culinary and spice trail visits with local growers and hosts",
      "Cultural and architectural exploration with knowledgeable local guides",
    ],
    order: 4,
  },
  {
    id: "end-to-end",
    number: "05",
    title: "Personal Support & Ground Coordination",
    shortVibe: "You remain directly connected with Jibu throughout your journey.",
    image: "/images/ways-to-travel/33.jpg",
    description: "From arrival transfers at Kochi, Trivandrum, or regional airports until your departure flight, our Kerala team coordinates logistics closely so you can adjust plans smoothly whenever needed.",
    points: [
      "Warm airport arrival transfers and seamless luggage coordination",
      "Local reservations, permits, and regional transfers arranged cleanly",
      "You remain directly connected with Jibu via WhatsApp while travelling",
      "Attentive local coordination responding promptly to travel updates",
    ],
    order: 5,
  },
];

export const INITIAL_JOURNAL = [
  {
    id: "munnar-guide",
    issueNumber: "Dispatch 01",
    category: "Destination Guides",
    categoryKey: "guides",
    title: "The Discerning Traveller's Guide to Munnar & The High Ranges",
    subtitle: "Secret vantage points, colonial planters' bungalows, and unhurried highland trails.",
    readTime: "5 min read",
    date: "Destination Guide • Highlands",
    image: "/images/generated/tea-plantation-approach.webp",
    summary: "Most visitors rush through Munnar on crowded tourist buses, missing its greatest treasures. Here is how we privately guide our guests to centuries-old tea planters' bungalows, private estate walks, and quiet sunrise ridges.",
    fullContent: [
      "Munnar's elevation (1,600 metres above sea level) once served as the summer sanctuary for British tea planters. The true magic of this region is found not in commercial market junctions, but in the private tea plantations that cascade down the rolling slopes of the Western Ghats.",
      "When we curate your stay in Munnar, we choose private heritage bungalows nestled deep within working estates. Wake up to the gentle hum of early morning mist, enjoy tea harvested from the slopes right outside your veranda, and walk with veteran estate managers who can identify every spice and birdcall.",
      "For those who wish to trek, we arrange sunrise expeditions to Top Station and Kolukkumalai — the world's highest organic tea estate — where clouds drift beneath your feet as dawn paints the sky in shades of amber and rose.",
    ],
    takeaways: [
      "Best Time: October through March for crisp mountain mornings",
      "Stay in authentic restored planters' bungalows away from town center",
      "Pack light layers: evenings in Munnar can drop to 10°C (50°F)",
    ],
    author: "Jibu Thomas",
    publishedDate: "2026-01-15",
    updatedDate: "2026-03-10",
    order: 1,
  },
  {
    id: "travel-tips",
    issueNumber: "Dispatch 02",
    category: "Travel Tips & Planning",
    categoryKey: "tips",
    title: "How to Plan an Authentic, Crowd-Free Kerala Itinerary",
    subtitle: "Why fewer stops, private chauffeurs, and slow pacing create unforgettable memories.",
    readTime: "4 min read",
    date: "Travel Planning • Pacing & Seasonality",
    image: "/images/generated/houseboat-backwaters.webp",
    summary: "Standard travel packages cram five destinations into six days, leaving travellers exhausted. Discover our counter-intuitive travel philosophy: staying three nights per place and discovering local soul.",
    fullContent: [
      "The single biggest mistake travellers make in Kerala is trying to cover Kochi, Munnar, Thekkady, Alleppey, and Kovalam in less than a week. The mountain roads through the Western Ghats are scenic, but they require relaxed driving speeds.",
      "By dedicating at least three nights to each region, your holiday shifts from checking sightseeing boxes to truly absorbing South Indian rhythms. You have time for spontaneous roadside chai stops, evening strolls along quiet backwater dykes, and waking up without an alarm clock.",
      "Having a dedicated private chauffeur who stays with you throughout your journey transforms travel time into a leisurely experience. Your vehicle is your moving sanctuary, stocked with cold mineral water, refreshing towels, and local insight.",
    ],
    takeaways: [
      "Spend at least 2 to 3 nights in each key region",
      "Avoid 6+ hour driving days whenever possible",
      "Consider private kettuvallams with dedicated crew rather than shared tourist boats",
    ],
    author: "Jibu Thomas",
    publishedDate: "2026-02-02",
    updatedDate: "2026-03-18",
    order: 2,
  },
  {
    id: "kettuvallam-culture",
    issueNumber: "Dispatch 03",
    category: "Culture & Local Stories",
    categoryKey: "culture",
    title: "Behind the Kettuvallam: Wooden Boat Crafting on Vembanad Lake",
    subtitle: "Meeting the boat builders who stitch jackwood hulls with hand-spun coir rope.",
    readTime: "4 min read",
    date: "Culture • Living Traditions",
    image: "/images/generated/spice-gardens.webp",
    summary: "Long before carrying holiday guests, kettuvallams transported rice and spices across Kerala's lagoons. Discover how traditional craftsmen still build them without a single iron nail.",
    fullContent: [
      "The word 'Kettuvallam' literally translates to 'boat with knots'. For centuries, traditional boatwrights have joined thick planks of wild jackwood using hand-spun coir rope coated in natural cashew-shell resin.",
      "Bamboo frames and woven palm roofs create natural shade and cross-ventilation while drifting across the serene, palm-lined lagoons of Lake Vembanad.",
      "Choosing quieter outer canal corridors reveals everyday village life moving gently along the water's edge—fishermen casting nets at dawn and families tending riverside homesteads.",
    ],
    takeaways: [
      "Built traditionally with jackwood planks stitched in coir rope",
      "Quiet afternoon mooring offers serene village sunset views",
      "Country canoe excursions reach narrow channels larger boats cannot enter",
    ],
    author: "Jibu Thomas",
    publishedDate: "2026-02-19",
    updatedDate: "2026-03-25",
    order: 3,
  },
  {
    id: "seasonal-inspiration",
    issueNumber: "Dispatch 04",
    category: "Seasonal Travel Inspiration",
    categoryKey: "seasons",
    title: "The Magic of Monsoon: Rejuvenation, Waterways & Dramatic Skies",
    subtitle: "Why June through August appeals to wellness seekers and contemplative travellers.",
    readTime: "5 min read",
    date: "Seasonality • Ayurveda & Green Season",
    image: "/images/generated/coastal-varkala.webp",
    summary: "During the Southwest monsoon, Kerala turns deeply emerald, waterfalls swell along the Western Ghats, and established Ayurveda retreats welcome guests seeking traditional therapies.",
    fullContent: [
      "Traditional Ayurvedic physicians have long regarded the cool, rain-washed monsoon months as ideal for restorative Panchakarma programmes and herbal wellness therapies.",
      "Hillsides gleam with fresh tea leaves and silver mist while heritage towns and quiet coastal cliffs remain remarkably peaceful with very few visitors.",
      "With smart regional routing—focusing on sheltered lagoons, warm veranda retreats, and unhurried daily pacing—the green season offers calm beauty, though heavier rain days can occasionally limit highland treks or boat schedules.",
    ],
    takeaways: [
      "Ideal window for established Ayurvedic wellness programmes subject to physician advice",
      "Lush emerald scenery with far fewer visitors at heritage sites",
      "Build flexible outdoor buffers during intense monsoon showers",
    ],
    author: "Jibu Thomas",
    publishedDate: "2026-03-04",
    updatedDate: "2026-04-01",
    order: 4,
  },
  {
    id: "fort-kochi-heritage-walk",
    issueNumber: "Dispatch 05",
    category: "Culture & Local Stories",
    categoryKey: "culture",
    title: "Fort Kochi at Dawn: Spice Lanes, Chinese Nets & Maritime Echoes",
    subtitle: "Walking five centuries of Malabar coastal history before the morning heat rises.",
    readTime: "5 min read",
    date: "Heritage • Coastal Malabar",
    image: "/images/generated/fort-kochi-heritage.webp",
    summary: "From centuries-old pepper warehouses in Mattancherry to quiet colonial courtyards, Fort Kochi reveals its deepest charm when explored slowly on foot with local storytellers.",
    fullContent: [
      "Long before modern ports, Fort Kochi sat at the heart of the global spice trade, welcoming Arab mariners, Chinese merchants, Portuguese explorers, and Dutch spice factors.",
      "At sunrise along Vasco da Gama Square, fishermen still balance the cantilevered teak beams of the iconic Chinese fishing nets as cool Arabian Sea breezes drift past.",
      "Wandering down Jew Town and Princess Street reveals fragrance-filled cardamom warehouses, quiet heritage churches, and courtyard cafés tucked inside restored spice mansions.",
    ],
    takeaways: [
      "Begin heritage walks around 7:00 AM for cool light and quiet lanes",
      "Pair Mattancherry Palace and Jew Town with a local lunch stop",
      "Reserve two unhurried nights to absorb Kochi's art galleries and evening Kathakali",
    ],
    author: "Jibu Thomas",
    publishedDate: "2026-03-22",
    updatedDate: "2026-04-10",
    order: 5,
  },
];

export const INITIAL_ABOUT = {
  storyBadge: "Our Story • Founding Vision",
  storyTitle: "The Founding Vision of Journeys by Jibu Thomas",
  storyQuote: "Travel, Tailored Around You.",
  storyImage: "/images/generated/tea-plantation-approach.webp",
  storyDescription: "Travel should be designed around the traveller, not the other way around. As an owner-led boutique travel company based in Calicut (Kozhikode), Journeys by Jibu Thomas specialises in personalised, private, chauffeur-driven journeys across Kerala and South India—shaped around your pace, comfort requirements, stays across budgets, and genuine local encounters.",
  storyPillars: [
    { title: "Tailor-Made Freedom", desc: "Every route starts from a blank canvas around your arrival flights, preferred budget, and personal travel pace." },
    { title: "Private Chauffeurs", desc: "Comfortable private air-conditioned vehicles with courteous, experienced local chauffeurs." },
    { title: "Thoughtful Stays", desc: "Plantation bungalows, quiet backwater vessels, and characterful stays matched to your comfort." },
  ],

  jibuBadge: "Founder & Travel Curator",
  jibuTitle: "Personal local oversight from Jibu Thomas.",
  jibuSubtitle: "Direct personal accountability for every journey that carries my name.",
  jibuImage: "", // TODO: Owner to supply founder portrait (/images/about/jibu-thomas-portrait.jpg)
  jibuDescription: "Jibu listens carefully to your interests, comfort preferences, and budget expectations before designing a tailored route—paired with personalised assistance before, during, and throughout your journey, with dedicated on-trip support.",
  jibuStats: [
    { value: "100%", label: "Tailor-Made" },
    { value: "Private", label: "Chauffeur-Driven" },
    { value: "Direct", label: "Personal Support" },
  ],

  philosophyBadge: "Philosophy • The Four Pillars",
  philosophyTitle: "How We Approach Every Single Itinerary",
  philosophyQuote: "Generous pacing, living heritage, and conscious respect for local hosts.",
  philosophyPillars: [
    { num: "01", title: "Unhurried Travel Pace", desc: "Generous multi-night stays where preferred, to truly absorb South India's rhythm without rush." },
    { num: "02", title: "Authentic Soul", desc: "Local spice growers, boat builders, and genuine regional heritage." },
    { num: "03", title: "Individually Planned", desc: "Every journey is individually planned from a blank canvas for you." },
    { num: "04", title: "Conscious Respect", desc: "Honouring local ecosystems and supporting independent heritage hosts." },
  ],

  whyUsBadge: "Standards • Why Travel With Us",
  whyUsTitle: "The Boutique Travel Company Difference",
  whyUsQuote: "Clear communication, local knowledge, and attentive support.",
  curtainVideo1: "/video/video-1.mp4",
  curtainVideo2: "/video/video-4.mp4",
  curtainImage: "/images/generated/hero-kerala.webp",

  heroTitleLead: "Kerala & South India,",
  heroTitleAccent: "thoughtfully planned around you.",
  heroDescription:
    "Private, personalised journeys. Handpicked stays. Authentic local experiences. Personally curated by Jibu Thomas.",

  curtain1Tag: "Malabar to the Highlands",
  curtain1Quote: "Where Every Mile Unfolds Gently",
  curtain1SubQuote:
    "Private chauffeur-driven routes linking quiet backwaters, spice-scented hills, and living coastal heritage.",

  curtain2Tag: "Western Ghats · Kerala",
  curtain2Quote: "Mornings Above the Mist Line",
  curtain2SubQuote:
    "Unhurried hours in tea planters' bungalows, forest trails, and serene hillside sanctuaries.",

  curtain3Tag: "Travel, Tailored Around You",
  curtain3Quote: "Crafted Around Your Own Rhythm",
  curtain3SubQuote:
    "Personalised assistance before, during, and throughout your journey across Kerala and South India.",

  whyUsReasons: [
    { title: "Individually Planned", desc: "Every route is tailored around your arrival flights and personal travel pace." },
    { title: "Private Chauffeur Travel", desc: "Air-conditioned private vehicles with courteous, seasoned local chauffeurs." },
    { title: "Direct Founder Connection", desc: "You remain directly connected with Jibu Thomas throughout your journey." },
    { title: "Local Knowledge", desc: "Thoughtful routing shaped by genuine familiarity with Kerala and South India." },
  ],
};

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category?: string;
  order: number;
}

export const INITIAL_FAQS: FAQItem[] = [
  {
    id: "faq-chauffeur-fleet",
    question: "How does private chauffeur-driven travel work with Journeys by Jibu Thomas?",
    answer: "Each itinerary can be arranged with a dedicated local chauffeur and an air-conditioned private vehicle suited to your group size. Your chauffeur is familiar with hill roads, coastal highways, and scenic viewpoints so you can pause comfortably along the route.",
    category: "Logistics & Transport",
    order: 1,
  },
  {
    id: "faq-ideal-duration",
    question: "How many days are recommended for a relaxed Kerala holiday?",
    answer: "Many guests enjoy 7 to 10 days or longer to explore Kerala at an unhurried pace without excessive driving. Spending two to three nights in key regions—such as Fort Kochi, Munnar, Wayanad, or the backwaters—helps you settle in comfortably.",
    category: "Planning & Pacing",
    order: 2,
  },
  {
    id: "faq-houseboat-privacy",
    question: "What should we expect from private backwater houseboat stays?",
    answer: "When included in your route, we arrange private traditional kettuvallams exclusively for your group rather than shared boats. Vessel specifications—such as bedroom air-conditioning hours, cabin category, onboard crew size, and cruising channels—depend on the boat tier selected and seasonal water levels, and are shared clearly prior to confirmation.",
    category: "Houseboats & Stays",
    order: 3,
  },
  {
    id: "faq-best-season",
    question: "When should we travel, and how do monsoon, wellness, and seasonal events work?",
    answer: "October through March offers warm sunshine on the coast and cooler evenings in the hills. June through September brings the monsoon—often chosen for lush green scenery and traditional Ayurveda retreats (any therapeutic programme is undertaken only after resident physician consultation). Heavy monsoon rain can occasionally disrupt mountain roads or outdoor boating, while cultural events such as North Kerala Theyyam and wildlife sightings remain seasonal and conditional rather than guaranteed.",
    category: "Seasons, Wellness & Safety",
    order: 4,
  },
  {
    id: "faq-booking-consultation",
    question: "How do safety, pacing, and trip planning with Jibu Thomas work?",
    answer: "Planning begins with a personal conversation about your dates, mobility or dietary needs, budget, and preferred travel pace. We share practical driving-time expectations, confirm vetted stays and licensed chauffeurs suited to road safety across Kerala and neighbouring states, and stay reachable for support before and during your trip.",
    category: "Booking & Safety",
    order: 5,
  },
  {
    id: "faq-wayanad-calicut",
    question: "Can Journeys by Jibu Thomas arrange private tours in Wayanad from Calicut Airport?",
    answer: "Yes. Based in Calicut (Kozhikode), we regularly plan private chauffeur-driven Wayanad holidays starting with direct pickups from Calicut International Airport (CCJ), Kannur (CNN), or Bengaluru (BLR), weaving spice and coffee estate stays with forest trails, Edakkal Caves, and northern Malabar coastlines.",
    category: "Wayanad & North Kerala",
    order: 6,
  },
  {
    id: "faq-international-guests",
    question: "Do you plan private Kerala and South India tours for UK, US, Australian, and European travellers?",
    answer: "Yes. International visitors from the UK, United States, Australia, Germany, France, and elsewhere can share preferred travel dates, dietary or step-free stay notes, and arrival airports (Kochi, Calicut, Trivandrum, Bengaluru, or Chennai) via WhatsApp or the consultation form to receive a tailored itinerary.",
    category: "International Travellers",
    order: 7,
  },
];
