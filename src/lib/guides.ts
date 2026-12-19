export const reviewedOn = "2026-12-19";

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
    answer: "Galaxy Unwritten lists 16 GB RAM and 80 GB free storage (min GTX 1060 6GB / RX 580 8GB). If you hit shader-compile crashes (e.g., Intel Arc A770), Patch 0.9.8 added the -DeviceProfile=GUCompatibility Steam launch option.",
    sources: [
      ["Steam PC specifications", "https://store.steampowered.com/app/5489350/"],
      ["Patch 0.9.8 notes", "https://store.steampowered.com/news/app/5489350/view/204514440888975979"],
    ],
  },
  "/patch-notes": {
    label: "Release & diaries",
    answer: "Galaxy Unwritten is live on Steam Early Access ($19.99). Day-1 Patch 0.9.8 (Dec 19, 2026) added -DeviceProfile=GUCompatibility for shader crashes, AZERTY radio keybinds, Cargo Jettison, and Outpost salvage buying.",
    sources: [
      ["Patch 0.9.8 notes", "https://store.steampowered.com/news/app/5489350/view/204514440888975979"],
      ["Developer diary #08", "https://store.steampowered.com/news/app/5489350/view/204514440888975834"],
      ["Steam release listing", "https://store.steampowered.com/app/5489350/"],
    ],
  },
  "/multiplayer-coop": {
    label: "Multiplayer & co-op",
    answer: "Developer Diary #08 announces two launch beta multiplayer modes: Co-Galaxy (up to 4 players in one shared sandbox with host-controlled AI takeover when someone logs off) and Onslaught (solo or up to 16 players co-op vs NPCs). Both modes support mods, and solo or Co-Galaxy hosts can invite experimental AI companions via the built-in MCP server with voice commands.",
    sources: [
      ["Developer diary #08", "https://store.steampowered.com/news/app/5489350/view/204514440888975834"],
      ["Steam store page", "https://store.steampowered.com/app/5489350/"],
    ],
  },
  "/roadmap-faq": {
    label: "Roadmap & FAQ",
    answer: "Galaxy Unwritten launches into Steam Early Access with single-player plus two beta multiplayer modes announced in Developer Diary #08 (4-player Co-Galaxy and 16-player Onslaught). Official Gamefound milestones plan DLC #1 for March 2027, with DLC #2 scheduled for a later date to be announced.",
    sources: [
      ["Developer diary #08", "https://store.steampowered.com/news/app/5489350/view/204514440888975834"],
      ["Steam store page", "https://store.steampowered.com/app/5489350/"],
      ["Gamefound project page", "https://gamefound.com/en/projects/exopointinitiative/galaxy-unwritten"],
    ],
  },
  "/boarding-crew": {
    label: "Boarding & crew",
    answer: "Disable enemy ships instead of destroying them to launch room-to-room boarding parties from overhead or crew-eye view. Developer Diary #06 shows captured enemy crew offering to switch sides at a fraction of veteran mercenary hire costs—bring spare crew to pilot both hulls.",
    sources: [
      ["Developer diary #06", "https://store.steampowered.com/news/app/5489350/view/684147707010351322"],
      ["Developer diary #02", "https://store.steampowered.com/news/app/5489350/view/703286737531569020"],
    ],
  },
} as const;
