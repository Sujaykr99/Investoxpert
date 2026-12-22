export interface Project {
  id: number;
  status: "Ready To Move" | "Under construction";
  mode: "Rent" | "Buy";
  type: "Commercial" | "Residential";
  name: string;
  location: string;
  builder: string;
  price: string;
  beds: string;
  possession: string;
  score: number;
  tag: string;
  pin: string;
}
export const projects: Project[] = [
  {
    id: 0,
    status: "Under construction",
    mode: "Buy",
    type: "Residential",
    name: "Samsara Vilasa 2.0",
    location: "Sector 63, Gurgaon",
    builder: "Adani",
    price: "4.97 Cr",
    beds: "3, 4",
    possession: "Dec 2027",
    score: 9.2,
    tag: "Luxury",
    pin: "122102",
  },
  {
    id: 1,
    status: "Under construction",
    mode: "Buy",
    type: "Residential",
    name: "Ace The Nest Noida",
    location: "Sector 22A, Greater Noida",
    builder: "ACE",
    price: "55 Lakhs",
    beds: "1",
    possession: "Dec 2026",
    score: 9.5,
    tag: "New Launch",
    pin: "203209",
  },
  {
    id: 2,
    status: "Under construction",
    mode: "Buy",
    type: "Residential",
    name: "M3M Capital Gurgaon",
    location: "Sector 113, Gurugram",
    builder: "M3M",
    price: "2.93 Cr",
    beds: "2, 4",
    possession: "Dec 2026",
    score: 9.8,
    tag: "Premium",
    pin: "122017",
  },
  {
    id: 3,
    status: "Under construction",
    mode: "Buy",
    type: "Residential",
    name: "Emaar Urban Oasis",
    location: "Sector 71, Gurgaon",
    builder: "Emaar",
    price: "4 Cr",
    beds: "3, 4",
    possession: "Dec 2027",
    score: 9.5,
    tag: "High ROI",
    pin: "122004",
  },
];
export const markets = [
  ["Gurgaon", "16,500"],
  ["Noida", "6,250"],
  ["Pune", "9,200"],
  ["Mumbai", "27,000"],
  ["Bangalore", "11,000"],
];

export type Query = Record<string, string | string[] | undefined>;
export function filterProjects(params: Query) {
  const get = (key: string) =>
    typeof params[key] === "string" ? params[key].trim().slice(0, 100) : "";
  const q = get("q"),
    mode = get("mode"),
    type = get("type"),
    filter = get("filter") || "Newest";
  const terms = q
    .toLowerCase()
    .replaceAll("gurugram", "gurgaon")
    .replace(/(\d)bhk/g, "$1 bhk")
    .split(/[^a-z0-9]+/)
    .filter(
      (word) =>
        ![
          "in",
          "bhk",
          "a",
          "flat",
          "home",
          "find",
          "me",
          "for",
          "buy",
          "apartment",
          "",
        ].includes(word),
    );
  const results = projects.filter((p) => {
    if ((mode === "Rent" || mode === "Buy") && p.mode !== mode) return false;
    if ((type === "Residential" || type === "Commercial") && p.type !== type)
      return false;
    if (
      (filter === "Ready To Move" || filter === "Under construction") &&
      p.status !== filter
    )
      return false;
    if (filter === "Luxury" && p.tag !== "Luxury") return false;
    const text = [p.name, p.location, p.builder, p.pin, p.tag]
      .join(" ")
      .toLowerCase()
      .replaceAll("gurugram", "gurgaon");
    return terms.every((t) =>
      /^\d$/.test(t) ? p.beds.includes(t) : text.includes(t),
    );
  });
  if (filter === "Highest ROI") results.sort((a, b) => b.score - a.score);
  return { results, q, mode, type, filter };
}
