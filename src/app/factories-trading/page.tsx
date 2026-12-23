import { GuideContext } from "@/components/GuideContext";
import { GuideFaq } from "@/components/GuideFaq";
import { pageMetadata } from "@/lib/page-metadata";
import Link from "next/link";
import { Factory, Crosshair, ArrowRight } from "lucide-react";

export const metadata = pageMetadata("/factories-trading", {
  title: "Galaxy Unwritten Modular Factories, Trading License & Multi-Ship Automation Guide",
  description:
    "How to make money early in Galaxy Unwritten (Trading License to sell hauled ore, Travel Drive mining tip), use v1.0.3 multi-ship Automation, Bold vs Careful station trader safety, +10 trade standing, modular factories, and ship boarding.",
});

const FAQS = [
  {
    q: "Why should I buy a Trading License early in Galaxy Unwritten?",
    a: "Buy a faction Trading License early so stations will buy your hauled ore and so you unlock direct station price comparisons right on your sector map, making trade arbitrage and ore-shortage runs dramatically faster.",
  },
  {
    q: "Why aren't my mining lasers firing at an asteroid?",
    a: "Turn off Travel Drive before trying to mine. If Travel Drive is still engaged, mining lasers will not respond.",
  },
  {
    q: "Why can't I place an extractor or gas collector after Patch v1.0.5?",
    a: "Patch v1.0.5 requires extractors and gas collectors to be built directly on a free raw deposit inside a sector you own. Click an open deposit to lay out the station. Note that each extractor now yields half as much as before, and congested stations automatically add extra Fighter Docks (your own stations ask you first).",
  },
  {
    q: "What is the difference between Bold and Careful station trader safety (v1.0.3)?",
    a: "Careful (the default) routes station ships around sectors that have seen combat in the last 10 minutes. Bold ignores fights along the route for faster deliveries, accepting the risk of ship destruction.",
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
            <li>• <strong style={{ color: "var(--ap-text)" }}>Early Cash &amp; Trading License:</strong> Buy a <strong style={{ color: "var(--ap-text)" }}>Trading License</strong> early so faction stations buy your hauled ore and show sector-wide price comparisons on your map. Pair with &ldquo;Easy&rdquo; contracts, bounties, and spacesuit salvage.</li>
            <li>• <strong style={{ color: "var(--ap-text)" }}>Beginner Mining Fix:</strong> If your mining lasers do not respond, turn off <strong style={{ color: "var(--ap-text)" }}>Travel Drive</strong> first.</li>
            <li>• <strong style={{ color: "var(--ap-text)" }}>Multi-Ship Automation &amp; Salvage (v1.0.3):</strong> Select multiple ships to Start/Stop Auto trade, Auto mining, or Auto recycle together in the Automation window, or select multiple Gleaners/Packrat Reclaimers and right-click a wreck to assign the nearest first with overflow to nearby wrecks.</li>
            <li>• <strong style={{ color: "var(--ap-text)" }}>Station Ship Safety &amp; Standing (v1.0.3):</strong> Set station ships to <strong style={{ color: "var(--ap-text)" }}>Careful</strong> (default, avoids sectors with combat in the last 10 mins) or <strong style={{ color: "var(--ap-text)" }}>Bold</strong> (ignores fights on the way, risk of destruction). Selling to faction stations raises standing up to <strong style={{ color: "var(--ap-text)" }}>+10</strong>, including automated ships.</li>
            <li>• <strong style={{ color: "var(--ap-text)" }}>Raw Deposit &amp; Dock Overhaul (v1.0.5):</strong> Extractors and gas collectors can only be built on a deposit in a sector you own (click a free deposit to lay out the station), and each extractor yields half as much as before. Factories supplied by miners have 2–4 Fighter Docks in new galaxies, and crowded stations add extra docks (yours ask first).</li>
            <li>• <strong style={{ color: "var(--ap-text)" }}>Station Module Removal (v1.0.6):</strong> Any station module can be removed together with everything attached to it, and finished modules refund most of their materials.</li>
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
        <Link className="underline underline-offset-2" href="/pirates-smugglers-scanner">Pirates, smugglers &amp; scanner</Link>
        <Link className="underline underline-offset-2" href="/brain-ai-companions">BRAIN &amp; Voice AI</Link>
        <Link className="underline underline-offset-2" href="/enlist-admiral">Enlist mode</Link>
        <Link className="underline underline-offset-2" href="/factions-ships">Factions & ships</Link>
      </nav>

      <GuideFaq questions={JSON_LD.mainEntity} />
    </div>
  );
}
