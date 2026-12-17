import { GuideContext } from "@/components/GuideContext";
import { GuideFaq } from "@/components/GuideFaq";
import { pageMetadata } from "@/lib/page-metadata";
import Link from "next/link";
import { Factory, Crosshair, ArrowRight } from "lucide-react";

export const metadata = pageMetadata("/factories-trading", {
  title: "Galaxy Unwritten Modular Factories, Trading License & Ship Boarding Guide",
  description:
    "How to make money early in Galaxy Unwritten (Easy contracts, spacesuit salvage, Trading License sector price comparisons), link modular station factories, and capture ships with boarding pods.",
});

const FAQS = [
  {
    q: "Why should I buy a Trading License early in Galaxy Unwritten?",
    a: "Purchasing a faction Trading License unlocks direct station price comparisons right on your sector map, making trade arbitrage and ore-shortage runs dramatically faster.",
  },
  {
    q: "What do I need before boarding and capturing an enemy ship?",
    a: "Disable the target instead of destroying it, launch boarding pods backed by trained crew or combat robots for room-to-room combat, and make sure you have enough spare crew to fly both your original ship and your newly captured vessel.",
  },
  {
    q: "Can I board a ship without emptying my own crew stations?",
    a: "Review the boarding team before sending it. Keep enough people on duty to operate your ships. The second developer diary shows a transport sending combat robots while its five crew stay aboard.",
  },
];

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function FactoriesTradingPage() {
  const cardStyle: React.CSSProperties = { backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" };
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 space-y-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD).replace(/</g, "\\u003c") }} />
      <div className="space-y-2">
        <p className="text-xs font-semibold text-[#30d158]">Economy · Industry · Ship Capture</p>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl" style={{ color: "var(--ap-text)" }}>
          Modular Factories, Trading &amp; Ship Boarding
        </h1>
      </div>

      <GuideContext path="/factories-trading" />

      <div className="grid gap-4 md:grid-cols-2">
        <section className="rounded-[22px] border p-6 space-y-2.5" style={cardStyle}>
          <div className="flex items-center gap-2">
            <Factory className="h-5 w-5 text-[#30d158]" />
            <h2 className="text-base font-semibold" style={{ color: "var(--ap-text)" }}>Trading License &amp; Modular Factories</h2>
          </div>
          <ul className="space-y-1.5 text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
            <li>• <strong style={{ color: "var(--ap-text)" }}>Early Cash:</strong> Filter mission boards for &ldquo;Easy&rdquo; contracts, run bounties, mine asteroids, and perform spacesuit salvage around shipwrecks.</li>
            <li>• <strong style={{ color: "var(--ap-text)" }}>Trading License:</strong> Unlocks sector-wide station price comparisons directly on your map.</li>
            <li>• <strong style={{ color: "var(--ap-text)" }}>Station Industry:</strong> Link modular station structures into factories that refine mined ore and supply your expanding faction territory.</li>
          </ul>
        </section>

        <section className="rounded-[22px] border p-6 space-y-2.5" style={cardStyle}>
          <div className="flex items-center gap-2">
            <Crosshair className="h-5 w-5 text-[#f43f5e]" />
            <h2 className="text-base font-semibold" style={{ color: "var(--ap-text)" }}>Ship Boarding &amp; Crew Reserve</h2>
          </div>
          <ul className="space-y-1.5 text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
            <li>• Disable enemy hulls rather than blowing them apart so you can launch boarding pods.</li>
            <li>• Boarding outcomes depend on interior room-to-room squad strength, veteran experience, and combat robots.</li>
            <li>• Always carry extra crew so you can staff both your flagship and the captured prize.</li>
          </ul>
        </section>
      </div>

      <Link href="/gu-modder" className="inline-flex items-center gap-1.5 rounded-full bg-[#38bdf8] px-5 py-2.5 text-xs font-bold text-black hover:opacity-90">
        GU Modder Visual 3D Editor Guide <ArrowRight className="h-3.5 w-3.5" />
      </Link>

      <nav aria-label="Related guides" className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
        <span className="font-semibold">Related guides</span>
        <Link className="underline underline-offset-2" href="/enlist-admiral">Enlist mode</Link>
        <Link className="underline underline-offset-2" href="/factions-ships">Factions & ships</Link>
      </nav>

      <GuideFaq questions={JSON_LD.mainEntity} />
    </div>
  );
}
