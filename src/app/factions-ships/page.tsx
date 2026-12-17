import { GuideContext } from "@/components/GuideContext";
import { GuideFaq } from "@/components/GuideFaq";
import { pageMetadata } from "@/lib/page-metadata";
import Link from "next/link";
import { Shield, Skull, ArrowRight } from "lucide-react";

export const metadata = pageMetadata("/factions-ships", {
  title: "Galaxy Unwritten Factions & Ships Guide (Orion, Helion, Meridian, Caldera, Varda)",
  description:
    "All 5 Human Factions (Orion, Helion, Meridian, Caldera, Varda) and 4 External Forces (Reavers, Rhakhar Hegemony, The Axiom, Rift Brood) in Galaxy Unwritten, with notable ship doctrines.",
});

const FAQS = [
  {
    q: "What are the 5 Human Factions in Galaxy Unwritten?",
    a: "The five human powers are Orion (logistics & freighters like Camel), Helion (speed & interceptors like Flarestrike), Meridian (heavy shielding & station builders like Seedwright and Greenmantle), Caldera (heavy industrial armor plating), and Varda (massive warships including the Imperator dreadnought).",
  },
  {
    q: "What external or alien threats appear in Galaxy Unwritten?",
    a: "External forces include the Reavers (aggressive boarding specialists), the Rhakhar Hegemony (custom shipyards and Hegemon flagships), The Axiom (mechanized units like the Devourer), and the Rift Brood emerging from space tears.",
  },
];

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function FactionsShipsPage() {
  const cardStyle: React.CSSProperties = { backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" };
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 space-y-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD).replace(/</g, "\\u003c") }} />
      <div className="space-y-2">
        <p className="text-xs font-semibold text-[#38bdf8]">5 Human Powers · 4 External Forces</p>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl" style={{ color: "var(--ap-text)" }}>
          Galaxy Unwritten Factions &amp; Ships Guide
        </h1>
      </div>

      <GuideContext path="/factions-ships" />

      <div className="grid gap-4 md:grid-cols-2">
        <section className="rounded-[22px] border p-6 space-y-2.5" style={cardStyle}>
          <div className="flex items-center gap-2">
            <Shield className="h-5 w-5 text-[#38bdf8]" />
            <h2 className="text-base font-semibold" style={{ color: "var(--ap-text)" }}>5 Human Factions</h2>
          </div>
          <ul className="space-y-1.5 text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
            <li>• <strong style={{ color: "var(--ap-text)" }}>Orion:</strong> Logistics &amp; freight security (notable ship: <em>Camel</em> freighter).</li>
            <li>• <strong style={{ color: "var(--ap-text)" }}>Helion:</strong> Speed &amp; intercept doctrines (notable ship: <em>Flarestrike</em>).</li>
            <li>• <strong style={{ color: "var(--ap-text)" }}>Meridian:</strong> Heavy shielding &amp; infrastructure (<em>Seedwright</em> station-builder, <em>Greenmantle</em>).</li>
            <li>• <strong style={{ color: "var(--ap-text)" }}>Caldera:</strong> Heavy industrial plating across mining vessels and warships.</li>
            <li>• <strong style={{ color: "var(--ap-text)" }}>Varda:</strong> Supreme military scale (notable ship: <em>Imperator</em> dreadnought).</li>
          </ul>
        </section>

        <section className="rounded-[22px] border p-6 space-y-2.5" style={cardStyle}>
          <div className="flex items-center gap-2">
            <Skull className="h-5 w-5 text-[#f43f5e]" />
            <h2 className="text-base font-semibold" style={{ color: "var(--ap-text)" }}>4 External Forces</h2>
          </div>
          <ul className="space-y-1.5 text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
            <li>• <strong style={{ color: "var(--ap-text)" }}>Reavers:</strong> Aggressive ship-boarding raiders hunting prizes.</li>
            <li>• <strong style={{ color: "var(--ap-text)" }}>Rhakhar Hegemony:</strong> Inter-galactic faction with custom shipyards &amp; <em>Hegemon</em> flagships.</li>
            <li>• <strong style={{ color: "var(--ap-text)" }}>The Axiom:</strong> Mechanized fleets featuring units like the <em>Devourer</em>.</li>
            <li>• <strong style={{ color: "var(--ap-text)" }}>Rift Brood:</strong> Threats pouring through spatial rifts.</li>
          </ul>
        </section>
      </div>

      <Link href="/enlist-admiral" className="inline-flex items-center gap-1.5 rounded-full bg-[#38bdf8] px-5 py-2.5 text-xs font-bold text-black hover:opacity-90">
        Enlist Mode &amp; Admiral Fleet Command <ArrowRight className="h-3.5 w-3.5" />
      </Link>

      <nav aria-label="Related guides" className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
        <span className="font-semibold">Related guides</span>
        <Link className="underline underline-offset-2" href="/factories-trading">Factories & trading</Link>
        <Link className="underline underline-offset-2" href="/gu-modder">GU Modder</Link>
      </nav>

      <GuideFaq questions={JSON_LD.mainEntity} />
    </div>
  );
}
