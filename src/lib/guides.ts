export const reviewedOn = "2026-12-18";

export const guides = {
  "/": {
    label: "Career planner",
    answer: "Compare four ship starts and the Enlisted route. The planner offers suggestions based on the developer diaries.",
    sources: [
      ["Developer diary #03", "https://store.steampowered.com/news/app/5489350/view/703286737531571553"],
      ["Developer diary #05", "https://store.steampowered.com/news/app/5489350/view/684147707010351111"],
    ],
  },
  "/factions-ships": {
    label: "Factions & ships",
    answer: "Compare the five human fleets by ship design: Orion for freight, Helion for speed, Meridian for shields, Caldera for armor and Varda for capital ships. These are fleet tendencies, not career restrictions.",
    sources: [
      ["Developer diary #01", "https://store.steampowered.com/news/app/5489350/view/703286102818031462"],
      ["Developer diary #03", "https://store.steampowered.com/news/app/5489350/view/703286737531571553"],
    ],
  },
  "/enlist-admiral": {
    label: "Enlist mode",
    answer: "Choose Enlisted to start as a Recruit without buying a ship. Promotions expand your choice of faction ships. At Admiral rank the galaxy map adds fleet orders and diplomacy.",
    sources: [
      ["Developer diary #05", "https://store.steampowered.com/news/app/5489350/view/684147707010351111"],
      ["Developer diary #03", "https://store.steampowered.com/news/app/5489350/view/703286737531571553"],
    ],
  },
  "/factories-trading": {
    label: "Factories & trading",
    answer: "Before selling ore, use a faction Trading License to compare prices at that faction’s stations. Check what you can carry back before choosing a destination. For boarding, reserve crew for both ships.",
    sources: [
      ["Developer diary #04", "https://store.steampowered.com/news/app/5489350/view/699909759597283167"],
      ["Developer diary #02", "https://store.steampowered.com/news/app/5489350/view/703286737531569020"],
      ["Developer diary #06", "https://store.steampowered.com/news/app/5489350/view/684147707010351322"],
    ],
  },
  "/gu-modder": {
    label: "GU Modder",
    answer: "Start with a GLB hull. Place the cockpit, engine and weapon points, then check the view and engine alignment in a test flight. The editor derives damage zones from hull geometry.",
    sources: [
      ["Developer diary #07", "https://store.steampowered.com/news/app/5489350/view/204514440888975363"],
      ["Steam game overview", "https://store.steampowered.com/app/5489350/"],
    ],
  },
  "/system-requirements": {
    label: "PC requirements",
    answer: "Galaxy Unwritten lists 16 GB RAM and 80 GB free storage for both PC configurations. The minimum GPU options are a GTX 1060 with 6 GB or RX 580 with 8 GB.",
    sources: [
      ["Steam PC specifications", "https://store.steampowered.com/app/5489350/"],
    ],
  },
  "/patch-notes": {
    label: "Release & diaries",
    answer: "Steam lists December 18, 2026 for Early Access. Check the store for current availability. The developer diaries below describe planned features and demonstrations, not numbered patch releases.",
    sources: [
      ["Steam release listing", "https://store.steampowered.com/app/5489350/"],
      ["Developer news", "https://store.steampowered.com/news/app/5489350"],
    ],
  },
} as const;
