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
    role: "Founding base",
    country: "United Kingdom",
    city: "London",
    places: "London · Horsham · Policy labs",
    lon: -0.13,
    lat: 51.51,
    hub: true,
  },
  {
    id: "uae",
    role: "Gulf hub",
    country: "United Arab Emirates",
    city: "Dubai",
    places: "Dubai · COP28 · Climate finance",
    lon: 55.27,
    lat: 25.2,
  },
  {
    id: "pk",
    role: "South Asia programmes",
    country: "Pakistan",
    city: "Lahore",
    places: "Lahore · World Town Planning Day",
    lon: 74.35,
    lat: 31.55,
  },
  {
    id: "ca",
    role: "Placemaking",
    country: "Canada",
    city: "Toronto",
    places: "Toronto · Global Placemaking Summit",
    lon: -79.38,
    lat: 43.65,
  },
  {
    id: "ke",
    role: "African partnerships",
    country: "Kenya",
    city: "Nairobi",
    places: "Nairobi · Innovate4Cities",
    lon: 36.82,
    lat: -1.29,
  },
  {
    id: "az",
    role: "Global forums",
    country: "Azerbaijan",
    city: "Baku",
    places: "Baku · World Urban Forum",
    lon: 49.87,
    lat: 40.41,
  },
];

/** Map position of a point, in map units (0–width, 0–height). */
export const project = (lon: number, lat: number) => ({
  x: ((lon - MAP_FRAME.lonMin) / (MAP_FRAME.lonMax - MAP_FRAME.lonMin)) * MAP_FRAME.width,
  y: ((MAP_FRAME.latMax - lat) / (MAP_FRAME.latMax - MAP_FRAME.latMin)) * MAP_FRAME.height,
});

export const REGION_STATS = [
  { value: String(REGIONS.length), label: "Countries engaged" },
  { value: "3", label: "Core regions" },
  { value: "2022", label: "Founded in London" },
];
