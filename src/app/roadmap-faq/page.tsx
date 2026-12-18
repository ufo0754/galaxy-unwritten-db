import { GuideFaq } from "@/components/GuideFaq";
import { pageMetadata } from "@/lib/page-metadata";
import Link from "next/link";
import { Map, Users, Calendar, ArrowRight } from "lucide-react";

export const metadata = pageMetadata("/roadmap-faq", {
  title:
    "Galaxy Unwritten Roadmap, Multiplayer / Co-op Status, Price & 2027 DLC FAQ",
  description:
    "Is Galaxy Unwritten multiplayer or co-op? Official Steam & Gamefound answers: strictly single-player sandbox, Dec 18 Early Access launch, planned 2027 DLCs (from March 2027), and Galaxy Forge / Command From Within stretch goals.",
});

const FAQS = [
  {
    q: "Does Galaxy Unwritten have multiplayer or online co-op?",
    a: "No. According to official Steam and Gamefound pages from Exopoint Initiative, Galaxy Unwritten is strictly a single-player offline space sandbox focused on solo piloting, AI fleet command, and modular factories.",
  },
  {
    q: "What is the Galaxy Unwritten Early Access roadmap and DLC plan?",
    a: "Galaxy Unwritten enters Steam Early Access on December 18, 2026 with continuous updates toward 1.0. Official supporter information maps out two post-launch DLC additions starting around March 2027, alongside long-term conceptual goals such as Galaxy Forge modding expansion and Command From Within ship bridges.",
  },
  {
    q: "What accessibility and control comfort features are listed on Steam?",
    a: "SteamDB lists Custom Volume Controls, Camera Comfort, and Playable without Timed Input under Galaxy Unwritten's accessibility tags.",
  },
];

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function RoadmapFaqPage() {
  const cardStyle: React.CSSProperties = { backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" };
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 space-y-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }} />
      <div className="space-y-2">
        <p className="text-xs font-semibold text-[#38bdf8]">Single-Player · Early Access · 2027 DLC Plan</p>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl" style={{ color: "var(--ap-text)" }}>
          Galaxy Unwritten Roadmap, Multiplayer &amp; Launch FAQ
        </h1>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <section className="rounded-[22px] border p-5 space-y-2.5" style={cardStyle}>
          <Users className="h-5 w-5 text-[#f43f5e]" />
          <h2 className="text-sm font-semibold" style={{ color: "var(--ap-text)" }}>Strictly Single-Player</h2>
          <p className="text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
            Designed from the ground up as a solo space sandbox—no online PvP or co-op. Command AI wingmen, traders, miners, and full faction fleets at your own pace.
          </p>
        </section>

        <section className="rounded-[22px] border p-5 space-y-2.5" style={cardStyle}>
          <Calendar className="h-5 w-5 text-[#30d158]" />
          <h2 className="text-sm font-semibold" style={{ color: "var(--ap-text)" }}>Early Access &amp; 2027 DLCs</h2>
          <p className="text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
            Launches Dec 18, 2026 on Steam Early Access. Baseline supporter tiers (€20.00 net on Gamefound) note two planned DLCs starting around March 2027.
          </p>
        </section>

        <section className="rounded-[22px] border p-5 space-y-2.5" style={cardStyle}>
          <Map className="h-5 w-5 text-[#a855f7]" />
          <h2 className="text-sm font-semibold" style={{ color: "var(--ap-text)" }}>Long-Term Milestones</h2>
          <p className="text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
            Community development goals include expanded modding (<em>Galaxy Forge</em>), individual ship cockpits/bridges (<em>Command From Within</em>), and expanded localization.
          </p>
        </section>
      </div>

      <div className="flex flex-wrap gap-3">
        <Link href="/boarding-crew" className="inline-flex items-center gap-1.5 rounded-full bg-[#38bdf8] px-5 py-2.5 text-xs font-bold text-black hover:opacity-90">
          Boarding, Crew &amp; Skyhooks Guide <ArrowRight className="h-3.5 w-3.5" />
        </Link>
        <Link href="/system-requirements" className="inline-flex items-center gap-1.5 rounded-full border px-5 py-2.5 text-xs font-semibold" style={{ borderColor: "var(--ap-border)", color: "var(--ap-text)" }}>
          PC Specs (16 GB RAM / 80 GB)
        </Link>
      </div>

      <GuideFaq questions={JSON_LD.mainEntity} />
    </div>
  );
}
