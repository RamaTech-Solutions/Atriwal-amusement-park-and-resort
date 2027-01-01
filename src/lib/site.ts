export const site = {
  name: "Atriwal Amusement Park and Resort",
  shortName: "Atriwal",
  wordmarkLine: "Amusement Park and Resort",
  location: "Indore, Madhya Pradesh",
  phoneDisplay: "+91 90000 00000",
  phoneTel: "+919000000000",
  whatsapp: "https://wa.me/919000000000",
  email: "sample@atriwal.example",
  hours: "Sample hours: 10:00 AM – 6:00 PM",
  sampleNote: "Sample — to be confirmed",
  openingSoon: "Sample: Opening soon. Date to be confirmed.",
  conceptual: "Conceptual visualization. Not a photograph or survey of the property.",
  ramatechUrl: "https://www.ramatech.co.in",
  cta: "Register Interest",
} as const;

export const navGroups = [
  {
    label: "Park",
    items: [
      { href: "/explore", label: "Explore" },
      { href: "/rides", label: "Rides" },
      { href: "/gallery", label: "Gallery" },
    ],
  },
  {
    label: "Stay",
    items: [
      { href: "/stay", label: "Resort" },
      { href: "/dining", label: "Dining" },
    ],
  },
  {
    label: "Plan",
    items: [
      { href: "/book", label: "Register" },
      { href: "/tickets", label: "Tickets" },
      { href: "/events", label: "Events" },
      { href: "/visit", label: "Visit" },
      { href: "/faq", label: "FAQ" },
    ],
  },
  {
    label: "Contact",
    items: [
      { href: "/contact", label: "Contact" },
      { href: "/about", label: "About" },
    ],
  },
] as const;

export const nav = navGroups.flatMap((group) => [...group.items]);
