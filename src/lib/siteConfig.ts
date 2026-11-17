/**
 * Single source of truth for identity + location facts.
 * Used by the Location section (and later the JSON-LD schema, sitemap, robots),
 * so changing a value here changes it everywhere with no conflicting info on the page.
 */
export const siteConfig = {
  name: "Ranajit Dey",
  alternateName: "Ronojit Dey", // matches your GitHub/X spelling. Delete this line if you don't want it.
  // Change to "Data Engineer" here later; the heading, text and schema all follow.
  jobTitle: "Data Analyst",
  url: "https://ranajitdey.vercel.app",

  city: "Kolkata",
  region: "West Bengal",
  country: "India",
  countryCode: "IN",
  timezone: "IST (UTC+5:30)",
  workMode: "Open to remote",
  // Optional extra badge. Leave "" to hide. Only add what is actually true, e.g. "Open to relocation".
  relocationNote: "",

  sameAs: [
    "https://github.com/Ronojit-Dey",
    "https://www.linkedin.com/in/ranajit-dey-4b8911275/",
    "https://x.com/Rono_Jit_",
  ],

  map: {
    // PRIVACY: this is a public landmark (Howrah Bridge), NOT your location.
    // No pin is ever drawn, and pan/zoom are locked.
    center: [88.3468, 22.5851] as [number, number],
    zoom: 15,
    minZoom: 13,
    maxZoom: 17,
    pitch3d: 45,
    bearing3d: -20,
    // OpenStreetMap height data is sparse in many Indian cities, so we apply a
    // minimum height plus a vertical exaggeration to keep the skyline readable.
    buildingMinHeight: 9,
    buildingHeightScale: 2,
  },
} as const;