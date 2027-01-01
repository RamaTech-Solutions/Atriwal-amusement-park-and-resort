export type RideCategory = "thrill" | "family" | "kids" | "pools" | "dry";

export type Ride = {
  slug: string;
  name: string;
  category: RideCategory;
  summary: string;
  thrill: string;
  requirements: string;
  image: string;
};

export type Room = {
  slug: string;
  name: string;
  summary: string;
  occupancy: string;
  amenities: string[];
  sampleRate: string;
  image: string;
  gallery: string[];
};

export const images = {
  hero: "/media/hero-park.webp",
  heroMobile: "/media/hero-park-mobile-v2.webp",
  explore: "/media/explore-park.webp",
  slides: "/media/water-slides.webp",
  park: "/media/water-slides.webp",
  pool: "/media/wave-pool.webp",
  splash: "/media/splash.webp",
  family: "/media/kids-splash.webp",
  kids: "/media/kids-splash.webp",
  coaster: "/media/coaster.webp",
  carnival: "/media/ferris-wheel.webp",
  resort: "/media/resort.webp",
  resortPool: "/media/resort-pool.webp",
  room: "/media/room.webp",
  dining: "/media/dining.webp",
  event: "/media/events.webp",
};

export const zones = [
  {
    id: "water",
    name: "Water adventure",
    summary: "Conceptual slides, drops, and splash landings.",
    href: "/explore?zone=water",
    image: images.slides,
  },
  {
    id: "rides",
    name: "Amusement rides",
    summary: "Conceptual wheel, coaster, and family dry rides.",
    href: "/explore?zone=rides",
    image: images.carnival,
  },
  {
    id: "family",
    name: "Family entertainment",
    summary: "Shared attractions for mixed-age groups.",
    href: "/explore?zone=family",
    image: images.splash,
  },
  {
    id: "kids",
    name: "Children’s splash",
    summary: "Shallow play concepts for younger guests.",
    href: "/explore?zone=kids",
    image: images.kids,
  },
  {
    id: "resort",
    name: "Resort and stay",
    summary: "Hospitality after the park day.",
    href: "/explore?zone=resort",
    image: images.resort,
  },
  {
    id: "dining",
    name: "Dining and hospitality",
    summary: "Cafes, restaurants, and group dining concepts.",
    href: "/explore?zone=dining",
    image: images.dining,
  },
];

export const rides: Ride[] = [
  {
    slug: "monsoon-spiral",
    name: "Monsoon Spiral",
    category: "thrill",
    summary: "A sample high-speed spiral slide concept for guests who want a faster drop.",
    thrill: "High",
    requirements: "Visitor requirements to be confirmed by the park.",
    image: images.slides,
  },
  {
    slug: "twin-drop",
    name: "Twin Drop",
    category: "thrill",
    summary: "Two sample lanes for a side-by-side race into a splash pool.",
    thrill: "High",
    requirements: "Visitor requirements to be confirmed by the park.",
    image: images.splash,
  },
  {
    slug: "river-loop",
    name: "River Loop",
    category: "family",
    summary: "A sample family raft concept with gentle turns and shared seating.",
    thrill: "Medium",
    requirements: "Visitor requirements to be confirmed by the park.",
    image: images.pool,
  },
  {
    slug: "garden-raft",
    name: "Garden Raft",
    category: "family",
    summary: "A slower sample river loop through landscaped park edges.",
    thrill: "Low",
    requirements: "Visitor requirements to be confirmed by the park.",
    image: images.resortPool,
  },
  {
    slug: "little-lagoon",
    name: "Little Lagoon",
    category: "kids",
    summary: "A sample kids splash zone with small slides and spray features.",
    thrill: "Low",
    requirements: "Visitor requirements to be confirmed by the park.",
    image: images.kids,
  },
  {
    slug: "coral-cove",
    name: "Coral Cove",
    category: "kids",
    summary: "A sample toddler pool concept with shade and nearby seating.",
    thrill: "Low",
    requirements: "Visitor requirements to be confirmed by the park.",
    image: images.family,
  },
  {
    slug: "wave-court",
    name: "Wave Court",
    category: "pools",
    summary: "A sample wave pool for floating, swimming, and group photos.",
    thrill: "Low",
    requirements: "Visitor requirements to be confirmed by the park.",
    image: images.pool,
  },
  {
    slug: "quiet-channel",
    name: "Quiet Channel",
    category: "pools",
    summary: "A sample leisure pool for guests who prefer a slower pace.",
    thrill: "Low",
    requirements: "Visitor requirements to be confirmed by the park.",
    image: images.resortPool,
  },
  {
    slug: "sky-wheel",
    name: "Sky Wheel",
    category: "dry",
    summary: "A sample observation wheel concept for park views after the splash.",
    thrill: "Low",
    requirements: "Visitor requirements to be confirmed by the park.",
    image: images.carnival,
  },
  {
    slug: "park-dash",
    name: "Park Dash",
    category: "dry",
    summary: "A sample family coaster concept for guests who want a dry thrill.",
    thrill: "High",
    requirements: "Visitor requirements to be confirmed by the park.",
    image: images.coaster,
  },
];

export const rooms: Room[] = [
  {
    slug: "garden-view-room",
    name: "Garden View Room",
    summary: "A sample double room facing landscaped gardens.",
    occupancy: "Sample: 2 adults",
    amenities: ["King bed", "Garden view", "Air conditioning", "Breakfast option"],
    sampleRate: "Rates on request",
    image: images.room,
    gallery: [images.room, images.resortPool, images.resort],
  },
  {
    slug: "family-suite",
    name: "Family Suite",
    summary: "A sample suite with extra beds for families visiting the park and resort.",
    occupancy: "Sample: 2 adults + 2 children",
    amenities: ["Two bedrooms", "Living area", "Park access planning", "Breakfast option"],
    sampleRate: "Rates on request",
    image: images.room,
    gallery: [images.room, images.resort, images.family],
  },
  {
    slug: "poolside-cottage",
    name: "Poolside Cottage",
    summary: "A sample cottage near the leisure pool for a quieter stay.",
    occupancy: "Sample: 3 guests",
    amenities: ["Private sit-out", "Pool view", "Mini fridge", "Breakfast option"],
    sampleRate: "Rates on request",
    image: images.resortPool,
    gallery: [images.resortPool, images.pool, images.resort],
  },
  {
    slug: "resort-villa",
    name: "Resort Villa",
    summary: "A sample larger villa for families or small groups staying overnight.",
    occupancy: "Sample: up to 6 guests",
    amenities: ["Living room", "Two baths", "Dining corner", "Park + stay planning"],
    sampleRate: "Rates on request",
    image: images.resort,
    gallery: [images.resort, images.room, images.resortPool],
  },
];

export const tickets = [
  {
    name: "Adult day visit",
    price: "Rates on request",
    detail: "Park access for one adult. Final rates will be confirmed by the park.",
  },
  {
    name: "Child day visit",
    price: "Rates on request",
    detail: "Park access for one child. Final rates will be confirmed by the park.",
  },
  {
    name: "Family day visit",
    price: "Rates on request",
    detail: "Sample family visit planning. Final package after confirmation.",
  },
  {
    name: "Stay + park",
    price: "Rates on request",
    detail: "Room stay with park planning. Final package after confirmation.",
  },
];

export const dining = [
  {
    name: "Splash Deck Cafe",
    kind: "Quick bites",
    summary: "Sample cafe for snacks, coolers, and light meals near the pools.",
    image: images.dining,
  },
  {
    name: "Courtyard Kitchen",
    kind: "Multi-cuisine",
    summary: "Sample restaurant for family meals after the park day.",
    image: images.dining,
  },
  {
    name: "Garden Pavilion",
    kind: "Group dining",
    summary: "Sample pavilion for school, birthday, and corporate meal planning.",
    image: images.event,
  },
];

export const events = [
  { name: "Birthdays", summary: "Sample birthday day-out with park time and a meal plan on request." },
  { name: "School picnics", summary: "Sample school visit with group registration and a coordinator contact." },
  { name: "College days", summary: "Sample college outing with rides, food, and group arrival support." },
  { name: "Corporate outings", summary: "Sample team day with park access, meals, and an enquiry form." },
];

export const faqs = [
  { topic: "Park", q: "Where is the park?", a: "Sample location: Indore, Madhya Pradesh. The exact address will be added after confirmation." },
  { topic: "Park", q: "When does the park open?", a: "Sample note: opening soon. The live date will be confirmed by the park." },
  { topic: "Park", q: "What are the hours?", a: "Sample hours: 10:00 AM – 6:00 PM. Final hours will be confirmed by the park." },
  { topic: "Rides", q: "Are visitor requirements listed?", a: "No. Height, age, and operating rules will be published only after the park confirms them." },
  { topic: "Register", q: "Can I book online in this sample?", a: "This preview takes a sample registration of interest. Payment and live tickets come after the park approves the design." },
  { topic: "Stay", q: "Can I enquire about a room with park access?", a: "Yes. Use Stay + park on the register page. This sample only records the request on screen." },
  { topic: "Food", q: "Is outside food allowed?", a: "Sample note: dining rules will be confirmed by the park before launch." },
  { topic: "Facilities", q: "Are lockers and changing rooms available?", a: "Sample amenities include changing rooms, lockers, parking, and first-aid support. Final details will be confirmed." },
  { topic: "Dress", q: "What should guests wear?", a: "Sample note: swimwear suitable for water rides. Final dress rules will be confirmed by the park." },
];

export const gallery = [
  { src: images.slides, alt: "Conceptual water slides" },
  { src: images.splash, alt: "Conceptual water splash" },
  { src: images.pool, alt: "Conceptual pool" },
  { src: images.kids, alt: "Conceptual kids splash play" },
  { src: images.carnival, alt: "Conceptual observation wheel" },
  { src: images.coaster, alt: "Conceptual dry ride" },
  { src: images.dining, alt: "Conceptual dining" },
  { src: images.event, alt: "Conceptual event setting" },
  { src: images.room, alt: "Conceptual guest room" },
  { src: images.resort, alt: "Conceptual resort stay" },
];

export const safety = [
  { title: "Guest care", detail: "Sample note: staffing and supervision details will be confirmed by the park." },
  { title: "First aid", detail: "Sample first-aid support on site. Final medical details to be confirmed." },
  { title: "Changing rooms", detail: "Sample changing rooms, lockers, and showers for water-park guests." },
  { title: "Arrival", detail: "Sample parking notes for cars and group buses. Final access notes will follow." },
];
