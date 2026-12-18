import { GuideContext } from "@/components/GuideContext";
import { GuideFaq } from "@/components/GuideFaq";
import { pageMetadata } from "@/lib/page-metadata";
import Link from "next/link";
import { Crosshair, Users, ArrowUpCircle, ArrowRight } from "lucide-react";

export const metadata = pageMetadata("/boarding-crew", {
  title: "Galaxy Unwritten Ship Boarding, Prisoner Crew Recruitment & Skyhooks Guide",
  description:
    "How ship boarding and prisoner-to-captain recruitment work in Galaxy Unwritten (Developer Diary #06), overhead vs crew-eye combat views, spare crew reserves, and Planetary Skyhooks.",
});

const FAQS = [
  {
    q: "Can you recruit captured enemy crew in Galaxy Unwritten?",
    a: "Yes. Developer Diary #06 ('From Prisoner to Captain') demonstrates capturing an enemy Rhakhar corvette and receiving offers from defending crew members who want to switch sides—often a dramatic credit savings compared to hiring expensive veteran specialists outright.",
  },
  {
    q: "How do Planetary Skyhooks fit into Galaxy Unwritten's economy?",
    a: "Community wiki profiles note that alongside modular outposts and factories, planetary Skyhooks serve as orbital industrial infrastructure for harvesting planetary resources into your supply chains.",
  },
];

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function BoardingCrewPage() {
  const cardStyle: React.CSSProperties = { backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" };
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 space-y-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }} />
      <div className="space-y-2">
        <p className="text-xs font-semibold text-[#f43f5e]">Developer Diary #06 · Ship Capture · Orbital Industry</p>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl" style={{ color: "var(--ap-text)" }}>
          Boarding, Prisoner Crew &amp; Planetary Skyhooks
        </h1>
      </div>

      <GuideContext path="/boarding-crew" />

      <div className="grid gap-4 md:grid-cols-3">
        <section className="rounded-[22px] border p-5 space-y-2.5" style={cardStyle}>
          <Crosshair className="h-5 w-5 text-[#f43f5e]" />
          <h2 className="text-sm font-semibold" style={{ color: "var(--ap-text)" }}>Room-to-Room Boarding</h2>
          <p className="text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
            Disable target hulls instead of destroying them, launch boarding pods, and direct interior fights from overhead tactical view or crew-eye perspective using veterans and combat robots.
          </p>
        </section>

        <section className="rounded-[22px] border p-5 space-y-2.5" style={cardStyle}>
          <Users className="h-5 w-5 text-[#38bdf8]" />
          <h2 className="text-sm font-semibold" style={{ color: "var(--ap-text)" }}>Prisoner to Captain</h2>
          <p className="text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
            As shown in Dev Diary #06, top mercenaries can cost millions of credits—capturing enemy corvettes can yield defectors willing to join your crew for far less. Always bring spare crew to fly both hulls.
          </p>
        </section>

        <section className="rounded-[22px] border p-5 space-y-2.5" style={cardStyle}>
          <ArrowUpCircle className="h-5 w-5 text-[#30d158]" />
          <h2 className="text-sm font-semibold" style={{ color: "var(--ap-text)" }}>Planetary Skyhooks</h2>
          <p className="text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
            Scale past asteroid belts by pairing modular station factories with Planetary Skyhooks to pull bulk resources into your corporate logistics network.
          </p>
        </section>
      </div>

      <div className="flex flex-wrap gap-3">
        <Link href="/factories-trading" className="inline-flex items-center gap-1.5 rounded-full bg-[#38bdf8] px-5 py-2.5 text-xs font-bold text-black hover:opacity-90">
          Factories &amp; Trading License Guide <ArrowRight className="h-3.5 w-3.5" />
        </Link>
        <Link href="/multiplayer-coop" className="inline-flex items-center gap-1.5 rounded-full border px-5 py-2.5 text-xs font-semibold" style={{ borderColor: "var(--ap-border)", color: "var(--ap-text)" }}>
          Multiplayer &amp; Co-op Guide
        </Link>
        <Link href="/roadmap-faq" className="inline-flex items-center gap-1.5 rounded-full border px-5 py-2.5 text-xs font-semibold" style={{ borderColor: "var(--ap-border)", color: "var(--ap-text)" }}>
          Roadmap, Multiplayer &amp; 2027 DLC FAQ
        </Link>
      </div>

      <GuideFaq questions={JSON_LD.mainEntity} />
    </div>
  );
}
