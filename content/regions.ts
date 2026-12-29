/** Where FutureARCH works: one entry per country, shown on the map and as region cards. */

/** Map frame for public/images/world-dots.svg (equirectangular). Keep in sync with that file. */
export const MAP_FRAME = { lonMin: -105, lonMax: 100, latMax: 64, latMin: -24, width: 1000, height: 429 };

export type Region = {
  id: string;
  role: string;
  country: string;
  city: string;
  places: string;
  lon: number;
  lat: number;
  /** the founding base: arcs start here */
  hub?: boolean;
};

export const REGIONS: Region[] = [
  {
    id: "uk",
    role: "Where we started",
    country: "United Kingdom",
    city: "London",
    places: "London and Horsham",
    lon: -0.13,
    lat: 51.51,
    hub: true,
  },
  {
    id: "tr",
    role: "UN climate summit",
    country: "Türkiye",
    city: "Antalya",
    places: "Antalya, COP31",
    lon: 30.7,
    lat: 36.9,
  },
  {
    id: "uae",
    role: "UN climate summit",
    country: "United Arab Emirates",
    city: "Dubai",
    places: "Dubai, COP28",
    lon: 55.27,
    lat: 25.2,
  },
  {
    id: "pk",
    role: "Town planning event",
    country: "Pakistan",
    city: "Lahore",
    places: "Lahore, World Town Planning Day",
    lon: 74.35,
    lat: 31.55,
  },
  {
    id: "ca",
    role: "Event on public spaces",
    country: "Canada",
    city: "Toronto",
    places: "Toronto, Global Placemaking Summit",
    lon: -79.38,
    lat: 43.65,
  },
  {
    id: "ke",
    role: "Cities and climate event",
    country: "Kenya",
    city: "Nairobi",
    places: "Nairobi, Innovate4Cities",
    lon: 36.82,
    lat: -1.29,
  },
  {
    id: "az",
    role: "UN event on cities",
    country: "Azerbaijan",
    city: "Baku",
    places: "Baku, World Urban Forum",
    lon: 49.87,
    lat: 40.41,
  },
];

/**
 * Emerging research collaborations (Revision Brief, 29 Dec 2026): listed separately from the countries above,
 * and never presented as confirmed institutional partnerships. Pins sit at the place of the exchange where one
 * is documented (Nizwa), otherwise near the country's centre, with no city named.
 */
export type EmergingRegion = { id: string; country: string; note: string; lon: number; lat: number };

export const EMERGING: EmergingRegion[] = [
  { id: "om", country: "Oman", note: "Academic and professional exchange, Nizwa", lon: 57.53, lat: 22.93 },
  { id: "iq", country: "Iraq", note: "Emerging research collaboration", lon: 43.7, lat: 33.2 },
  { id: "br", country: "Brazil", note: "Emerging research collaboration", lon: -51.9, lat: -14.2 },
];

export const EMERGING_NOTE = "Not confirmed institutional partnerships.";

/** Map position of a point, in map units (0–width, 0–height). */
export const project = (lon: number, lat: number) => ({
  x: ((lon - MAP_FRAME.lonMin) / (MAP_FRAME.lonMax - MAP_FRAME.lonMin)) * MAP_FRAME.width,
  y: ((MAP_FRAME.latMax - lat) / (MAP_FRAME.latMax - MAP_FRAME.latMin)) * MAP_FRAME.height,
});
