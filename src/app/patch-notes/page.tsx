import Link from "next/link";
import { GuideContext } from "@/components/GuideContext";
import { GuideFaq } from "@/components/GuideFaq";
import { pageMetadata } from "@/lib/page-metadata";
import { ExternalLink } from "lucide-react";

export const metadata = pageMetadata("/patch-notes", {
  title: "Galaxy Unwritten Patch Notes (Build 0.9.8) & Early Access Launch (Dec 2026)",
  description:
    "Track Galaxy Unwritten (Steam App 5489350, live at $19.99) patches: Build 0.9.8 (-DeviceProfile=GUCompatibility Intel Arc/shader crash fix, AZERTY radio bindings, Cargo Jettison, salvage buyback) & Developer Diaries #01–#08.",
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
