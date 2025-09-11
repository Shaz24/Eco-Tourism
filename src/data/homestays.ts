export interface Homestay {
  id: number;
  name: string;
  location: string;
  type: string;
  rating: number;
  pricePerNight: string;
  capacity: string;
  image: string;
  description: string;
  amenities: string[];
  featured: boolean;
  host: string;
  experience: string;
}

export const homestayCategories = [
  { id: "all", name: "All", count: 15 },
  { id: "tribal", name: "Tribal Villages", count: 6 },
  { id: "eco", name: "Eco Resorts", count: 5 },
  { id: "farm", name: "Farm Stays", count: 4 },
];

export const homestays: Homestay[] = [
  {
    id: 1,
    name: "Sarna Tribal Homestay",
    location: "Khunti",
    type: "tribal",
    rating: 4.8,
    pricePerNight: "₹1,500",
    capacity: "4-6 guests",
    image: "/api/placeholder/400/300",
    description: "Authentic tribal experience in traditional Mundari village with cultural programs and organic meals",
    amenities: ["Traditional meals", "Cultural programs", "Nature walks", "Tribal crafts workshop"],
    featured: true,
    host: "Birsa Munda Community",
    experience: "Traditional tribal lifestyle immersion"
  },
  {
    id: 2,
    name: "Vanvasi Eco Village",
    location: "Latehar",
    type: "eco",
    rating: 4.7,
    pricePerNight: "₹2,200",
    capacity: "2-8 guests",
    image: "/api/placeholder/400/300",
    description: "Sustainable eco-resort near Netarhat with solar power, rainwater harvesting and organic farming",
    amenities: ["Solar power", "Organic farming", "Yoga sessions", "Nature trails"],
    featured: true,
    host: "Santhal Community Collective",
    experience: "Sustainable living and nature conservation"
  },
  {
    id: 3,
    name: "Jharkhand Heritage Farm",
    location: "Ranchi",
    type: "farm",
    rating: 4.5,
    pricePerNight: "₹1,800",
    capacity: "6-10 guests",
    image: "/api/placeholder/400/300",
    description: "Working organic farm stay with hands-on farming experience, cattle care and traditional cooking",
    amenities: ["Farming activities", "Cattle interaction", "Traditional cooking", "Bullock cart rides"],
    featured: true,
    host: "Rajesh Kumar Family",
    experience: "Agricultural life and sustainable farming"
  },
  {
    id: 4,
    name: "Adivasi Cultural Homestay",
    location: "West Singhbhum",
    type: "tribal",
    rating: 4.6,
    pricePerNight: "₹1,400",
    capacity: "4-6 guests",
    image: "/api/placeholder/400/300",
    description: "Experience Ho tribe culture with traditional dance, music, and handicraft making in forest setting",
    amenities: ["Traditional dance shows", "Handicraft workshops", "Forest walks", "Tribal cuisine"],
    featured: false,
    host: "Ho Tribal Council",
    experience: "Ho tribe cultural traditions"
  },
  {
    id: 5,
    name: "Forest Edge Eco Lodge",
    location: "Palamau",
    type: "eco",
    rating: 4.4,
    pricePerNight: "₹2,500",
    capacity: "2-4 guests",
    image: "/api/placeholder/400/300",
    description: "Luxury eco-lodge on the edge of Betla National Park with wildlife viewing and conservation focus",
    amenities: ["Wildlife viewing", "Conservation tours", "Bird watching", "Nature photography"],
    featured: true,
    host: "Palamau Eco Tourism Board",
    experience: "Wildlife conservation and luxury eco-living"
  },
  {
    id: 6,
    name: "Kurukh Village Experience",
    location: "Gumla",
    type: "tribal",
    rating: 4.7,
    pricePerNight: "₹1,300",
    capacity: "4-8 guests",
    image: "/api/placeholder/400/300",
    description: "Authentic Oraon (Kurukh) tribal village stay with traditional huts, folk stories and herbal medicine",
    amenities: ["Traditional huts", "Folk storytelling", "Herbal medicine tour", "Tribal games"],
    featured: false,
    host: "Oraon Village Council",
    experience: "Kurukh tribal heritage and traditional medicine"
  },
  {
    id: 7,
    name: "Saranda Forest Retreat",
    location: "East Singhbhum",
    type: "eco",
    rating: 4.3,
    pricePerNight: "₹2,000",
    capacity: "6-12 guests",
    image: "/api/placeholder/400/300",
    description: "Eco-retreat in Asia's largest sal forest with treehouse accommodation and elephant spotting",
    amenities: ["Treehouse stay", "Elephant spotting", "Forest treks", "Sustainable living"],
    featured: false,
    host: "Saranda Eco Initiative",
    experience: "Forest canopy living and wildlife observation"
  },
  {
    id: 8,
    name: "Mango Grove Farm Stay",
    location: "Deoghar",
    type: "farm",
    rating: 4.2,
    pricePerNight: "₹1,600",
    capacity: "4-8 guests",
    image: "/api/placeholder/400/300",
    description: "Peaceful farm stay in mango orchards near Baidyanath Temple with fruit picking and processing",
    amenities: ["Mango picking", "Fruit processing", "Temple visits", "Rural walks"],
    featured: false,
    host: "Sharma Family Farms",
    experience: "Orchard farming and pilgrimage tourism"
  },
  {
    id: 9,
    name: "Tribal Art Village",
    location: "Dumka",
    type: "tribal",
    rating: 4.8,
    pricePerNight: "₹1,700",
    capacity: "6-10 guests",
    image: "/api/placeholder/400/300",
    description: "Santhali artist village showcasing traditional Pattachitra paintings, wood carving and pottery",
    amenities: ["Art workshops", "Pottery classes", "Wood carving", "Traditional paintings"],
    featured: true,
    host: "Santhali Artists Collective",
    experience: "Traditional Santhali art and craft mastery"
  },
  {
    id: 10,
    name: "Waterfall View Eco Huts",
    location: "Hazaribagh",
    type: "eco",
    rating: 4.5,
    pricePerNight: "₹1,900",
    capacity: "2-6 guests",
    image: "/api/placeholder/400/300",
    description: "Bamboo eco-huts overlooking seasonal waterfalls with meditation retreats and yoga sessions",
    amenities: ["Bamboo huts", "Meditation retreats", "Yoga sessions", "Waterfall access"],
    featured: false,
    host: "Himalayan Eco Ventures",
    experience: "Mindful living and natural wellness"
  },
  {
    id: 11,
    name: "Heritage Rice Farm",
    location: "Pakur",
    type: "farm",
    rating: 4.1,
    pricePerNight: "₹1,400",
    capacity: "4-6 guests",
    image: "/api/placeholder/400/300",
    description: "Traditional rice cultivation farm with indigenous varieties, terrace farming and harvest festivals",
    amenities: ["Rice cultivation", "Terrace farming", "Harvest participation", "Indigenous varieties"],
    featured: false,
    host: "Mahato Farming Collective",
    experience: "Traditional rice farming and agricultural heritage"
  },
  {
    id: 12,
    name: "Jharkhand Tribal Museum Stay",
    location: "Ranchi",
    type: "tribal",
    rating: 4.4,
    pricePerNight: "₹2,100",
    capacity: "4-8 guests",
    image: "/api/placeholder/400/300",
    description: "Museum-attached cultural homestay showcasing all Jharkhand tribes with guided cultural tours",
    amenities: ["Museum access", "Cultural tours", "Tribal cuisine", "Cultural performances"],
    featured: false,
    host: "Jharkhand Tribal Welfare Society",
    experience: "Comprehensive tribal culture education"
  },
  {
    id: 13,
    name: "Bamboo Grove Eco Stay",
    location: "Giridih",
    type: "eco",
    rating: 4.6,
    pricePerNight: "₹1,800",
    capacity: "2-4 guests",
    image: "/api/placeholder/400/300",
    description: "Innovative bamboo architecture in sustainable community with permaculture and zero waste practices",
    amenities: ["Bamboo architecture", "Permaculture", "Zero waste", "Sustainability workshops"],
    featured: false,
    host: "Green Living Initiative",
    experience: "Innovative sustainable architecture and living"
  },
  {
    id: 14,
    name: "Medicinal Plant Farm",
    location: "Chatra",
    type: "farm",
    rating: 4.3,
    pricePerNight: "₹1,500",
    capacity: "4-6 guests",
    image: "/api/placeholder/400/300",
    description: "Specialized medicinal plant cultivation farm with Ayurvedic garden tours and herbal workshops",
    amenities: ["Medicinal plants", "Ayurvedic tours", "Herbal workshops", "Traditional healing"],
    featured: false,
    host: "Ayurveda Research Center",
    experience: "Traditional medicine and herbal cultivation"
  },
  {
    id: 15,
    name: "Munda Cultural Village",
    location: "Simdega",
    type: "tribal",
    rating: 4.9,
    pricePerNight: "₹1,600",
    capacity: "6-12 guests",
    image: "/api/placeholder/400/300",
    description: "Authentic Munda tribe experience with traditional governance, festivals and agricultural practices",
    amenities: ["Traditional governance", "Festival participation", "Agricultural practices", "Tribal sports"],
    featured: true,
    host: "Munda Traditional Council",
    experience: "Complete Munda tribal lifestyle immersion"
  }
];