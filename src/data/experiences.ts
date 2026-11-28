export interface StaticExperienceItem {
  id: string;
  number: string;
  title: string;
  image: string;
  idealDuration: string;
  locations: string;
  description: string;
  highlights: string[];
}

export const EXPERIENCES_DATA: StaticExperienceItem[] = [
  {
    id: "backwaters",
    number: "01",
    title: "Backwater & Houseboat Experiences",
    image: "/images/generated/houseboat-backwaters.webp",
    idealDuration: "1 to 3 Nights",
    locations: "Alleppey · Kumarakom · Vembanad Lake",
    description:
      "Drift along the tranquil canals and lagoons of Alleppey and Kumarakom aboard a private kettuvallam. Built traditionally with jackwood and coir, your boat includes a dedicated crew and freshly cooked local meals.",
    highlights: [
      "Private houseboats with comfortable air-conditioned staterooms",
      "Onboard cook preparing freshly made Kerala dishes",
      "Country canoe excursions into smaller village canals",
      "Calm sunset mooring away from congested routes",
    ],
  },
  {
    id: "hill-stations",
    number: "02",
    title: "Hill Stations & Plantation Trails",
    image: "/images/generated/tea-plantation-approach.webp",
    idealDuration: "3 to 5 Days",
    locations: "Munnar · Wayanad · Ooty · Coorg",
    description:
      "Spend unhurried mornings among the misty tea slopes and cardamom estates of Munnar, Wayanad, and Coorg. Stay in heritage planters' bungalows and explore quiet plantation trails.",
    highlights: [
      "Character stays in restored heritage estate bungalows",
      "Tea estate walks and tasting sessions",
      "Morning viewpoint outings across the Western Ghats",
      "Guided spice, coffee, and cardamom plantation visits",
    ],
  },
  {
    id: "nature-wildlife",
    number: "03",
    title: "Nature & Wildlife Experiences",
    image: "/images/generated/hero-kerala.webp",
    idealDuration: "2 to 4 Days",
    locations: "Thekkady · Wayanad · Periyar · Nagarhole",
    description:
      "Explore the biodiversity of the Western Ghats on forest walks, boat rides on Periyar Lake, and guided birdwatching mornings with local naturalists.",
    highlights: [
      "Boat excursions and guided forest walks in Periyar",
      "Bamboo rafting and nature trails with forest guides",
      "Birdwatching outings tailored to seasonal habitats",
      "Slow exploration of highland valleys and wetlands",
    ],
  },
  {
    id: "culture-heritage",
    number: "04",
    title: "Culture & Heritage Journeys",
    image: "/images/generated/fort-kochi-heritage.webp",
    idealDuration: "3 to 6 Days",
    locations: "Fort Kochi · Kannur · Madurai · Mysore · Hampi",
    description:
      "Discover South India's living heritage through temple traditions in northern Kerala, classical Kathakali performances, and guided walks across Fort Kochi, Madurai, Mysore, and Hampi.",
    highlights: [
      "Seasonal visits to village Theyyam traditions in North Kerala",
      "Kathakali and Kalaripayattu cultural performances",
      "Walking tours through historic port towns and palaces",
      "Dravidian temple architecture and craft workshops",
    ],
  },
  {
    id: "beaches-coastal",
    number: "05",
    title: "Beaches & Coastal Escapes",
    image: "/images/generated/coastal-varkala.webp",
    idealDuration: "3 to 5 Days",
    locations: "Varkala · Marari · Kovalam · Bekal",
    description:
      "Unwind along Kerala's Arabian Sea coastline—from Varkala's laterite cliffs and quiet stretches of Marari and Bekal to restful seaside boutique stays.",
    highlights: [
      "Calm seaside cottages and coastal resorts",
      "Ayurvedic therapies at established wellness retreats",
      "Unhurried coastal walks at sunrise and sunset",
      "Seamless pairing with backwater and highland routes",
    ],
  },
  {
    id: "culinary-food",
    number: "06",
    title: "Culinary & Local Food Experiences",
    image: "/images/generated/traditional-cuisine.webp",
    idealDuration: "Custom Integrated",
    locations: "Central Kerala · Fort Kochi · Kozhikode · Chettinad",
    description:
      "Taste South India's distinct regional kitchens, from traditional banana-leaf Sadhya feasts and Malabar flavours in Kozhikode to hands-on home cooking lessons.",
    highlights: [
      "Traditional vegetarian Kerala Sadhya served on banana leaves",
      "Home-hosted cooking demonstrations with local families",
      "Spice farm tastings featuring pepper, vanilla, and cinnamon",
      "Malabar and coastal seafood dining recommendations",
    ],
  },
  {
    id: "village-community",
    number: "07",
    title: "Village & Community Experiences",
    image: "/images/generated/spice-gardens.webp",
    idealDuration: "Full / Half Day",
    locations: "Kumbalangi · Aymanam · Wayanad · Alleppey Countryside",
    description:
      "Connect gently with rural life through village canal boat rides, coir and handloom craft visits, and honest conversations with local hosts.",
    highlights: [
      "Visits with coir spinners, potters, and handloom weavers",
      "Small country boat excursions through quiet village waterways",
      "Organic homestead and spice-garden visits",
      "Respectful community-led interactions paced around rural life",
    ],
  },
];
