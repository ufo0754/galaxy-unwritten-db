import Link from "next/link";
import { Radar, Skull, ShieldCheck, Wrench } from "lucide-react";
import { GuideContext } from "@/components/GuideContext";
import { GuideFaq } from "@/components/GuideFaq";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata("/pirates-smugglers-scanner", {
  title: "Galaxy Unwritten Pirates, Smugglers & Ship Scanner Guide (v1.0.6)",
  description:
    "How to use the Shift + 2 ship scanner (20 km range) to expose false-flag smugglers for rewards in Galaxy Unwritten v1.0.6, plus pirate clan headquarters (fence, shipyard, 9-station cap), friendly-fire standing protection, and Rift Brood/Axiom boarding crews.",
});

const FAQS = [
  {
    q: "How do I use the ship scanner in Galaxy Unwritten v1.0.6?",
    a: "Target any ship within 20 km and press Shift + 2. The scan reveals the ship's pilot, outfit, hull damage, and cargo hold—and lets you expose false-flag pirate smugglers for a reward.",
  },
  {
    q: "Do existing saves get the new pirate clan headquarters in v1.0.6?",
    a: "Yes. According to the official GALAXY UNWRITTEN 1.0.6 notes, existing saves remain compatible and automatically generate a headquarters for each pirate clan when loaded.",
  },
  {
    q: "What happens if a stray shot hits a friendly ship during combat?",
    a: "As of v1.0.6, stray hits on friendly ships no longer cost faction standing while you are fighting a nearby enemy. You only lose standing if you disable or destroy the friendly ship.",
  },
  {
    q: "What is included inside a pirate clan headquarters?",
    a: "Each clan headquarters is patched together from wrecks and includes heavy guns, two docks, a shipyard, a fence, and a mission board. Clans can now build up to 9 stations (up from 4) and establish a new headquarters elsewhere if one is destroyed.",
  },
];

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function PiratesSmugglersScannerPage() {
  const cardStyle: React.CSSProperties = {
    backgroundColor: "var(--ap-surface)",
    borderColor: "var(--ap-border)",
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 space-y-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(JSON_LD).replace(/</g, "\\u003c"),
        }}
      />

      <div className="space-y-2">
        <p className="text-xs font-semibold text-[#f43f5e]">
          Patch v1.0.6 · Dec 23, 2026 · Enforcement &amp; Underworld
        </p>
        <h1
          className="text-3xl font-semibold tracking-tight sm:text-4xl"
          style={{ color: "var(--ap-text)" }}
        >
          Galaxy Unwritten Pirates, Smugglers &amp; Ship Scanner Guide (v1.0.6)
        </h1>
      </div>

      <GuideContext path="/pirates-smugglers-scanner" />

      <div className="grid gap-4 md:grid-cols-2">
        <section className="rounded-[22px] border p-6 space-y-2.5" style={cardStyle}>
          <div className="flex items-center gap-2">
            <Radar className="h-5 w-5 text-[#38bdf8]" />
            <h2 className="text-base font-semibold" style={{ color: "var(--ap-text)" }}>
              Ship Scanner (Shift + 2) &amp; Smugglers
            </h2>
          </div>
          <ul className="space-y-1.5 text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
            <li>• <strong style={{ color: "var(--ap-text)" }}>Hotkey &amp; Range:</strong> Press <strong style={{ color: "var(--ap-text)" }}>Shift + 2</strong> on a targeted ship from up to <strong style={{ color: "var(--ap-text)" }}>20 km</strong> away.</li>
            <li>• <strong style={{ color: "var(--ap-text)" }}>Scan Readout:</strong> Reveals the target&apos;s pilot, outfit, damage state, and cargo hold.</li>
            <li>• <strong style={{ color: "var(--ap-text)" }}>Smuggler Exposure:</strong> Pirate freighters travel into other factions&apos; space under false flags to trade and smuggle. Exposing a smuggler pays a reward.</li>
            <li>• <strong style={{ color: "var(--ap-text)" }}>NPC Patrol Scans:</strong> Faction patrols also periodically scan freighters; caught smugglers drop their disguise and reveal their true colors.</li>
          </ul>
        </section>

        <section className="rounded-[22px] border p-6 space-y-2.5" style={cardStyle}>
          <div className="flex items-center gap-2">
            <Skull className="h-5 w-5 text-[#f43f5e]" />
            <h2 className="text-base font-semibold" style={{ color: "var(--ap-text)" }}>
              Pirate Clan Headquarters &amp; Fences
            </h2>
          </div>
          <ul className="space-y-1.5 text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
            <li>• <strong style={{ color: "var(--ap-text)" }}>Wreck-Built HQ:</strong> Every pirate clan now operates from a dedicated headquarters equipped with heavy guns, two docks, a shipyard, a fence, and a mission board.</li>
            <li>• <strong style={{ color: "var(--ap-text)" }}>Existing Saves Included:</strong> Loading a pre-v1.0.6 save automatically places each clan&apos;s headquarters.</li>
            <li>• <strong style={{ color: "var(--ap-text)" }}>Expanded Clan Footprint:</strong> Clans can build up to <strong style={{ color: "var(--ap-text)" }}>9 stations</strong> (previously capped at 4) and relocate their HQ elsewhere if you destroy it.</li>
          </ul>
        </section>
      </div>

      <section className="rounded-[22px] border p-6 space-y-3" style={cardStyle}>
        <div className="flex items-center gap-2">
          <ShieldCheck className="h-5 w-5 text-[#30d158]" />
          <h2 className="text-base font-semibold" style={{ color: "var(--ap-text)" }}>
            Combat, Boarding &amp; Station Changes (v1.0.6 &amp; v1.0.5)
          </h2>
        </div>
        <div className="grid gap-3 text-xs leading-relaxed md:grid-cols-2" style={{ color: "var(--ap-muted)" }}>
          <ul className="space-y-1.5">
            <li>• <strong style={{ color: "var(--ap-text)" }}>Stray Friendly-Fire Rule:</strong> Grazing a friendly ship while engaging a nearby enemy no longer drops standing. You only lose standing for disabling or destroying it.</li>
            <li>• <strong style={{ color: "var(--ap-text)" }}>Boarding Large Alien Ships:</strong> Large Rift Brood and Axiom vessels now spawn with a full crew aboard when you board them.</li>
            <li>• <strong style={{ color: "var(--ap-text)" }}>Escort &amp; Dock Clearance:</strong> Escorts wait beside docking corridors rather than blocking them, Hold ships move aside, and escorts match your travel drive duration.</li>
          </ul>
          <ul className="space-y-1.5">
            <li>• <strong style={{ color: "var(--ap-text)" }}>Station Module Removal:</strong> Remove any module along with everything attached to it; finished modules refund most of their materials.</li>
            <li>• <strong style={{ color: "var(--ap-text)" }}>v1.0.5 Deposit Rule:</strong> Extractors and gas collectors only go on deposits inside sectors you own, and per-extractor yield is halved.</li>
            <li>• <strong style={{ color: "var(--ap-text)" }}>16 GB RAM &amp; RT Safety:</strong> Lower peak memory during galaxy load, AMD frame-gen loads only when enabled, and a driver crash under ray tracing disables RT on next launch (including in GU Modder).</li>
          </ul>
        </div>
      </section>

      <div className="flex items-center gap-2 text-xs" style={{ color: "var(--ap-muted)" }}>
        <Wrench className="h-4 w-4 shrink-0" />
        <span>
          Source:{" "}
          <a
            href="https://store.steampowered.com/news/app/5489350/view/204514440888977499"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2"
          >
            GALAXY UNWRITTEN 1.0.6
          </a>{" "}
          &amp;{" "}
          <a
            href="https://store.steampowered.com/news/app/5489350/view/204514440888977384"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2"
          >
            Patch v1.0.5
          </a>{" "}
          on Steam.
        </span>
      </div>

      <nav aria-label="Related guides" className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
        <span className="font-semibold">Related guides</span>
        <Link className="underline underline-offset-2" href="/patch-notes">Patch notes</Link>
        <Link className="underline underline-offset-2" href="/factories-trading">Factories &amp; trading</Link>
        <Link className="underline underline-offset-2" href="/boarding-crew">Boarding &amp; crew</Link>
        <Link className="underline underline-offset-2" href="/factions-ships">Factions &amp; ships</Link>
      </nav>

      <GuideFaq questions={JSON_LD.mainEntity} />
    </div>
  );
}
