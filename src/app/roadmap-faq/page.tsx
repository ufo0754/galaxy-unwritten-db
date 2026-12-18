import { GuideContext } from "@/components/GuideContext";
import { GuideFaq } from "@/components/GuideFaq";
import { pageMetadata } from "@/lib/page-metadata";
import Link from "next/link";
import { Map, Users, Calendar, ArrowRight } from "lucide-react";

export const metadata = pageMetadata("/roadmap-faq", {
  title:
    "Galaxy Unwritten Roadmap, Multiplayer / Co-op Status, Price & 2027 DLC FAQ",
  description:
    "Is Galaxy Unwritten multiplayer or co-op? Official Developer Diary #08 (Dec 18, 2026) & Gamefound answers: launches with single-player plus two beta multiplayer modes (4P Co-Galaxy & 16P Onslaught), DLC #1 planned for March 2027 (DLC #2 TBA), and stretch goals.",
});

const FAQS = [
  {
    q: "Does Galaxy Unwritten have multiplayer or online co-op?",
    a: "Yes. In Developer Diary #08 (Dec 18, 2026), Exopoint Initiative revealed that Galaxy Unwritten launches into Early Access with two beta multiplayer modes alongside single-player: Co-Galaxy (up to 4 players in one shared sandbox with AI takeover for offline players) and Onslaught (solo or up to 16 players co-op vs NPCs), both with mod support.",
  },
  {
    q: "What is the Galaxy Unwritten Early Access roadmap and DLC plan?",
    a: "Galaxy Unwritten is scheduled for Steam Early Access on December 18, 2026 with ongoing updates toward 1.0. Official Gamefound supporter milestones plan the first DLC for March 2027, with the second DLC's release timing to be announced separately, alongside long-term goals like Galaxy Forge modding and Command From Within ship bridges.",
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD).replace(/</g, "\\u003c") }} />
      <div className="space-y-2">
        <p className="text-xs font-semibold text-[#38bdf8]">Single-Player + Beta Co-op · Early Access · 2027 DLC Plan</p>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl" style={{ color: "var(--ap-text)" }}>
          Galaxy Unwritten Roadmap, Multiplayer &amp; Launch FAQ
        </h1>
      </div>

      <GuideContext path="/roadmap-faq" />

      <div className="grid gap-4 md:grid-cols-3">
        <section className="rounded-[22px] border p-5 space-y-2.5" style={cardStyle}>
          <Users className="h-5 w-5 text-[#38bdf8]" />
          <h2 className="text-sm font-semibold" style={{ color: "var(--ap-text)" }}>Solo + 2 Beta Multiplayer Modes</h2>
          <p className="text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
            Play solo or join the two launch beta modes revealed in{" "}
            <a href="https://store.steampowered.com/news/app/5489350/view/204514440888975834" target="_blank" rel="noopener noreferrer" className="underline">
              Dev Diary #08
            </a>
            : <strong>Co-Galaxy</strong> (up to 4 players) and <strong>Onslaught</strong> (up to 16 players vs NPCs), plus experimental MCP AI companions.
          </p>
        </section>

        <section className="rounded-[22px] border p-5 space-y-2.5" style={cardStyle}>
          <Calendar className="h-5 w-5 text-[#30d158]" />
          <h2 className="text-sm font-semibold" style={{ color: "var(--ap-text)" }}>Early Access &amp; 2027 DLCs</h2>
          <p className="text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
            Scheduled for Dec 18, 2026 on Steam Early Access. Official Gamefound milestones plan <strong>DLC #1 for March 2027</strong>, with <strong>DLC #2 timing to be announced separately</strong>.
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
        <Link href="/multiplayer-coop" className="inline-flex items-center gap-1.5 rounded-full bg-[#38bdf8] px-5 py-2.5 text-xs font-bold text-black hover:opacity-90">
          Multiplayer, Co-Galaxy &amp; Onslaught Guide <ArrowRight className="h-3.5 w-3.5" />
        </Link>
        <Link href="/boarding-crew" className="inline-flex items-center gap-1.5 rounded-full border px-5 py-2.5 text-xs font-semibold" style={{ borderColor: "var(--ap-border)", color: "var(--ap-text)" }}>
          Boarding, Crew &amp; Skyhooks Guide
        </Link>
        <Link href="/system-requirements" className="inline-flex items-center gap-1.5 rounded-full border px-5 py-2.5 text-xs font-semibold" style={{ borderColor: "var(--ap-border)", color: "var(--ap-text)" }}>
          PC Specs (16 GB RAM / 80 GB)
        </Link>
      </div>

      <GuideFaq questions={JSON_LD.mainEntity} />
    </div>
  );
}
