export type ExperienceFilterCategory =
  | "all"
  | "waterways"
  | "highlands"
  | "wildlife"
  | "heritage"
  | "coastal"
  | "culinary"
  | "wellness";

export interface StaticExperienceItem {
  id: string;
  number: string;
  title: string;
  image: string;
  imageAlt?: string;
  idealDuration: string;
  locations: string;
  description: string;
  highlights: string[];
  categories: Exclude<ExperienceFilterCategory, "all">[];
  suitability: string;
  seasonality: string;
  bookingNotes: string;
}

export const EXPERIENCES_DATA: StaticExperienceItem[] = [
  {
    id: "backwaters",
    number: "01",
    title: "Backwater & Houseboat Experiences",
    image: "/images/CURATED EXPERIENCES/17.jpg",
    imageAlt: "Wooden houseboat gliding past coconut palms in Kerala backwaters",
    idealDuration: "1 to 3 Nights",
    locations: "Alleppey · Kumarakom · Vembanad Lake · Valiyaparamba",
    description:
      "Drift gently along the canals and lagoons of Alleppey, Kumarakom, or North Kerala's Valiyaparamba aboard a private kettuvallam or open wooden canoe, accompanied by freshly cooked coastal dishes.",
    highlights: [
      "Private kettuvallam options across quiet morning and late-afternoon canal stretches",
      "Onboard cook preparing simple local meals matched to dietary notes",
      "Early-morning country canoe excursions into narrow village water lanes",
      "Day-cruise options available if preferred over sleeping onboard",
    ],
    categories: ["waterways"],
    suitability: "Well suited to couples, families, and seniors; gangplank boarding steps vary by jetty.",
    seasonality: "Year-round; October–March offers crisp breezes, while monsoon months stay green and uncrowded.",
    bookingNotes: "Houseboat air-conditioning operating hours and navigation windows vary by boat category and state canal curfews.",
  },
  {
    id: "hill-stations",
    number: "02",
    title: "Hill Stations & Plantation Trails",
    image: "/images/CURATED EXPERIENCES/18.jpg",
    imageAlt: "Rolling mist over green tea plantation hills in Munnar",
    idealDuration: "3 to 5 Days",
    locations: "Munnar · Wayanad · Vagamon · Ooty · Coorg · Valparai",
    description:
      "Spend cool, quiet mornings among tea, cardamom, and Arabica coffee slopes in the Western Ghats. Pair heritage planters' bungalows with unhurried guided walks along ridge viewpoints.",
    highlights: [
      "Character stays in restored estate bungalows and woodland cottages",
      "Guided tea estate and factory walks (factory access follows operational schedules)",
      "Morning viewpoint outings tailored to clearer early hours",
      "Cardamom, pepper, and coffee plantation introductions with estate hosts",
    ],
    categories: ["highlands", "wildlife"],
    suitability: "Appeals to walkers, families, and couples; gentle flat estate paths available on request.",
    seasonality: "September–May stays comfortable; June–August brings heavy monsoon showers and misty trails.",
    bookingNotes: "Winding mountain ghat roads require daylight driving and steady motion-friendly pacing.",
  },
  {
    id: "nature-wildlife",
    number: "03",
    title: "Nature & Wildlife Experiences",
    image: "/images/CURATED EXPERIENCES/19.jpg",
    imageAlt: "Sunlight filtering through tranquil Western Ghats forest canopy",
    idealDuration: "2 to 4 Days",
    locations: "Thekkady · Wayanad · Periyar · Thattekkad · Nagarhole",
    description:
      "Explore the biodiversity of the Western Ghats through Forest Department boat excursions on Periyar Lake, quiet lowland birding in Thattekkad, and guided forest walks with licensed naturalists.",
    highlights: [
      "Morning or afternoon Periyar Lake boat excursions",
      "Bamboo rafting and nature walks led by Forest Department guides",
      "Early-morning birdwatching outings tailored to seasonal migration",
      "Patient natural history observation without disturbing habitats",
    ],
    categories: ["wildlife", "highlands"],
    suitability: "Best for curious nature lovers, families with older children, and birdwatchers.",
    seasonality: "October–May generally offers drier forest trails; heavy rains may pause rafting or trekking permits.",
    bookingNotes: "All wildlife sightings are completely seasonal and never guaranteed; Forest Department permits are subject to daily capacity quotas.",
  },
  {
    id: "culture-heritage",
    number: "04",
    title: "Culture & Heritage Journeys",
    image: "/images/CURATED EXPERIENCES/20.jpg",
    imageAlt: "Traditional South Indian classical performing arts and living heritage",
    idealDuration: "3 to 6 Days",
    locations: "Fort Kochi · Kannur · Madurai · Mysore · Hampi",
    description:
      "Discover South India's living heritage through seasonal Theyyam rituals in North Kerala, Kathakali performances in Fort Kochi, and guided walks across historic port quarters, temple towns, and Vijayanagara ruins.",
    highlights: [
      "Respectful seasonal visits to North Kerala village Theyyam (typically Nov–May)",
      "Kathakali makeup observation and evening performance seating",
      "Walking tours through historic port lanes, palaces, and craft studios",
      "Courtyard & Dravidian temple orientation (respecting local dress and inner-sanctum rules)",
    ],
    categories: ["heritage"],
    suitability: "Welcomes all ages, solo guests, and cultural travellers.",
    seasonality: "Theyyam runs mainly Nov–May; heritage towns can be explored year-round with midday shade breaks.",
    bookingNotes: "Active temple precincts follow strict dress codes and inner access rules for non-Hindu visitors; guided orientation respects local custom.",
  },
  {
    id: "beaches-coastal",
    number: "05",
    title: "Beaches & Coastal Hideaways",
    image: "/images/CURATED EXPERIENCES/21.jpg",
    imageAlt: "Golden coastline and calm evening waves along Kerala's Arabian Sea",
    idealDuration: "3 to 5 Days",
    locations: "Varkala · Marari · Kovalam · Bekal · Kannur",
    description:
      "Unwind along Kerala's Arabian Sea coast—from Varkala's laterite cliffs and quiet fishing stretches at Marari to northern beaches near Kannur and Bekal—framed by small coastal retreats.",
    highlights: [
      "Low-rise seaside cottages and quiet beach bungalows",
      "Morning shoreline walks alongside traditional fishing communities",
      "Easy pairing as a restful final chapter after highland & backwater touring",
      "Optional seaside Ayurveda or gentle sunrise yoga sessions",
    ],
    categories: ["coastal", "wellness"],
    suitability: "Great end-of-trip recovery for families, couples, and seniors.",
    seasonality: "November–March brings gentle breezes and calmer surf; June–September has strong swells.",
    bookingNotes: "Arabian Sea currents can be strong during monsoon and transitional tides; swimming suitability depends on daily coastal conditions.",
  },
  {
    id: "culinary-food",
    number: "06",
    title: "Culinary & Local Food Experiences",
    image: "/images/CURATED EXPERIENCES/22.jpg",
    imageAlt: "Freshly prepared Kerala Sadhya and regional dishes served traditionally",
    idealDuration: "Custom Integrated",
    locations: "Central Kerala · Fort Kochi · Kozhikode · Chettinad",
    description:
      "Explore South India's distinct kitchens through home-hosted cooking demonstrations, traditional banana-leaf Sadhya meals, spice garden tastings, and curated local restaurant tips matched to your comfort level.",
    highlights: [
      "Traditional vegetarian Kerala Sadhya lunch served on banana leaves",
      "Home-hosted cooking sessions with welcoming regional families",
      "Organic spice farm walks highlighting black pepper, cardamom, and nutmeg",
      "Vegetarian, gluten-free, mild-spice, and dietary adaptations arranged ahead",
    ],
    categories: ["culinary", "heritage"],
    suitability: "Enjoyed by all travellers, including families and first-time visitors to India.",
    seasonality: "Available year-round; spice harvests vary between winter and post-monsoon months.",
    bookingNotes: "Food preferences, allergies, and spice sensitivity are noted in advance before home kitchen visits.",
  },
  {
    id: "village-community",
    number: "07",
    title: "Village & Community Experiences",
    image: "/images/CURATED EXPERIENCES/23.jpg",
    imageAlt: "Quiet village canal boat gliding past rural homes and palms in Kerala",
    idealDuration: "Full / Half Day",
    locations: "Kumbalangi · Aymanam · Aranmula · Wayanad · Alleppey Countryside",
    description:
      "Connect gently with rural life through small-canoe backwater paddles, coir and handloom weaving visits, pottery workshops, and unhurried conversations with local craftspeople.",
    highlights: [
      "Respectful visits to coir spinners, handloom weavers, and bronze mirror artisans",
      "Small non-motorised canoe rides through quiet village canals",
      "Local farm & toddy-tapper heritage introductions where suitable",
      "Community-paced interactions benefiting local family hosts directly",
    ],
    categories: ["waterways", "heritage"],
    suitability: "Rewarding for slow travellers, families with curious children, and small private groups.",
    seasonality: "Morning sessions are comfortable year-round; peak dry heat is best avoided midday.",
    bookingNotes: "Schedules follow working hours of family workshops and artisans, and may adjust around regional holidays.",
  },
  {
    id: "malabar-food-trails",
    number: "08",
    title: "Malabar Food Trails",
    image: "/images/generated/traditional-cuisine.webp",
    imageAlt: "Authentic Malabar spread featuring regional spices, rice dishes and coastal flavours",
    idealDuration: "Half Day to 2 Days",
    locations: "Kozhikode (Calicut) · Thalassery · Kannur",
    description:
      "Rooted in our home base of Kozhikode, explore northern Kerala's storied Arab-Malabar trade kitchens—slow-cooked Malabar biriyani, delicate appams, heritage Thalassery tea-shop snacks, and coastal spice markets.",
    highlights: [
      "Curated evening food trail through historic Kozhikode streets and eateries",
      "Traditional Malabar family home meal introductions",
      "Thalassery heritage bakery and evening snack tastings",
      "Beypore coast & Big Bazaar spice-trading street orientation",
    ],
    categories: ["culinary", "heritage"],
    suitability: "Ideal for food-loving couples, solo travellers, and returning India guests.",
    seasonality: "Operates year-round; evening food markets are especially lively outside heavy downpours.",
    bookingNotes: "Tasting stops are selected personally for hygiene, freshness, and authentic family recipes rather than tourist buffets.",
  },
  {
    id: "local-markets-walks",
    number: "09",
    title: "Local Markets & Walking Tours",
    image: "/images/CURATED EXPERIENCES/20.jpg",
    imageAlt: "Historic South Indian market lanes and cultural heritage walks",
    idealDuration: "Half Day Sessions",
    locations: "Fort Kochi · Kozhikode · Madurai · Mysore",
    description:
      "Step into living historic neighbourhoods on relaxed morning walks with knowledgeable local storytellers—through spice godowns, flower markets, antique Jew Town lanes, and harbourside auctions.",
    highlights: [
      "Cool early-morning walks through spice, produce, and flower markets",
      "Port and colonial-era quarter stories in Fort Kochi and Kozhikode",
      "Artisan workshop and antique lane explorations without commission-driven shopping stops",
      "Leisurely pauses for filter coffee or spiced chai along the way",
    ],
    categories: ["heritage", "culinary"],
    suitability: "Customisable walking distances; lighter shorter routes can be shaped for seniors.",
    seasonality: "Best taken in early morning (7:00–10:00 AM) year-round for cooler air and active market scenes.",
    bookingNotes: "Market days and shop hours vary around Sundays and regional religious festivals.",
  },
  {
    id: "art-cultural-performances",
    number: "10",
    title: "Traditional Art & Cultural Performances",
    image: "/images/CURATED EXPERIENCES/20.jpg",
    imageAlt: "Traditional Kerala classical dance-drama and coastal cultural performance",
    idealDuration: "Evening / Seasonal",
    locations: "Fort Kochi · Thrissur · Kannur · Kozhikode",
    description:
      "Witness South India's living classical and folk traditions—from watching intricate Kathakali chutti makeup backstage and classical Mohiniyattam recitals to Kalaripayattu martial training and seasonal village Theyyam.",
    highlights: [
      "Early entry for Kathakali facial makeup preparation prior to performance",
      "Kalaripayattu dawn training demonstrations at traditional kalari pits",
      "Contextual background notes explaining mudras, percussion, and lore",
      "Seasonal rural Theyyam attendance guided respectfully across North Kerala",
    ],
    categories: ["heritage"],
    suitability: "Great evening cultural anchor for solo travellers, couples, and families.",
    seasonality: "Theatre performances run nightly year-round; authentic village Theyyam is strictly seasonal (Nov–May).",
    bookingNotes: "We confirm exact village Theyyam schedules closer to travel dates because temple festival calendars follow the Malayalam lunar/solar almanac.",
  },
  {
    id: "photography-journeys",
    number: "11",
    title: "Photography Journeys",
    image: "/images/CURATED EXPERIENCES/18.jpg",
    imageAlt: "Soft morning light breaking across Kerala's tea hills for documentary photography",
    idealDuration: "Custom Pacing",
    locations: "Munnar · Alleppey · Fort Kochi · Kozhikode · Hampi",
    description:
      "Routes timed consciously around pre-dawn mist, early harbour activity, calm golden-hour light, and patient stops with your private chauffeur—giving photographers genuine space to work without group pressure.",
    highlights: [
      "Flexible 5:30–6:00 AM departures planned around soft morning light",
      "Roadside pauses coordinated directly with your private chauffeur",
      "Varied subjects from Western Ghats valleys to harbour boats and historic stone ruins",
      "Respectful community engagement and local guidance before portraits",
    ],
    categories: ["highlands", "heritage", "waterways"],
    suitability: "Ideal for solo photographers, hobbyists, and creative pairs.",
    seasonality: "Post-monsoon and winter (Sept–Feb) offer crisp mist and clean skies; monsoon gives dramatic moody cloudscapes.",
    bookingNotes: "Certain temples, sanctuaries, and museum interiors restrict tripods, drones, or flash photography under local law.",
  },
  {
    id: "scenic-drives-countryside",
    number: "12",
    title: "Scenic Drives & Countryside Explorations",
    image: "/images/CURATED EXPERIENCES/18.jpg",
    imageAlt: "Winding Western Ghats tea hills and rural scenic road in South India",
    idealDuration: "Multi-Day / Day Trips",
    locations: "Athirappilly · Valparai · Vagamon · Wayanad · Coorg",
    description:
      "Wind through mist-draped rainforest ghats, tea plateaus, and peaceful rubber and spice country roads with an experienced private chauffeur—pausing naturally at roadside waterfalls, reservoirs, and small tea stalls.",
    highlights: [
      "Rainforest corridor drives linking Athirappilly waterfalls and Valparai plateaus",
      "Unrushed scenic stops chosen for light, mist, and safe pull-outs",
      "Well-maintained vehicles sized for luggage comfort on winding hill roads",
      "Quiet countryside detours off congested intercity highways",
    ],
    categories: ["highlands", "waterways"],
    suitability: "Popular with road-trip lovers, couples, and photographers (note hairpin bends for motion-sensitive guests).",
    seasonality: "Forest waterfalls flow strongest July–November; winter brings clear ridge vistas.",
    bookingNotes: "Select forest checkposts close early around dusk; transit timing is planned well ahead of gate curfews.",
  },
  {
    id: "wellness-restorative-escapes",
    number: "13",
    title: "Wellness & Restorative Escapes",
    image: "/images/generated/luxury-resort-stay.webp",
    imageAlt: "Calm garden retreat surrounded by lush Kerala foliage for restorative wellness stays",
    idealDuration: "4 to 14 Days",
    locations: "Kumarakom · Varkala · Kovalam · Palakkad · Kozhikode",
    description:
      "Slow down in quiet lakeside or coastal sanctuaries featuring established Ayurvedic clinics, gentle yoga pavilions, and restorative wholesome food—whether for mild relaxation or doctor-guided Panchakarma.",
    highlights: [
      "Established Ayurveda retreats with qualified resident Vaidyas (physicians)",
      "Gentle rejuvenation stays (3–6 nights) or structured Panchakarma programmes (10–14+ nights)",
      "Wholesome regional vegetarian cuisine supporting treatments",
      "Ample quiet reading and rest days away from hurried touring schedules",
    ],
    categories: ["wellness", "coastal"],
    suitability: "Adults, seniors, solo guests on restorative breaks, and stressed professionals.",
    seasonality: "Monsoon (June–September) is traditionally favoured for classical Ayurveda, while cool dry months suit gentle yoga & relaxation.",
    bookingNotes: "Ayurvedic treatments are tailored strictly after in-person physician consultation; medical conditions or medications should be shared in advance.",
  },
];
