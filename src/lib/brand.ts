/** Public docs brand — Alya Dev Trip × HotelDZ Tech (no Nuitee / LiteAPI UI footprint). */

export const BRAND = {
  product: "Alya Dev Trip",
  productShort: "AlyaTrip",
  connector: "Alya Dev Trip Connector",
  partner: "HotelDZ Tech",
  legal: "Alya Trip · Auto-entreprise · Constantine",
  address: "UV 20 Cité 400 Logts Local 11, Constantine",
  phone: "+213 550 10 88 56",
  phoneHref: "tel:+213550108856",
  email: "contact@alyatrip.com",
  emailHref: "mailto:contact@alyatrip.com",
  web: "https://alyatrip.com",
  booking: "https://booking.alyatrip.com",
  docs: "https://docs.alyatrip.com",
  github: "https://github.com/Amaainf/nuitee-docs",
  githubBooking: "https://github.com/Amaainf/alyatrip-booking",
  hoteldz: "https://hoteldz.tech",
  dashboard: "https://booking.alyatrip.com/login",
  apiHostLabel: "docs.alyatrip.com · AlyaTrip API",
  mark: "A",
} as const;

export const HOTEL_PARTNERS = [
  { name: "Booking.com", tone: "booking", mark: "B" },
  { name: "Agoda", tone: "agoda", mark: "A" },
  { name: "Expedia", tone: "expedia", mark: "E" },
  { name: "Hotels.com", tone: "hotels", mark: "H" },
  { name: "Tripadvisor", tone: "trip", mark: "T" },
  { name: "Hotelbeds", tone: "hotelbeds", mark: "HB" },
  { name: "HotelDZ Tech", tone: "hoteldz", mark: "DZ" },
  { name: "AlyaTrip", tone: "alya", mark: "AT" },
] as const;

export const FLIGHT_GDS = [
  { name: "Amadeus", tone: "amadeus", mark: "1A" },
  { name: "Sabre", tone: "sabre", mark: "1S" },
  { name: "Travelport", tone: "travelport", mark: "1G" },
] as const;

export const AIRLINES = [
  { code: "AH", name: "Air Algérie" },
  { code: "TK", name: "Turkish Airlines" },
  { code: "QR", name: "Qatar Airways" },
  { code: "EK", name: "Emirates" },
  { code: "SV", name: "Saudia" },
  { code: "AF", name: "Air France" },
  { code: "BA", name: "British Airways" },
  { code: "LH", name: "Lufthansa" },
  { code: "EY", name: "Etihad" },
  { code: "MS", name: "EgyptAir" },
  { code: "AT", name: "Royal Air Maroc" },
  { code: "TU", name: "Tunisair" },
] as const;

export const DEV_ACCOUNTS = [
  {
    id: "sandbox",
    title: "Sandbox / Dev",
    body: "Clé API de développement — tests search → prebook → book sans impact production.",
    icon: "terminal",
    href: "/doc/docs__getting-a-sandbox-key",
  },
  {
    id: "prod",
    title: "Production",
    body: "Compte live AlyaTrip — inventaire hôtels & vols, paiement Stripe / SATIM.",
    icon: "shield",
    href: BRAND.dashboard,
  },
  {
    id: "github",
    title: "GitHub",
    body: "Sources docs & booking — repos Amaainf publics / privés.",
    icon: "github",
    href: BRAND.github,
  },
  {
    id: "hoteldz",
    title: "HotelDZ Tech",
    body: "Partenaire technologique hôtellerie DZ — hoteldz.tech",
    icon: "building",
    href: BRAND.hoteldz,
  },
] as const;

export function airlineLogoUrl(code: string) {
  return `https://images.kiwi.com/airlines/64/${code}.png`;
}
