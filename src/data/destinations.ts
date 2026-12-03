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
    image: "/images/DESTINATIONS/1.jpg",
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
    image: "/images/DESTINATIONS/2.jpg",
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
    image: "/images/DESTINATIONS/3.jpg",
    shortVibe: "Spice-scented breezes & guided Periyar Lake excursions.",
    overview:
      "Home to the Periyar Tiger Reserve. Experience gentle morning boat excursions across Periyar Lake, fragrant spice walks with knowledgeable hosts, and seasonal rainforest bamboo rafting permits.",
    highlights: ["Periyar Lake Boat Excursions", "Fragrant Spice Farm Walks", "Guided Forest & Rafting Trails"],
  },
  {
    id: "alleppey",
    name: "Alleppey (Alappuzha)",
    state: "Kerala",
    stateCategory: "kerala",
    region: "Emerald Central Backwaters",
    image: "/images/DESTINATIONS/4.jpg",
    shortVibe: "Handcrafted private houseboats & tranquil palm canals.",
    overview:
      "The heart of Kerala's backwaters. Glide through narrow palm-shaded village canals on a private, handcrafted wooden kettuvallam with an onboard crew preparing traditional coastal meals.",
    highlights: ["Private Kettuvallam Cruises", "Narrow Village Canoe Rides", "Quiet Sunset Moorings"],
  },
  {
    id: "kumarakom",
    name: "Kumarakom",
    state: "Kerala",
    stateCategory: "kerala",
    region: "Vembanad Lake Sanctuary",
    image: "/images/DESTINATIONS/5.jpg",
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
    image: "/images/DESTINATIONS/6.jpg",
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
    image: "/images/DESTINATIONS/7.jpg",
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
    image: "/images/DESTINATIONS/8.jpg",
    shortVibe: "Striped lighthouse, crescent bays & relaxed seaside stays.",
    overview:
      "Kerala's classic seaside town featuring three crescent-shaped bays, the iconic Vizhinjam lighthouse, and restful cliffside and coastal stays with Ayurvedic wellness options.",
    highlights: ["Lighthouse Beach Vistas", "Crescent Bay Walks", "Cliffside Coastal Stays"],
  },

  // --- TAMIL NADU (4 DESTINATIONS) ---
  {
    id: "ooty",
    name: "Ooty",
    state: "Tamil Nadu",
    stateCategory: "tamil-nadu",
    region: "Nilgiri Blue Mountains",
    image: "/images/DESTINATIONS/9.jpg",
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
    image: "/images/DESTINATIONS/10.jpg",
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
    image: "/images/DESTINATIONS/11.jpg",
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
    image: "/images/DESTINATIONS/12.jpg",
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
    image: "/images/DESTINATIONS/13.jpg",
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
    image: "/images/DESTINATIONS/14.jpg",
    shortVibe: "Illuminated royal palace, sandalwood markets & silk weaving.",
    overview:
      "The city of royal palaces and sandalwood. Visit the opulent Mysore Palace illuminated by 100,000 bulbs, browse vibrant Devaraja fruit and spice markets, and see heritage silk weaving.",
    highlights: ["Opulent Illuminated Palace", "Historic Devaraja Market", "Heritage Sandalwood Artisans"],
  },
  {
    id: "chikmagalur",
    name: "Chikkamagaluru (Chikmagalur)",
    state: "Karnataka",
    stateCategory: "karnataka",
    region: "Coffee Highlands of Karnataka",
    image: "/images/DESTINATIONS/15.jpg",
    shortVibe: "Mullayanagiri peaks, Baba Budan coffee hills & mountain streams.",
    overview:
      "Widely celebrated as the historic birthplace of Indian coffee. Dramatic mountain ridges including Mullayanagiri, remote estate walks, and crisp highland air (note: beach photo slot pending replacement).",
    highlights: ["Mullayanagiri Peak Walks", "Heritage Coffee Plantation Trails", "Quiet Estate Stays"],
  },
  {
    id: "hampi",
    name: "Hampi",
    state: "Karnataka",
    stateCategory: "karnataka",
    region: "UNESCO Vijayanagara Empire",
    image: "/images/DESTINATIONS/16.jpg",
    shortVibe: "Ancient stone boulder empire, chariot temples & Tungabhadra River.",
    overview:
      "A UNESCO World Heritage marvel. Surreal landscapes of giant granite boulders strewn across the ruins of the 14th-century Vijayanagara Empire, stone chariots, and sacred river ghats.",
    highlights: ["UNESCO Vijayanagara Ruins", "Vittala Stone Chariot Temple", "Tungabhadra Coracle Rides"],
  },

  // --- ADDITIONAL KERALA LAUNCH DESTINATIONS (MALABAR, CENTRAL & SOUTH) ---
  {
    id: "kozhikode",
    name: "Kozhikode (Calicut)",
    state: "Kerala",
    stateCategory: "kerala",
    region: "Malabar Coast & Culinary Capital",
    image: "/images/DESTINATIONS/6.jpg",
    shortVibe: "Historic spice port, Malabar hospitality & celebrated coastal cuisine.",
    overview:
      "The historic spice capital of the Malabar coast and home base of Journeys by Jibu Thomas. Known for warm hospitality, Beypore wooden boat-building traditions, quiet beaches, and iconic Malabar culinary heritage.",
    highlights: ["Malabar Culinary Trails", "Beypore Uru Boatyards", "Kappad & Kozhikode Coast"],
  },
  {
    id: "kannur",
    name: "Kannur",
    state: "Kerala",
    stateCategory: "kerala",
    region: "North Kerala & Living Folklore",
    image: "/images/DESTINATIONS/7.jpg",
    shortVibe: "Sacred Theyyam rituals, handloom weavers & secluded beaches.",
    overview:
      "A treasure trove of living North Kerala culture. Experience seasonal village Theyyam traditions, historic coastal forts, handloom weaving communities, and peaceful stretches of unspoilt Malabar coastline.",
    highlights: ["Seasonal Theyyam Traditions", "St. Angelo Fort & Coastline", "Traditional Handloom Weaving"],
  },
  {
    id: "thalassery",
    name: "Thalassery",
    state: "Kerala",
    stateCategory: "kerala",
    region: "Malabar Maritime & Heritage Town",
    image: "/images/DESTINATIONS/6.jpg",
    shortVibe: "Heritage piers, spice trade history & authentic Malabar kitchens.",
    overview:
      "Steeped in colonial and spice-trading history along the Malabar coast, Thalassery charms visitors with historic forts, heritage bakeries, quiet beaches, and storied regional cuisine.",
    highlights: ["Thalassery Fort & Pier", "Malabar Heritage Trails", "Coastal Culinary Heritage"],
  },
  {
    id: "kasaragod-bekal",
    name: "Kasaragod & Bekal",
    state: "Kerala",
    stateCategory: "kerala",
    region: "Northernmost Coast & Backwaters",
    image: "/images/DESTINATIONS/8.jpg",
    shortVibe: "Sweeping laterite sea fort, palm-lined lagoons & quiet beaches.",
    overview:
      "Where Kerala's serene northern backwaters meet the Arabian Sea beneath the dramatic coastal ramparts of Bekal Fort. Ideal for unhurried seaside stays far from busy tourist circuits.",
    highlights: ["Bekal Fort Coastal Ramparts", "Valiyaparamba Backwaters", "Uncrowded Northern Beaches"],
  },
  {
    id: "vagamon",
    name: "Vagamon",
    state: "Kerala",
    stateCategory: "kerala",
    region: "Idukki Mist Meadows & Pine Valleys",
    image: "/images/DESTINATIONS/1.jpg",
    shortVibe: "Rolling green meadows, pine forests & cool highland quiet.",
    overview:
      "A tranquil hill station of rolling grassy meadows, pine groves, and misty valleys in central Kerala—ideal for travellers seeking peaceful walks and serene mountain stays.",
    highlights: ["Pine Forest & Meadow Walks", "Tea Valley Viewpoints", "Quiet Highland Retreats"],
  },
  {
    id: "athirappilly",
    name: "Athirappilly",
    state: "Kerala",
    stateCategory: "kerala",
    region: "Sholayar Rainforest & Waterfalls",
    image: "/images/DESTINATIONS/2.jpg",
    shortVibe: "Cascading rainforest waterfalls, riverside lodges & forest drives.",
    overview:
      "Set at the edge of the Sholayar rainforests along the Chalakudy River, Athirappilly offers dramatic waterfall vistas, rich hornbill habitats, and scenic forest-lined drives.",
    highlights: ["Athirappilly & Vazhachal Falls", "Sholayar Forest Drives", "Riverside Nature Stays"],
  },
  {
    id: "thiruvananthapuram",
    name: "Thiruvananthapuram",
    state: "Kerala",
    stateCategory: "kerala",
    region: "Southern Heritage Capital",
    image: "/images/DESTINATIONS/8.jpg",
    shortVibe: "Travancore architecture, museums, palm avenues & coastal charm.",
    overview:
      "Kerala's graceful southern capital blending Travancore heritage architecture, cultural museums, tree-lined avenues, and easy access to serene coastal stretches.",
    highlights: ["Travancore Heritage Landmarks", "Napier Museum & Art Galleries", "Southern Coastal Gateway"],
  },

  // --- ADDITIONAL SOUTH INDIA CURATED DESTINATIONS ---
  {
    id: "coonoor",
    name: "Coonoor",
    state: "Tamil Nadu",
    stateCategory: "tamil-nadu",
    region: "Nilgiri Tea & Heritage Hills",
    image: "/images/DESTINATIONS/9.jpg",
    shortVibe: "Boutique tea estates, Sim's Park & misty Nilgiri railway.",
    overview:
      "A serene neighbour to Ooty in the Nilgiri hills, prized for boutique tea estates, century-old botanical gardens, and scenic heritage mountain rail journeys.",
    highlights: ["Boutique Tea Estate Visits", "Sim's Park Botanical Walk", "Nilgiri Mountain Railway"],
  },
  {
    id: "valparai",
    name: "Valparai",
    state: "Tamil Nadu",
    stateCategory: "tamil-nadu",
    region: "Anamalai Rainforest & Tea Plateau",
    image: "/images/DESTINATIONS/10.jpg",
    shortVibe: "Hairpin mountain drives, tea estates & wildlife corridors.",
    overview:
      "High in the Anamalai hills bordering Kerala, Valparai offers quiet estate bungalows, rainforest wildlife corridors, and unforgettable scenic drives above Sholayar.",
    highlights: ["Anamalai Wildlife Corridors", "Heritage Tea Estate Stays", "Scenic Ghat Hairpin Drives"],
  },
];
