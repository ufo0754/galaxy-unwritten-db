export const SITE_CONFIG = {
  name: "Galaxy Unwritten DB",
  fullName: "Galaxy Unwritten DB — Career Planner, Factions, Factories & GU Modder Wiki",
  url: "https://www.galaxyunwrittendb.com",
  description:
    "Compare five Galaxy Unwritten career paths and faction ships. Find your first fighter, plan trading runs and learn GU Modder with links to developer diaries.",
  email: "hello@galaxyunwrittendb.com",
  clarityProjectId: process.env.NEXT_PUBLIC_CLARITY_ID || "zxmfwv9o9x",
  sameAs: (process.env.NEXT_PUBLIC_SAME_AS ?? "")
    .split(",")
    .map((u) => u.trim())
    .filter(Boolean) as readonly string[],
  steamAppId: "5489350",
  indexNowKey: "6f1c4b8e3a9d5027c6e4a1f8d3b5c206",
  sisterSites: [
    { name: "DataCenter Tycoon DB", url: "https://www.datacentertycoondb.com" },
  ],
};
