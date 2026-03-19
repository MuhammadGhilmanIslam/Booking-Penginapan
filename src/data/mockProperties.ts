export interface Property {
  id: string;
  name: string;
  location: string;
  region: string;
  price: number;
  currency: string;
  priceUnit: string;
  images: string[];
  shortDescription: string;
  longDescription: string;
  amenities: string[];
  bedrooms: number;
  bathrooms: number;
  maxGuests: number;
  tags: string[];
  rating: number;
  reviewCount: number;
  featured: boolean;
}

export const MOCK_PROPERTIES: Property[] = [
  {
    id: "prop_001",
    name: "Villa Serenata",
    location: "Ubud, Bali",
    region: "Bali",
    price: 850,
    currency: "USD",
    priceUnit: "night",
    images: [
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1200&q=85",
      "https://images.unsplash.com/photo-1600011689032-8b628b8a8747?w=1200&q=85",
    ],
    shortDescription:
      "A sanctuary of calm nestled amid Ubud's terraced rice paddies, where traditional Balinese architecture meets contemporary refinement.",
    longDescription:
      "Villa Serenata offers an unparalleled retreat in the artistic heart of Ubud. Surrounded by emerald rice terraces and the gentle sounds of the jungle, this villa blends Balinese craftsmanship with modern luxury. Each room has been thoughtfully appointed with hand-carved furnishings, organic textiles, and private balconies overlooking the valley. Wake to the chorus of tropical birds, sip your morning coffee in the open-air pavilion, and let our in-house spa therapists guide you through traditional Balinese healing rituals.",
    amenities: [
      "Private Infinity Pool",
      "Daily Breakfast",
      "Spa Treatment Room",
      "Concierge Service",
      "Air Conditioning",
      "High-Speed WiFi",
      "Private Chef",
      "Airport Transfer",
    ],
    bedrooms: 4,
    bathrooms: 4,
    maxGuests: 8,
    tags: ["Jungle View", "Rice Terrace", "Infinity Pool"],
    rating: 4.97,
    reviewCount: 142,
    featured: true,
  },
  {
    id: "prop_002",
    name: "The Cliffside Estate",
    location: "Uluwatu, Bali",
    region: "Bali",
    price: 1250,
    currency: "USD",
    priceUnit: "night",
    images: [
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1200&q=85",
      "https://images.unsplash.com/photo-1540541338287-41700207dee6?w=1200&q=85",
    ],
    shortDescription:
      "Perched dramatically above the Indian Ocean, this clifftop estate offers uninterrupted horizon views and a sense of absolute privacy.",
    longDescription:
      "The Cliffside Estate commands one of the most breathtaking positions on Bali's Bukit Peninsula. Suspended above the cobalt Indian Ocean, every room frames a living canvas of sky and sea. The estate features a dramatic infinity pool that appears to merge with the horizon, a private cinema room carved into the cliff face, and a temperature-controlled wine cellar housing over 200 labels. Your dedicated butler orchestrates every detail of your stay — from sunrise yoga sessions to candlelit cliff-edge dinners.",
    amenities: [
      "Oceanfront Infinity Pool",
      "Private Beach Club Access",
      "Butler Service",
      "Home Theater",
      "Wine Cellar",
      "Gym",
      "Daily Breakfast",
      "Security",
    ],
    bedrooms: 6,
    bathrooms: 6,
    maxGuests: 12,
    tags: ["Oceanfront", "Clifftop", "Sunset Views"],
    rating: 4.99,
    reviewCount: 89,
    featured: true,
  },
  {
    id: "prop_003",
    name: "Mandala Seminyak",
    location: "Seminyak, Bali",
    region: "Bali",
    price: 620,
    currency: "USD",
    priceUnit: "night",
    images: [
      "https://images.unsplash.com/photo-1563911302283-d2bc129e7570?w=1200&q=85",
      "https://images.unsplash.com/photo-1606046604972-77cc76aee944?w=1200&q=85",
    ],
    shortDescription:
      "An urbane retreat in the heart of Seminyak — steps from world-class dining, curated boutiques, and Bali's legendary sunsets.",
    longDescription:
      "Mandala Seminyak redefines tropical city living. Walled for total privacy yet perfectly positioned within walking distance of Seminyak's finest restaurants and beach clubs. The villa's design celebrates clean lines and natural materials — polished concrete, teak, and volcanic stone — warmed by lush tropical planting throughout. Enjoy the private pool by day, then step out to explore Seminyak's vibrant nightlife and dining scene.",
    amenities: [
      "Private Pool",
      "Tropical Garden",
      "Outdoor Dining Area",
      "Daily Housekeeping",
      "Smart TV",
      "Complimentary Minibar",
      "Bicycle Rental",
      "WiFi",
    ],
    bedrooms: 3,
    bathrooms: 3,
    maxGuests: 6,
    tags: ["Beachside", "Design Villa", "Walkable"],
    rating: 4.92,
    reviewCount: 211,
    featured: false,
  },
  {
    id: "prop_004",
    name: "Ayana Forest Retreat",
    location: "Tabanan, Bali",
    region: "Bali",
    price: 490,
    currency: "USD",
    priceUnit: "night",
    images: [
      "https://images.unsplash.com/photo-1625244724120-1fd1d34d00f6?w=1200&q=85",
      "https://images.unsplash.com/photo-1604604994333-f1b0e9471186?w=1200&q=85",
    ],
    shortDescription:
      "Deep in Bali's verdant hinterland, Ayana Forest Retreat is a haven of birdsong, botanical gardens, and restorative stillness.",
    longDescription:
      "Ayana Forest Retreat sits within a privately managed botanical reserve in Tabanan regency — Bali's lush agricultural heartland. The retreat draws its character from the surrounding jungle canopy, with open-air living areas that blur the boundary between indoors and out. Natural swimming ponds fed by mountain springs, yoga pavilions set among ancient banyan trees, and organic farm-to-table breakfasts make this a sanctuary for those seeking deep restoration.",
    amenities: [
      "Natural Swimming Pond",
      "Botanical Garden Walk",
      "Organic Farm Breakfast",
      "Yoga Pavilion",
      "Sound Bath Sessions",
      "Jungle Trekking",
      "WiFi",
      "Outdoor Shower",
    ],
    bedrooms: 2,
    bathrooms: 2,
    maxGuests: 4,
    tags: ["Forest Retreat", "Eco-Luxury", "Wellness"],
    rating: 4.95,
    reviewCount: 78,
    featured: false,
  },
  {
    id: "prop_005",
    name: "Villa Bulan",
    location: "Lombok, NTB",
    region: "Lombok",
    price: 780,
    currency: "USD",
    priceUnit: "night",
    images: [
      "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=1200&q=85",
      "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=1200&q=85",
    ],
    shortDescription:
      "A secluded coastal estate on Lombok's pristine southwest coast, where white-sand beaches meet crystalline waters untouched by mass tourism.",
    longDescription:
      "Villa Bulan stands as a private oasis on one of Lombok's most unspoiled coastlines. The estate's design draws from traditional Sasak architecture — towering thatched roofs, handwoven bamboo screens, and natural stone walls — reimagined with contemporary luxury. A private stretch of white-sand beach is yours alone, along with kayaks, snorkeling equipment, and sunset terraces facing the Gili Islands. Our in-house chef prepares daily feasts from the freshest catch of local fishermen.",
    amenities: [
      "Private Beach Access",
      "Beachfront Pool",
      "Snorkeling Equipment",
      "Sea Kayaks",
      "Private Chef",
      "Sunset Terrace",
      "Open-Air Cinema",
      "Daily Breakfast",
    ],
    bedrooms: 5,
    bathrooms: 5,
    maxGuests: 10,
    tags: ["Beachfront", "Sasak Architecture", "Island Escape"],
    rating: 4.98,
    reviewCount: 56,
    featured: true,
  },
  {
    id: "prop_006",
    name: "Penthouse Satu",
    location: "Canggu, Bali",
    region: "Bali",
    price: 390,
    currency: "USD",
    priceUnit: "night",
    images: [
      "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=1200&q=85",
      "https://images.unsplash.com/photo-1613553507447-c3396d66534d?w=1200&q=85",
    ],
    shortDescription:
      "A minimalist rooftop sanctuary in Canggu's creative district, conceived for design-conscious travellers who demand curated experiences.",
    longDescription:
      "Penthouse Satu occupies the entire top floor of a bespoke boutique residence in Canggu. The sprawling rooftop terrace offers 360° views across Canggu's iconic surf breaks and emerald rice paddies. Every detail has been curated — from the handpicked art collection and Scandinavian-Balinese furnishings to the Italian espresso machine and hand-poured concrete bathtub. Steps away from Canggu's best surf, yoga studios, and farm-to-table cafés.",
    amenities: [
      "Rooftop Terrace",
      "Private Plunge Pool",
      "Rice Paddy Views",
      "Surf Board Storage",
      "Espresso Machine",
      "Art Collection",
      "Laundry Service",
      "WiFi",
    ],
    bedrooms: 2,
    bathrooms: 2,
    maxGuests: 4,
    tags: ["Design Forward", "Surf Proximity", "Rooftop"],
    rating: 4.88,
    reviewCount: 167,
    featured: false,
  },
];
