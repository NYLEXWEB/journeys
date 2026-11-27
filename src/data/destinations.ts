export interface DestinationItem {
  id: string;
  name: string;
  state: "Kerala" | "Tamil Nadu" | "Karnataka";
  stateCategory: "kerala" | "tamil-nadu" | "karnataka";
  region: string;
  image: string;
  shortVibe: string;
  overview: string;
  highlights: string[];
}

export type DestinationCategory = "all" | "kerala" | "tamil-nadu" | "karnataka";

export interface CategoryOption {
  id: DestinationCategory;
  label: string;
  count: number;
}

export const DESTINATIONS_DATA: DestinationItem[] = [
  // --- KERALA (8 DESTINATIONS) ---
  {
    id: "munnar",
    name: "Munnar",
    state: "Kerala",
    stateCategory: "kerala",
    region: "Western Ghats Highlands",
    image: "/images/generated/tea-plantation-approach.webp",
    shortVibe: "Misty tea hills & colonial plantation bungalows.",
    overview:
      "Perched high in the Western Ghats at 1,600 metres, Munnar is South India's premier highland retreat. Endless emerald tea plantations, cool mountain air, and private heritage planters' bungalows nestled in cloud-shrouded valleys.",
    highlights: ["Private Tea Estate Walks", "Top Station Sunrise Vistas", "Restored Colonial Bungalows"],
  },
  {
    id: "wayanad",
    name: "Wayanad",
    state: "Kerala",
    stateCategory: "kerala",
    region: "Northern Rainforest Ghats",
    image: "/images/generated/spice-gardens.webp",
    shortVibe: "Ancient caves, cardamom valleys & quiet forest hideaways.",
    overview:
      "A lush highland paradise in northern Kerala known for its ancient Edakkal caves, dense bio-diverse rainforests, organic cardamom plantations, and secluded eco-resorts tucked beneath the canopy.",
    highlights: ["Cardamom Plantation Treks", "Edakkal Cave Heritage", "Wildlife & Bird Sanctuaries"],
  },
  {
    id: "thekkady",
    name: "Thekkady",
    state: "Kerala",
    stateCategory: "kerala",
    region: "Periyar Wildlife Sanctuary",
    image: "/images/generated/hero-kerala.webp",
    shortVibe: "Spice-scented breezes & wild elephant lake safaris.",
    overview:
      "Home to the famous Periyar Tiger Reserve. Experience gentle morning boat safaris across Periyar Lake, fragrant spice walks with botanists, and tranquil rainforest bamboo rafting.",
    highlights: ["Lake Boat Safaris", "Fragrant Spice Farm Walks", "Rainforest Bamboo Rafting"],
  },
  {
    id: "alleppey",
    name: "Alleppey",
    state: "Kerala",
    stateCategory: "kerala",
    region: "Emerald Central Backwaters",
    image: "/images/generated/houseboat-backwaters.webp",
    shortVibe: "Private luxury houseboats & tranquil palm canals.",
    overview:
      "The undisputed heart of the backwaters. Glide through narrow palm-shaded village canals on a private, handcrafted wooden kettuvallam with your personal chef preparing coastal banquets.",
    highlights: ["Private Luxury Kettuvallam Cruise", "Narrow Village Canoe Rides", "Sunset Lagoon Dining"],
  },
  {
    id: "kumarakom",
    name: "Kumarakom",
    state: "Kerala",
    stateCategory: "kerala",
    region: "Vembanad Lake Sanctuary",
    image: "/images/generated/luxury-resort-stay.webp",
    shortVibe: "Lakeside luxury, bird sanctuaries & quiet wellness.",
    overview:
      "Set against the vast expanses of Vembanad Lake, Kumarakom offers world-class migratory birdwatching, serene lakeside luxury retreats, and authentic Ayurvedic therapies.",
    highlights: ["Vembanad Bird Sanctuary", "Lakeside Sunset Cruises", "Authentic Ayurvedic Spas"],
  },
  {
    id: "fort-kochi",
    name: "Fort Kochi",
    state: "Kerala",
    stateCategory: "kerala",
    region: "Colonial Maritime Port",
    image: "/images/generated/fort-kochi-heritage.webp",
    shortVibe: "Antique spice avenues, Chinese fishing nets & art cafes.",
    overview:
      "A living museum of Portuguese, Dutch, and British history. Stroll through Jew Town antique shops, art galleries, and witness centuries-old Kathakali dramatic arts by the sea.",
    highlights: ["Chinese Fishing Nets at Twilight", "Jew Town & Synagogue", "Kathakali Performance Arts"],
  },
  {
    id: "varkala",
    name: "Varkala",
    state: "Kerala",
    stateCategory: "kerala",
    region: "Southern Red Cliff Coast",
    image: "/images/generated/coastal-varkala.webp",
    shortVibe: "Dramatic laterite cliffs, Arabian Sea sunsets & coastal quiet.",
    overview:
      "Unique red cliffs dropping dramatically into golden sand shores. Ideal for quiet seaside rejuvenation, gentle ocean breezes, and uncrowded coastal relaxation.",
    highlights: ["Laterite Cliff-top Walks", "Secluded Papanasam Beach", "Coastal Yoga & Ayurveda"],
  },
  {
    id: "kovalam",
    name: "Kovalam",
    state: "Kerala",
    stateCategory: "kerala",
    region: "Historic Crescent Beach",
    image: "/images/generated/hero-kerala.webp",
    shortVibe: "Striped lighthouse, calm swimming bays & seaside luxury.",
    overview:
      "Kerala's iconic vintage seaside destination featuring three crescent-shaped bays, a famous striped lighthouse, and secluded luxury five-star cliffside resorts.",
    highlights: ["Lighthouse Beach Vistas", "Calm Arabian Sea Swimming", "Luxury Cliffside Spas"],
  },

  // --- TAMIL NADU (4 DESTINATIONS) ---
  {
    id: "ooty",
    name: "Ooty",
    state: "Tamil Nadu",
    stateCategory: "tamil-nadu",
    region: "Nilgiri Blue Mountains",
    image: "/images/generated/tea-plantation-approach.webp",
    shortVibe: "Heritage toy train, eucalyptus forests & botanical gardens.",
    overview:
      "The Queen of Hill Stations in the Nilgiris. Ride the UNESCO World Heritage mountain toy train, stroll through century-old botanical gardens, and explore quiet Toda tribal settlements.",
    highlights: ["UNESCO Mountain Toy Train", "Centuries-Old Botanical Gardens", "Quiet Nilgiri Tea Ridges"],
  },
  {
    id: "kodaikanal",
    name: "Kodaikanal",
    state: "Tamil Nadu",
    stateCategory: "tamil-nadu",
    region: "Palani Cloud Hills",
    image: "/images/generated/spice-gardens.webp",
    shortVibe: "Star-shaped lake, pine forests & pillar rock vistas.",
    overview:
      "Nestled in the Palani Hills, Kodaikanal is prized for its cool alpine climate, tranquil star-shaped lake, fragrant pine forests, and dramatic cliff viewpoints.",
    highlights: ["Tranquil Star Lake Boating", "Fragrant Pine Forest Walks", "Pillar Rocks Vistas"],
  },
  {
    id: "madurai",
    name: "Madurai",
    state: "Tamil Nadu",
    stateCategory: "tamil-nadu",
    region: "Ancient Temple Heartland",
    image: "/images/generated/fort-kochi-heritage.webp",
    shortVibe: "Dravidian gopuram towers, night ceremonies & jasmine bazaars.",
    overview:
      "One of the oldest continuously inhabited cities in the world. Marvel at the soaring sculpted gopurams of Meenakshi Amman Temple and witness the sacred nightly divine procession.",
    highlights: ["Meenakshi Amman Temple", "Nightly Bedchamber Procession", "Fragrant Jasmine Flower Market"],
  },
  {
    id: "rameswaram",
    name: "Rameswaram",
    state: "Tamil Nadu",
    stateCategory: "tamil-nadu",
    region: "Sacred Island & Pamban Straits",
    image: "/images/generated/coastal-varkala.webp",
    shortVibe: "Iconic ocean cantilever bridge, 1,000-pillar temple corridors.",
    overview:
      "A sacred island city connected to mainland India by the engineering marvel of Pamban Sea Bridge. Famous for Ramanathaswamy Temple's record-setting pillared corridors and sacred theertham wells.",
    highlights: ["Historic Pamban Sea Bridge", "Ramanathaswamy Pillar Corridors", "Ghost Town of Dhanushkodi"],
  },

  // --- KARNATAKA (4 DESTINATIONS) ---
  {
    id: "coorg",
    name: "Coorg",
    state: "Karnataka",
    stateCategory: "karnataka",
    region: "Kodagu Coffee Highlands",
    image: "/images/generated/spice-gardens.webp",
    shortVibe: "Arabica coffee estates, cascading waterfalls & Kodava cuisine.",
    overview:
      "Known as the Scotland of India. Misty slopes cloaked in Arabica coffee and black pepper vines, private estate stays, and authentic Kodava hospitality and cuisine.",
    highlights: ["Private Coffee Estate Stays", "Abbey & Iruppu Waterfalls", "Traditional Kodava Banquets"],
  },
  {
    id: "mysore",
    name: "Mysore",
    state: "Karnataka",
    stateCategory: "karnataka",
    region: "Royal Heritage City",
    image: "/images/generated/fort-kochi-heritage.webp",
    shortVibe: "Illuminated royal palace, sandalwood markets & silk weaving.",
    overview:
      "The city of royal palaces and sandalwood. Visit the opulent Mysore Palace illuminated by 100,000 bulbs, browse vibrant Devaraja fruit and spice markets, and see heritage silk weaving.",
    highlights: ["Opulent Illuminated Palace", "Historic Devaraja Market", "Heritage Sandalwood Artisans"],
  },
  {
    id: "chikmagalur",
    name: "Chikmagalur",
    state: "Karnataka",
    stateCategory: "karnataka",
    region: "Birthplace of Indian Coffee",
    image: "/images/generated/tea-plantation-approach.webp",
    shortVibe: "Mullayanagiri peaks, bababudan coffee hills & mountain streams.",
    overview:
      "The birthplace of coffee in India. Dramatic mountain peaks including Karnataka's highest summit Mullayanagiri, remote coffee trails, and crisp, fresh mountain air.",
    highlights: ["Mullayanagiri Peak Treks", "Heritage Coffee Plantation Walks", "Mountain Stream Hideaways"],
  },
  {
    id: "hampi",
    name: "Hampi",
    state: "Karnataka",
    stateCategory: "karnataka",
    region: "UNESCO Vijayanagara Empire",
    image: "/images/generated/fort-kochi-heritage.webp",
    shortVibe: "Ancient stone boulder empire, chariot temples & Tungabhadra River.",
    overview:
      "A UNESCO World Heritage marvel. Surreal landscapes of giant granite boulders strewn across the ruins of the 14th-century Vijayanagara Empire, stone chariots, and sacred river ghats.",
    highlights: ["UNESCO Vijayanagara Ruins", "Vittala Stone Chariot Temple", "Tungabhadra Coracle Rides"],
  },
];
