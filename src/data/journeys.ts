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
    image: "/images/TRAVEL WITH JIBU/24.jpg",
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
    image: "/images/TRAVEL WITH JIBU/25.jpg",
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
    image: "/images/TRAVEL WITH JIBU/26.jpg",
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
    image: "/images/TRAVEL WITH JIBU/27.jpg",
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
    image: "/images/TRAVEL WITH JIBU/28.jpg",
  },
  {
    id: "bespoke-kerala-holidays",
    number: "06",
    title: "Bespoke Kerala Holidays",
    route: "KOZHIKODE · WAYANAD · MUNNAR · ALLEPPEY",
    duration: "Custom Duration",
    shortVibe: "Privately shaped Kerala itineraries across budgets and travel styles.",
    overview:
      "Every Bespoke Kerala Holiday starts from a blank canvas—crafted around your preferred pace, comfort category, boutique stays, and personal interests with dedicated support from Jibu Thomas.",
    highlights: [
      "Designed From Scratch Around Your Dates",
      "Stays Matched Across Budget Categories",
      "Private Air-Conditioned Chauffeur Vehicle",
      "Dedicated On-Trip Support",
    ],
    image: "/images/TRAVEL WITH JIBU/24.jpg",
  },
  {
    id: "private-chauffeur-journeys",
    number: "07",
    title: "Private Chauffeur-Driven Journeys",
    route: "KOCHI · MUNNAR · THEKKADY · KUMARAKOM",
    duration: "Flexible Pacing",
    shortVibe: "Door-to-door scenic touring with courteous local drivers.",
    overview:
      "Travel seamlessly across Kerala and South India in a comfortable air-conditioned vehicle matched to your group size, led by seasoned local drivers who know highland passes and quiet backroads.",
    highlights: [
      "Experienced Regional Chauffeurs",
      "Sedans, SUVs & Family Vans Available",
      "Unhurried Scenic Photo & Tea Stops",
      "Airport-to-Airport Seamless Transfers",
    ],
    image: "/images/WAYS TO TRAVEL & STAYS/29.jpg",
  },
  {
    id: "malabar-north-kerala",
    number: "08",
    title: "Malabar & North Kerala Journeys",
    route: "KOZHIKODE · THALASSERY · KANNUR · BEKAL · WAYANAD",
    duration: "7 Days · 6 Nights",
    shortVibe: "Authentic Malabar heritage, coastal forts, cuisine & misty hills.",
    overview:
      "Explore Kerala's northern heartland from our home base in Calicut—combining storied Malabar kitchens, seasonal Theyyam folklore in Kannur, Bekal's sea fort, and Wayanad's forested valleys.",
    highlights: [
      "Authentic Malabar Culinary Encounters",
      "Kannur Cultural & Coastal Heritage",
      "Bekal Fort & Northern Backwaters",
      "Wayanad Spice & Forest Trails",
    ],
    image: "/images/DESTINATIONS/6.jpg",
  },
  {
    id: "senior-friendly-journeys",
    number: "09",
    title: "Senior-Friendly Journeys",
    route: "FORT KOCHI · KUMARAKOM · VARKALA · KOVALAM",
    duration: "8 Days · 7 Nights",
    shortVibe: "Gentle road distances, accessible stays & unhurried mornings.",
    overview:
      "Thoughtfully paced for senior travellers who value comfort without compromise—featuring short scenic drives, ground-floor or minimal-step room requests, and calm multi-night stays.",
    highlights: [
      "Realistic, Unhurried Driving Distances",
      "Step-Free & Ground-Floor Stay Requests",
      "Gentle Backwater & Lakeside Experiences",
      "Attentive Dietary & Mobility Care",
    ],
    image: "/images/WAYS TO TRAVEL & STAYS/31.jpg",
  },
  {
    id: "slow-travel-immersive",
    number: "10",
    title: "Slow Travel & Immersive Journeys",
    route: "FORT KOCHI · AYMANAM · MUNNAR · KOZHIKODE",
    duration: "12 Days · 11 Nights",
    shortVibe: "Fewer hotel changes, deeper local roots & unhurried mornings.",
    overview:
      "Designed for travellers who prefer lingering in each region—spending three or four nights at welcoming homestays and heritage retreats to truly connect with local rhythms.",
    highlights: [
      "Extended Multi-Night Regional Stays",
      "Community & Artisan Interactions",
      "Unhurried Morning Village Walks",
      "Regional Home-Hosted Dining",
    ],
    image: "/images/CURATED EXPERIENCES/23.jpg",
  },
  {
    id: "solo-traveller-journeys",
    number: "11",
    title: "Solo Traveller Journeys",
    route: "FORT KOCHI · MUNNAR · ALLEPPEY · VARKALA",
    duration: "7 to 10 Days",
    shortVibe: "Safe, welcoming private travel with dedicated local support.",
    overview:
      "Independent travel across South India with the reassurance of vetted boutique homestays, a trusted private chauffeur, and direct personal check-ins from Jibu Thomas throughout your trip.",
    highlights: [
      "Trusted Local Hosts & Homestays",
      "Dedicated Vetted Private Chauffeur",
      "Curated Cultural & Culinary Walks",
      "Personal On-Trip Guidance",
    ],
    image: "/images/TRAVEL WITH JIBU/25.jpg",
  },
  {
    id: "luxury-boutique-holidays",
    number: "12",
    title: "Luxury & Boutique Holidays",
    route: "MUNNAR · KUMARAKOM · BEKAL · COORG",
    duration: "9 Days · 8 Nights",
    shortVibe: "Understated luxury through heritage bungalows & thoughtful detail.",
    overview:
      "Focused on genuine sense of place and refined personal care—pairing restored planters' bungalows, quiet lakeside retreats, and private houseboats with unhurried service.",
    highlights: [
      "Heritage Planters' Bungalows & Retreats",
      "Private Luxury Houseboat Stays",
      "Tailored Wellness & Dining Touches",
      "Discreet, Attentive Coordination",
    ],
    image: "/images/WAYS TO TRAVEL & STAYS/30.jpg",
  },
  {
    id: "private-day-tours",
    number: "13",
    title: "Private Day Tours & Short Breaks",
    route: "FORT KOCHI · ALLEPPEY · ATHIRAPPILLY · KOZHIKODE",
    duration: "1 to 4 Days",
    shortVibe: "Thoughtful short escapes, port excursions & weekend getaways.",
    overview:
      "Ideal for cruise-port arrivals, business-trip extensions, or brief regional escapes—experiencing backwater canoes, spice markets, waterfalls, or Malabar food trails in a relaxed day or weekend.",
    highlights: [
      "Flexible Half-Day & Full-Day Routes",
      "Port & Airport Pickups Included",
      "Local Guides & Culinary Stops",
      "Private Chauffeur Comfort",
    ],
    image: "/images/CURATED EXPERIENCES/17.jpg",
  },
  {
    id: "special-interest-journeys",
    number: "14",
    title: "Special Interest Journeys",
    route: "THATTEKAD · KOZHIKODE · KANNUR · CHETTINAD",
    duration: "Custom Thematic",
    shortVibe: "Built around birding, photography, Ayurveda, textiles or cuisine.",
    overview:
      "Deep-dive journeys curated around your passion—from birdwatching with regional naturalists and Malabar culinary trails to architectural photography and traditional wellness.",
    highlights: [
      "Naturalist-Led Birdwatching Trails",
      "Culinary & Spice Heritage Focus",
      "Photography-Friendly Golden-Hour Pacing",
      "Traditional Ayurveda Consultations",
    ],
    image: "/images/WAYS TO TRAVEL & STAYS/32.jpg",
  },
];
