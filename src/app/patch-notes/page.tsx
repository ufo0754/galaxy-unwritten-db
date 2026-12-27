import Link from "next/link";
import { GuideContext } from "@/components/GuideContext";
import { GuideFaq } from "@/components/GuideFaq";
import { pageMetadata } from "@/lib/page-metadata";
import { ExternalLink } from "lucide-react";

export const metadata = pageMetadata("/patch-notes", {
  title: "Galaxy Unwritten Patch Notes (v1.0.8, Dev Diary #10 Story Master, v1.0.6, v1.0.5) & Dev Diaries",
  description:
    "Track official Galaxy Unwritten (Steam App 5489350) patches: v1.0.8 (4x smaller saves, steady camera, 60 FPS menu cap, Co-Galaxy fixes), Dev Diary #10 (dynamic NPCs & Story Master AI), v1.0.6, v1.0.5, v1.0.4, BRAIN and Voice, and v0.9.8–1.0.3.",
});

const FAQS = [
  {
    q: "Where do official Galaxy Unwritten Early Access patches download?",
    a: "Use the Steam client to check for game updates. Look for a numbered release in the developer news before treating a diary as a live patch.",
  },
  {
    q: "Which developer diary explains my starting ship?",
    a: "Diary #03 compares the four starting ships and Enlist mode. Diary #04 follows a Freelancer salvaging a wreck and a Miner comparing station prices.",
  },
];

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

const DIARIES = [
  { source: "https://store.steampowered.com/news/app/5489350/view/204514440888977790", date: "Dec 25, 2026", title: "GALAXY UNWRITTEN 1.0.8 patch", note: "Long-game saves shrink to roughly 1/4 size (a 34-hour save dropped from 155 MB to 42 MB) and save/load in under half the time; destroyed fleets no longer pile up, and the save rename field no longer closes prematurely. In Shared Galaxies, miners, traders, and guards assigned to a station now persist for both host and guests, and solo-only starts are greyed out during lobby creation. Out-of-sight attackers now circle targets so the map shows who is shooting. Added a motion-sickness steady-camera toggle (Settings -> Camera, off by default) and capped the main menu at 60 FPS for cooler GPUs. Fixes include module couriers no longer stalling at shipyards when combat blocks the route, captured builders/couriers becoming sellable without hourly upkeep, long-route memory leak fix, and a mod weapon crash on the Reaper model." },
  { source: "https://store.steampowered.com/news/app/5489350/view/204514440888977751", date: "Dec 24, 2026", title: "Developer Diary #10 — The Whole Galaxy Is Now Alive", note: "Dynamic NPCs now remember prior encounters and appear inside the People and Messages tabs, supporting freely written conversations beyond just your own crew. Also previews Story Master, an experimental single-player AI storyteller that generates custom missions around your character backstory." },
  { source: "https://store.steampowered.com/news/app/5489350/view/204514440888977499", date: "Dec 23, 2026", title: "GALAXY UNWRITTEN 1.0.6", note: "Every pirate clan now has a wreck-built headquarters (heavy guns, two docks, shipyard, fence, mission board), builds up to 9 stations (was 4), and sends false-flag smuggler freighters. Added Shift + 2 ship scanner (up to 20 km range) to inspect pilot, outfit, damage, and hold and expose smugglers for rewards. Any station module can now be removed with attached parts and most materials refunded. Stray friendly-fire hits no longer cost standing unless you disable/destroy the ship. Large Rift Brood and Axiom ships carry full crews when boarded. Includes escort/docking clearance fixes, reduced 16 GB RAM load spikes, AMD frame-gen on-demand loading, ray-tracing crash auto-disable, and Co-Galaxy guest landing fixes. Existing saves keep working." },
  { source: "https://store.steampowered.com/news/app/5489350/view/204514440888977384", date: "Dec 23, 2026", title: "Patch v1.0.5", note: "Major flight, docking, and economy overhaul (existing saves keep working). Follow/Protect now fly in wing formation and jump through gates together; capital ships visibly fly to station connectors instead of vanishing. Raw deposit overhaul: extractors and gas collectors can only be built on deposits in sectors you own, and extractor yield is halved. Congested stations build extra docks (your own ask first), factions use fewer/bigger miners and react to shortages, tactical map shows stations, pilot swaps are searchable, teleport/item transfers work with docked ships, menus stay open through jump gates, AI companions can swap/repair modules, and Phantan repairs twice as fast as a Repair Drone." },
  { source: "https://store.steampowered.com/news/app/5489350/view/204514440888976558", date: "Dec 21, 2026", title: "v1.0.4", note: "Fixed Co-Galaxy co-op issues (guests pay once for hired tugs, guest salvage lasers track the cursor smoothly, landing pad guide lights show for guests, and host sector visibility stays separate). Added fleet Turtle formation, preserved paid missiles on dock-rearmed ships, and allowed independent solo ships to bypass jump-gate queues via travel drive." },
  { source: "https://store.steampowered.com/news/app/5489350/view/204514440888976560", date: "Dec 21, 2026", title: "BRAIN and Voice – AI companions who speak and make their own decisions", note: "Copy the invitation code from the game and paste it into a compatible MCP AI assistant (e.g., Claude). Assign permissions from immediate helper to running the company or acting as a faction CEO once you own an outpost. Companions speak proactively with voice options, gather floating containers, send ships for loot, and manage fleet and logistics without overriding manual helm control." },
  { source: "https://store.steampowered.com/news/app/5489350/view/204514440888976477", date: "Dec 20, 2026", title: "Galaxy Unwritten 1.0.3", note: "Added multi-ship salvage orders (select multiple Gleaners/Packrat Reclaimers and right-click a wreck to assign the nearest first with overflow to nearby wrecks), multi-ship Automation window (Auto trade, Auto mining, Auto recycle Start/Stop for all selected ships), station ship safety settings (Bold ignores fights on the way at risk of destruction vs Careful default avoiding sectors with combat in the last 10 mins), trading standing gains up to +10 when selling to faction stations (automated ships included), and customizable autosave intervals." },
  { source: "https://store.steampowered.com/news/app/5489350/view/204514440888976163", date: "Dec 20, 2026", title: "Versions 1.0.0, 1.0.1 and 1.0.2", note: "Added cockpit view settings with an independent FOV slider (40°–120°) and live display scaling up to 175% for all 3 cockpit screens. Expanded GU Modder hardpoint tools with mirrored pair placement, hull edge/face snapping, double-click orbit, GLB/glTF empty marker import (GU_Turret_T1, GU_Gun_G1), plus custom PNG/JPEG ship textures, weapon bolt colors, and engine glow colors." },
  { source: "https://store.steampowered.com/news/app/5489350/view/204514440888976037", date: "Dec 19, 2026", title: "Version 0.9.9", note: "Added an invert pitch camera toggle, courier gear delivery to crew stationed on other ships, patrol merit counting toward promotions, Y key to clear target, and rebindable SHIFT + 4 SETA time acceleration." },
  { source: "https://store.steampowered.com/news/app/5489350/view/204514440888975979", date: "Dec 19, 2026", title: "Early Access Patch 0.9.8 (Day-1 Hotfix)", note: "Added -DeviceProfile=GUCompatibility launch option (disables RT/Lumen/Nanite for Intel Arc A770 & shader-compile crashes), AZERTY radio-reply rebinding, in-game changelog ('i' button), right-click Cargo Jettison (30-min container, O tractor beam), Outpost salvage buying, 80% spare module buyback, and asteroid camera/travel-drive fixes." },
  { source: "https://store.steampowered.com/app/5489350/", date: "Dec 18, 2026", title: "Steam Early Access Launch — Live Now ($19.99)", note: "Officially unlocked on Steam PC (App ID 5489350) at $19.99 USD with single-player plus beta Co-Galaxy & Onslaught multiplayer." },
  { source: "https://store.steampowered.com/news/app/5489350/view/204514440888975834", date: "Dec 18, 2026", title: "Developer Diary #08 — Why We Hid the Main Menu", note: "Revealed two launch beta multiplayer modes: Co-Galaxy (up to 4P shared sandbox + AI ship takeover) and Onslaught (up to 16P co-op vs NPCs), multiplayer mod support, and experimental MCP AI companions with voice commands." },
  { source: "https://store.steampowered.com/news/app/5489350/view/204514440888975363", date: "Dec 17, 2026", title: "Developer Diary #07 — From 3D Model to First Flight", note: "Showcased GU Modder visual 3D ship importing and flight setup." },
  { source: "https://store.steampowered.com/news/app/5489350/view/684147707010351322", date: "Dec 16, 2026", title: "Developer Diary #06 — From Prisoner to Captain", note: "Detailed boarding, progression, and ship capture mechanics." },
  { source: "https://store.steampowered.com/news/app/5489350/view/684147707010351111", date: "Dec 16, 2026", title: "Developer Diary #05 — From Recruit to Admiral", note: "Covered Enlist Mode promotions, wingman orders, and the Admiral Tab." },
  { source: "https://store.steampowered.com/news/app/5489350/view/699909759597283167", date: "Dec 14, 2026", title: "Developer Diary #04 — Choose Your Path", note: "Shows how to salvage a wreck and compare prices before selling ore." },
  { source: "https://store.steampowered.com/news/app/5489350/view/703286737531571553", date: "Dec 8, 2026", title: "Developer Diary #03 — Your First Ship", note: "Compares starting ships, Enlist mode and custom scenarios." },
  { source: "https://store.steampowered.com/news/app/5489350/view/703286737531569020", date: "Dec 3, 2026", title: "Developer Diary #02 — Boarding & Crew", note: "Shows how to choose a boarding party while keeping ships operational." },
  { source: "https://store.steampowered.com/news/app/5489350/view/703286102818031462", date: "Nov 29, 2026", title: "Developer Diary #01 — The Faction Fleets", note: "Introduces the five human fleets and the four external forces." },
];

export default function PatchNotesPage() {
  const cardStyle: React.CSSProperties = { backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" };
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 space-y-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD).replace(/</g, "\\u003c") }} />
      <div className="space-y-2">
        <p className="text-xs font-semibold text-[#f43f5e]">Steam App ID 5489350 · Exopoint Initiative</p>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl" style={{ color: "var(--ap-text)" }}>
          Galaxy Unwritten Patch Notes &amp; Dev Diaries
        </h1>
      </div>

      <GuideContext path="/patch-notes" />

      <section className="space-y-3">
        {DIARIES.map((d) => (
          <article key={d.title} className="rounded-[22px] border p-5 space-y-1.5" style={cardStyle}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-sm font-semibold sm:text-base" style={{ color: "var(--ap-text)" }}><a className="underline underline-offset-4" href={d.source}>{d.title}</a></h2>
              <span className="text-xs" style={{ color: "var(--ap-muted)" }}>{d.date}</span>
            </div>
            <p className="text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>{d.note}</p>
          </article>
        ))}
      </section>

      <div className="flex flex-wrap gap-3">
        <a href="https://store.steampowered.com/news/app/5489350" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-semibold" style={{ borderColor: "var(--ap-border)", color: "var(--ap-text)" }}>
          Official Steam News <ExternalLink className="h-3.5 w-3.5" />
        </a>
        <a href="https://steamdb.info/app/5489350/patchnotes/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-semibold" style={{ borderColor: "var(--ap-border)", color: "var(--ap-text)" }}>
          SteamDB Patch History <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>

      <nav aria-label="Related guides" className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
        <span className="font-semibold">Related guides</span>
        <Link className="underline underline-offset-2" href="/pirates-smugglers-scanner">Pirates, smugglers &amp; scanner</Link>
        <Link className="underline underline-offset-2" href="/multiplayer-coop">Multiplayer &amp; co-op</Link>
        <Link className="underline underline-offset-2" href="/factions-ships">Factions & ships</Link>
        <Link className="underline underline-offset-2" href="/enlist-admiral">Enlist mode</Link>
        <Link className="underline underline-offset-2" href="/boarding-crew">Boarding &amp; crew</Link>
        <Link className="underline underline-offset-2" href="/roadmap-faq">Roadmap &amp; FAQ</Link>
        <Link className="underline underline-offset-2" href="/gu-modder">GU Modder</Link>
      </nav>

      <GuideFaq questions={JSON_LD.mainEntity} />
    </div>
  );
}
