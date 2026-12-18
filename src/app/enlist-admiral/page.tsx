import { GuideContext } from "@/components/GuideContext";
import { GuideFaq } from "@/components/GuideFaq";
import { pageMetadata } from "@/lib/page-metadata";
import Link from "next/link";
import { Crown, ArrowRight } from "lucide-react";

export const metadata = pageMetadata("/enlist-admiral", {
  title: "Galaxy Unwritten Enlist Mode Guide: Recruit to Admiral Fleet Command",
  description:
    "How Enlist Mode works in Galaxy Unwritten (Developer Diary #05): start in a borrowed light fighter, earn promotions, issue tactical wingman orders, and unlock the Admiral Tab.",
});

const FAQS = [
  {
    q: "What is Enlist Mode in Galaxy Unwritten?",
    a: "Enlist Mode lets you sign up directly with a faction as a low-ranking recruit in a borrowed light fighter, earn promotions to larger warships, issue wingman tactical rules (like retreating at 50% hull), and eventually unlock the Admiral Tab to move whole fleets and declare wars.",
  },
  {
    q: "How do I find a ship as a Recruit?",
    a: "Select a sector on the map and use Find Ships. Recruits can fly ultralight and light fighters. Taking a faction mission can also match you with an eligible ship.",
  },
];

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function EnlistAdmiralPage() {
  const cardStyle: React.CSSProperties = { backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" };
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 space-y-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD).replace(/</g, "\\u003c") }} />
      <div className="space-y-2">
        <p className="text-xs font-semibold text-[#f59e0b]">Developer Diary #05 · Recruit to Admiral</p>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl" style={{ color: "var(--ap-text)" }}>
          Enlist Mode &amp; Admiral Fleet Command
        </h1>
      </div>

      <GuideContext path="/enlist-admiral" />

      <section className="rounded-[22px] border p-6 space-y-3" style={cardStyle}>
        <div className="flex items-center gap-2">
          <Crown className="h-5 w-5 text-[#f59e0b]" />
          <h2 className="text-base font-semibold" style={{ color: "var(--ap-text)" }}>Progression From Recruit to Admiral</h2>
        </div>
        <ol className="space-y-2 text-xs leading-relaxed list-decimal pl-4" style={{ color: "var(--ap-muted)" }}>
          <li><strong style={{ color: "var(--ap-text)" }}>Start as Recruit:</strong> Fly a borrowed faction light fighter without risking personal starting capital.</li>
          <li><strong style={{ color: "var(--ap-text)" }}>Earn Promotions:</strong> Complete faction missions to unlock heavier warship hulls and higher-tier weapons/modules.</li>
          <li><strong style={{ color: "var(--ap-text)" }}>Tactical Wingman Rules:</strong> Command squadmates with survival thresholds (such as pulling back at 50% hull or covering retreats).</li>
          <li><strong style={{ color: "var(--ap-text)" }}>Unlock the Admiral Tab:</strong> Direct entire fleets on the galactic map, negotiate alliances, declare wars, and coordinate sector defenses.</li>
        </ol>
      </section>

      <Link href="/factories-trading" className="inline-flex items-center gap-1.5 rounded-full bg-[#38bdf8] px-5 py-2.5 text-xs font-bold text-black hover:opacity-90">
        Modular Factories, Trading &amp; Boarding <ArrowRight className="h-3.5 w-3.5" />
      </Link>

      <nav aria-label="Related guides" className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
        <span className="font-semibold">Related guides</span>
        <Link className="underline underline-offset-2" href="/factions-ships">Factions & ships</Link>
        <Link className="underline underline-offset-2" href="/boarding-crew">Boarding &amp; crew</Link>
        <Link className="underline underline-offset-2" href="/roadmap-faq">Roadmap &amp; FAQ</Link>
        <Link className="underline underline-offset-2" href="/patch-notes">Release & diaries</Link>
      </nav>

      <GuideFaq questions={JSON_LD.mainEntity} />
    </div>
  );
}
