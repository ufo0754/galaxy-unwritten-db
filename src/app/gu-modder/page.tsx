import Link from "next/link";
import { GuideContext } from "@/components/GuideContext";
import { GuideFaq } from "@/components/GuideFaq";
import { pageMetadata } from "@/lib/page-metadata";
import { Boxes } from "lucide-react";

export const metadata = pageMetadata("/gu-modder", {
  title: "Galaxy Unwritten GU Modder Guide: .glb 3D Ships, Markers, Textures & Faction Modding",
  description:
    "How to use Galaxy Unwritten's built-in visual GU Modder tool (v1.0.0–1.0.2 & Dev Diary #07): import .glb/.gltf models with GU_Turret_T1 & GU_Gun_G1 empty markers, mirrored hardpoints, hull snapping, and custom PNG/JPEG textures & glow colors.",
});

const FAQS = [
  {
    q: "Do I need programming skills to make mods in Galaxy Unwritten?",
    a: "No deep coding is required for standard content mods. GU Modder provides a visual editor to import .glb/.gltf 3D models, place mirrored turret/cockpit hardpoints with hull edge/face snapping, apply custom PNG/JPEG textures and weapon/engine glow colors, auto-generate wing/hull damage zones, and adjust station modules, equipment stats, and faction traits.",
  },
  {
    q: "How do GLB/glTF empty markers work in GU Modder (v1.0.0–1.0.2)?",
    a: "You can pre-place named empty nodes such as GU_Turret_T1 and GU_Gun_G1 inside your 3D software before exporting to .glb/.gltf. GU Modder reads those empty markers on import so weapon and turret hardpoints populate automatically.",
  },
  {
    q: "How does Steam Workshop mod loading work, and why can keyboard or mouse focus lock up?",
    a: "Subscribing to custom ships, station modules, turret packs, liveries, or faction arsenal overhauls on Steam Workshop auto-loads them into Galaxy Unwritten without manual file copying. If keyboard or mouse focus stops responding after switching between active piloting and menu or cursor overlays, toggle back out of the active UI overlay or press Escape to clear the stuck input state.",
  },
  {
    q: "How can I check a new ship before adding more equipment?",
    a: "Inspect engine trails from behind, switch to cockpit view (now with an independent 40°–120° FOV slider and up to 175% display zoom) and test how a wing separates. For a curved stern, try several smaller engine effects along the curve.",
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
          <li>• <strong style={{ color: "var(--ap-text)" }}>3D Ship Import (.glb / .gltf):</strong> Import custom <code>.glb</code>/<code>.gltf</code> models directly into GU Modder and map engine exhaust paths, cockpit cameras, and turret hardpoints visually.</li>
          <li>• <strong style={{ color: "var(--ap-text)" }}>Mirrored Hardpoints &amp; Snapping (v1.0.0–1.0.2):</strong> Place mirrored hardpoint pairs symmetrically, snap points directly to hull edges or faces, and double-click to orbit around the active part.</li>
          <li>• <strong style={{ color: "var(--ap-text)" }}>GLB/glTF Empty Marker Import (v1.0.0–1.0.2):</strong> Author empty markers like <code>GU_Turret_T1</code> and <code>GU_Gun_G1</code> in Blender or your 3D editor so GU Modder imports hardpoints automatically.</li>
          <li>• <strong style={{ color: "var(--ap-text)" }}>Custom Textures &amp; Glow Colors (v1.0.0–1.0.2):</strong> Apply custom PNG/JPEG ship hull textures and tune custom weapon bolt and engine glow colors.</li>
          <li>• <strong style={{ color: "var(--ap-text)" }}>Automatic Damage Zones &amp; Sandbox Scope:</strong> Generate breakable ship sections (such as detachable wings) without scripting, and edit station modules, equipment stats, faction traits, and galaxy generation rules.</li>
        </ul>
      </section>

      <section className="rounded-[22px] border p-6 space-y-2.5" style={cardStyle}>
        <h2 className="text-base font-semibold" style={{ color: "var(--ap-text)" }}>
          Steam Workshop Auto-Load &amp; Control Focus Tips
        </h2>
        <ul className="space-y-1.5 text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
          <li>• <strong style={{ color: "var(--ap-text)" }}>Steam Workshop Subscriptions:</strong> Community-made ships, station modules, 3D turrets, liveries, and faction arsenal data mods subscribe through Steam Workshop and <strong style={{ color: "var(--ap-text)" }}>auto-load on launch</strong> without manually copying files.</li>
          <li>• <strong style={{ color: "var(--ap-text)" }}>Piloting vs. Menu Focus Lock:</strong> Players occasionally report keyboard or mouse input feeling locked when switching quickly between ship helm control and cursor/menu overlays. Close the active overlay with <code>Esc</code> or toggle the cursor mode once to restore helm responsiveness before rebinding keys.</li>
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
