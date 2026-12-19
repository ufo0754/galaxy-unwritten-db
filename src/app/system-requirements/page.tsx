import Link from "next/link";
import { GuideContext } from "@/components/GuideContext";
import { GuideFaq } from "@/components/GuideFaq";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata("/system-requirements", {
  title: "Galaxy Unwritten PC System Requirements (Official Steam Specs — 80 GB Storage)",
  description:
    "Official Steam PC specs for Galaxy Unwritten (App ID 5489350): Windows 10 64-bit, Quad-core/6-core CPU, 16 GB RAM, GTX 1060 6GB / RX 580 8GB to RTX 3060 12GB / RX 6700 XT 12GB, DX12, 80 GB storage.",
});

const FAQS = [
  {
    q: "How do I fix Galaxy Unwritten shader crashes on Intel Arc or older GPUs?",
    a: "Per Early Access Patch 0.9.8 (Dec 19, 2026), add -DeviceProfile=GUCompatibility to Steam Launch Options. This disables ray tracing, Lumen, Nanite, and virtual shadows to resolve shader compilation crashes reported on GPUs such as Intel Arc A770.",
  },
  {
    q: "How much disk space and RAM does Galaxy Unwritten require?",
    a: "Official Steam specs list 16 GB RAM (for both minimum and recommended) and 80 GB of available storage, plus a DirectX 12 GPU with at least 6 GB VRAM (GTX 1060 6GB / RX 580 8GB).",
  },
];

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function SystemRequirementsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 space-y-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD).replace(/</g, "\\u003c") }} />
      <div className="space-y-2">
        <p className="text-xs font-semibold text-[#6366f1]">Official Steam Store Specs · App ID 5489350</p>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl" style={{ color: "var(--ap-text)" }}>
          Galaxy Unwritten System Requirements
        </h1>
      </div>

      <GuideContext path="/system-requirements" />

      <section className="rounded-[22px] border p-6 overflow-x-auto" style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}>
        <table className="w-full min-w-[460px] text-left text-xs">
          <thead>
            <tr className="border-b" style={{ borderColor: "var(--ap-border)", color: "var(--ap-muted)" }}>
              <th className="py-2.5 pr-4 font-semibold">Component</th>
              <th className="py-2.5 pr-4 font-semibold">Minimum (Official Steam)</th>
              <th className="py-2.5 font-semibold">Recommended (Official Steam)</th>
            </tr>
          </thead>
          <tbody className="divide-y" style={{ borderColor: "var(--ap-border)", color: "var(--ap-text)" }}>
            <tr><td className="py-3 pr-4 font-semibold">OS</td><td className="py-3 pr-4" style={{ color: "var(--ap-muted)" }}>Windows 10 (64-bit)</td><td className="py-3" style={{ color: "var(--ap-muted)" }}>Windows 10 (64-bit)</td></tr>
            <tr><td className="py-3 pr-4 font-semibold">CPU</td><td className="py-3 pr-4" style={{ color: "var(--ap-muted)" }}>Quad-core processor</td><td className="py-3" style={{ color: "var(--ap-muted)" }}>6-core processor</td></tr>
            <tr><td className="py-3 pr-4 font-semibold">RAM</td><td className="py-3 pr-4" style={{ color: "var(--ap-muted)" }}>16 GB RAM</td><td className="py-3" style={{ color: "var(--ap-muted)" }}>16 GB RAM</td></tr>
            <tr><td className="py-3 pr-4 font-semibold">GPU</td><td className="py-3 pr-4" style={{ color: "var(--ap-muted)" }}>GTX 1060 (6 GB) / RX 580 (8 GB)</td><td className="py-3" style={{ color: "var(--ap-muted)" }}>RTX 3060 (12 GB) / RX 6700 XT (12 GB)</td></tr>
            <tr><td className="py-3 pr-4 font-semibold">DirectX &amp; Storage</td><td className="py-3 pr-4" style={{ color: "var(--ap-muted)" }}>DirectX 12 · 80 GB</td><td className="py-3" style={{ color: "var(--ap-muted)" }}>DirectX 12 · 80 GB</td></tr>
          </tbody>
        </table>
      </section>

      <section className="rounded-[22px] border p-5 space-y-2" style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}>
        <h2 className="text-sm font-semibold" style={{ color: "var(--ap-text)" }}>
          Day-1 Shader Crash Fix (Patch 0.9.8 Launch Option)
        </h2>
        <p className="text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
          If Galaxy Unwritten crashes during initial shader compilation (especially on Intel Arc A770 or older DX12 GPUs), official{" "}
          <a href="https://store.steampowered.com/news/app/5489350/view/204514440888975979" target="_blank" rel="noopener noreferrer" className="underline">
            Patch 0.9.8
          </a>{" "}
          added the Steam Launch Option <code className="break-all" style={{ color: "var(--ap-text)" }}>-DeviceProfile=GUCompatibility</code> to disable ray tracing, Lumen, Nanite, and virtual shadows.
        </p>
      </section>

      <nav aria-label="Related guides" className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
        <span className="font-semibold">Related guides</span>
        <Link className="underline underline-offset-2" href="/patch-notes">Release & diaries</Link>
        <Link className="underline underline-offset-2" href="/gu-modder">GU Modder</Link>
      </nav>

      <GuideFaq questions={JSON_LD.mainEntity} />
    </div>
  );
}
