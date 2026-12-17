import { GuideFaq } from "@/components/GuideFaq";
import { pageMetadata } from "@/lib/page-metadata";
import { ExternalLink } from "lucide-react";

export const metadata = pageMetadata("/patch-notes", {
  title: "Galaxy Unwritten Patch Notes & Early Access Launch (Dec 18, 2026)",
  description:
    "Track Galaxy Unwritten (Steam App 5489350) December 18, 2026 Early Access launch updates and official Developer Diaries #04–#07 with direct Steam News & SteamDB links.",
});

const FAQS = [
  {
    q: "Where do official Galaxy Unwritten Early Access patches download?",
    a: "All official Early Access updates from Exopoint Initiative download automatically through the Steam client. Use the official Steam News and SteamDB links below to verify patch numbers.",
  },
];

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

const DIARIES = [
  { date: "Dec 18, 2026", title: "Steam Early Access Launch", note: "Scheduled Early Access release on Steam PC (App ID 5489350)." },
  { date: "Dec 17, 2026", title: "Developer Diary #07 — From 3D Model to First Flight", note: "Showcased GU Modder visual 3D ship importing and flight setup." },
  { date: "Dec 16, 2026", title: "Developer Diary #06 — From Prisoner to Captain", note: "Detailed boarding, progression, and ship capture mechanics." },
  { date: "Dec 16, 2026", title: "Developer Diary #05 — From Recruit to Admiral", note: "Covered Enlist Mode promotions, wingman orders, and the Admiral Tab." },
  { date: "Dec 15, 2026", title: "Developer Diary #04 — Choose Your Path", note: "Introduced the opening sandbox careers (Freelancer, Miner, Trader, Pirate)." },
];

export default function PatchNotesPage() {
  const cardStyle: React.CSSProperties = { backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" };
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 space-y-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }} />
      <div className="space-y-2">
        <p className="text-xs font-semibold text-[#f43f5e]">Steam App ID 5489350 · Exopoint Initiative</p>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl" style={{ color: "var(--ap-text)" }}>
          Galaxy Unwritten Patch Notes &amp; Dev Diaries
        </h1>
      </div>

      <section className="space-y-3">
        {DIARIES.map((d) => (
          <article key={d.title} className="rounded-[22px] border p-5 space-y-1.5" style={cardStyle}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-sm font-semibold sm:text-base" style={{ color: "var(--ap-text)" }}>{d.title}</h2>
              <span className="text-xs" style={{ color: "var(--ap-muted)" }}>{d.date}</span>
            </div>
            <p className="text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>{d.note}</p>
          </article>
        ))}
      </section>

      <div className="flex flex-wrap gap-3">
        <a href="https://store.steampowered.com/news/app/5489350" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-semibold" style={{ borderColor: "var(--ap-border)", color: "var(--ap-text)" }}>
          Official Steam News <ExternalLink className="h-3.5 w-3.5" />
        </a>
        <a href="https://steamdb.info/app/5489350/patchnotes/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-semibold" style={{ borderColor: "var(--ap-border)", color: "var(--ap-text)" }}>
          SteamDB Patch History <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>

      <GuideFaq questions={JSON_LD.mainEntity} />
    </div>
  );
}
