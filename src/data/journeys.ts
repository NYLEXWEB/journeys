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
}

export const SIGNATURE_JOURNEYS: JourneyItem[] = [
  {
    id: "kerala-discovery",
    number: "01",
    title: "Kerala Discovery Journeys",
    route: "KOCHI · MUNNAR · THEKKADY · ALLEPPEY · MARARI",
    duration: "10 Days · 9 Nights",
    shortVibe: "Misty tea hills, fragrant spice groves & serene backwaters.",
    overview:
      "A quintessential introduction to God's Own Country. Designed with relaxed pacing, traverse colonial Fort Kochi, high-altitude tea plantations in Munnar, Periyar elephant reserves, a private luxury houseboat night in Alleppey, and golden shores in Marari.",
    highlights: [
      "Private Tea Planter's Bungalow",
      "Overnight Kettuvallam Cruise",
      "Beachfront Cottage Retreat",
      "Private Chauffeur Throughout",
    ],
    image: "/images/generated/houseboat-backwaters.webp",
  },
  {
    id: "romantic-escapes",
    number: "02",
    title: "Romantic Kerala Escapes",
    route: "FORT KOCHI · MUNNAR · KUMARAKOM · VARKALA",
    duration: "8 Days · 7 Nights",
    shortVibe: "Intimate, secluded sanctuaries curated for couples & honeymoons.",
    overview:
      "Far from standard group tours, this romantic escape embraces quiet privacy. Candlelit dinners overlooking mist-kissed valleys, private sunset cruises on Vembanad Lake, authentic couple's Ayurvedic rejuvenations, and cliffside ocean dinners.",
    highlights: [
      "Private Plunge Pool Villas",
      "Sunset Vembanad Wine & Dine",
      "Couples Ayurvedic Therapies",
      "Secluded Cliffside Hideaways",
    ],
    image: "/images/generated/coastal-varkala.webp",
  },
  {
    id: "family-holidays",
    number: "03",
    title: "Family Holiday Journeys",
    route: "WAYANAD · THEKKADY · ALLEPPEY · KOVALAM",
    duration: "9 Days · 8 Nights",
    shortVibe: "Multi-generational comfort with engaging wildlife and nature.",
    overview:
      "Crafted specifically for families traveling with children or grandparents. Spacious private vehicles, gentle travel distances, interconnected luxury rooms, interactive spice farm walks, bamboo canoe excursions, and relaxed beach days.",
    highlights: [
      "Senior-Friendly Ground Floor Stays",
      "Interactive Village Farm Walks",
      "Spacious Family Chauffeur Van",
      "Special Dietary Coordination",
    ],
    image: "/images/services/family-senior-friendly.webp",
  },
  {
    id: "nature-wildlife",
    number: "04",
    title: "Nature & Wildlife Journeys",
    route: "PERIYAR · WAYANAD · SILENT VALLEY · NAGARHOLE",
    duration: "11 Days · 10 Nights",
    shortVibe: "Deep wilderness expeditions across bio-diverse corridors.",
    overview:
      "For naturalists and conservation enthusiasts. Accompanied by expert forest guides, venture deep into tropical evergreen reserves for silent lake rafting, canopy treks, night walks seeking amphibians, and dawn safaris tracking wildlife.",
    highlights: [
      "Silent Bamboo Lake Rafting",
      "Certified Naturalist Guides",
      "Eco-Conscious Treehouse Stays",
      "Endemic Birdwatching Expeditions",
    ],
    image: "/images/generated/hero-kerala.webp",
  },
  {
    id: "south-india-heritage",
    number: "05",
    title: "South India Heritage Journeys",
    route: "FORT KOCHI · MADURAI · TANJORE · MYSORE · HAMPI",
    duration: "14 Days · 13 Nights",
    shortVibe: "Monumental ancient Dravidian temples, palaces & living rituals.",
    overview:
      "Connect the maritime spice trade of Kerala with the breathtaking architectural wonders of Tamil Nadu and Karnataka. Marvel at Madurai's sculpted temple towers, the grandeur of Mysore Palace, and the 14th-century boulder ruins of Hampi.",
    highlights: [
      "VIP Access to Living Temples",
      "Royal Mysore Palace Exploration",
      "UNESCO Hampi Sunset Walks",
      "Private Architectural Historian",
    ],
    image: "/images/generated/fort-kochi-heritage.webp",
  },
];
