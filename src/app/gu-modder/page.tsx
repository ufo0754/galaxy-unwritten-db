import Link from "next/link";
import { GuideContext } from "@/components/GuideContext";
import { GuideFaq } from "@/components/GuideFaq";
import { pageMetadata } from "@/lib/page-metadata";
import { Boxes } from "lucide-react";

export const metadata = pageMetadata("/gu-modder", {
  title: "Galaxy Unwritten GU Modder Guide: .glb 3D Ships, Modules & Faction Modding",
  description:
    "How to use Galaxy Unwritten's built-in visual GU Modder tool (Developer Diary #07): import .glb 3D models, place turrets & cockpits, auto-generate damage zones, and edit station modules.",
});

const FAQS = [
  {
    q: "Do I need programming skills to make mods in Galaxy Unwritten?",
    a: "No deep coding is required for standard content mods. GU Modder provides a visual editor to import .glb 3D models, set engine trails and turret/cockpit hardpoints, auto-generate wing/hull damage zones, and adjust station modules, equipment stats, and faction traits.",
  },
  {
    q: "How can I check a new ship before adding more equipment?",
    a: "Inspect engine trails from behind, switch to cockpit view and test how a wing separates. For a curved stern, try several smaller engine effects along the curve.",
  },
];

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function GuModderPage() {
  const cardStyle: React.CSSProperties = { backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" };
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 space-y-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD).replace(/</g, "\\u003c") }} />
      <div className="space-y-2">
        <p className="text-xs font-semibold text-[#a855f7]">Developer Diary #07 · Built-In Modding Tool</p>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl" style={{ color: "var(--ap-text)" }}>
          GU Modder Visual 3D Modding Guide
        </h1>
      </div>

      <GuideContext path="/gu-modder" />

      <section className="rounded-[22px] border p-6 space-y-3" style={cardStyle}>
        <div className="flex items-center gap-2">
          <Boxes className="h-5 w-5 text-[#a855f7]" />
          <h2 className="text-base font-semibold" style={{ color: "var(--ap-text)" }}>From 3D Model to First Flight</h2>
        </div>
        <ul className="space-y-2 text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
          <li>• <strong style={{ color: "var(--ap-text)" }}>3D Ship Import (.glb):</strong> Import custom <code>.glb</code> models directly into GU Modder and map engine exhaust paths, cockpit cameras, and turret hardpoints visually.</li>
          <li>• <strong style={{ color: "var(--ap-text)" }}>Automatic Damage Zones:</strong> Generate breakable ship sections (such as detachable wings during real-time combat) without manual scripting.</li>
          <li>• <strong style={{ color: "var(--ap-text)" }}>Full Sandbox Scope:</strong> Edit station modules, weapon/shield equipment stats, faction traits, and local galaxy generation rules.</li>
        </ul>
      </section>

      <nav aria-label="Related guides" className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
        <span className="font-semibold">Related guides</span>
        <Link className="underline underline-offset-2" href="/patch-notes">Release & diaries</Link>
        <Link className="underline underline-offset-2" href="/system-requirements">PC requirements</Link>
      </nav>

      <GuideFaq questions={JSON_LD.mainEntity} />
    </div>
  );
}
