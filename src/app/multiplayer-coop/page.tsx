import { GuideContext } from "@/components/GuideContext";
import { GuideFaq } from "@/components/GuideFaq";
import { pageMetadata } from "@/lib/page-metadata";
import Link from "next/link";
import { Users, Shield, Bot, Wrench, ArrowRight } from "lucide-react";

export const metadata = pageMetadata("/multiplayer-coop", {
  title:
    "Galaxy Unwritten Multiplayer & Co-op Guide: Co-Galaxy (4P), Onslaught (16P) & MCP AI Companions",
  description:
    "Official Galaxy Unwritten multiplayer modes announced in Developer Diary #08 (Dec 18, 2026): Co-Galaxy (up to 4 players shared sandbox + AI ship takeover), Onslaught (up to 16 players co-op vs NPCs), multiplayer mods, and experimental MCP AI companions with voice commands.",
});

const FAQS = [
  {
    q: "Does Galaxy Unwritten have multiplayer or online co-op?",
    a: "Yes. In Developer Diary #08 (Dec 18, 2026), Exopoint Initiative announced that Galaxy Unwritten launches into Early Access with two beta multiplayer modes: Co-Galaxy (up to 4 players sharing one sandbox) and Onslaught (solo or up to 16 players co-op against NPCs).",
  },
  {
    q: "How many players can play Co-Galaxy and Onslaught?",
    a: "Co-Galaxy supports up to 4 players in the same shared sandbox galaxy. Onslaught supports solo play or a squad of up to 16 players fighting escalating NPC missions across the map.",
  },
  {
    q: "What happens when a friend logs off in Co-Galaxy?",
    a: "Per Developer Diary #08, the host can assign an AI to take charge of the offline player's ships while the remaining players keep playing, with configurable freedom ranging from defending ships to full fleet command.",
  },
  {
    q: "How do MCP AI companions and multiplayer mods work?",
    a: "Both Co-Galaxy and Onslaught support mods—closed Onslaught servers can customize ships, enemies, maps, mission types, and progression. In single-player or as a Co-Galaxy host, you can also invite experimental AI pilots by pasting invitations into an MCP-compatible AI assistant through the game's built-in MCP server and issuing voice commands.",
  },
];

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function MultiplayerCoopPage() {
  const cardStyle: React.CSSProperties = {
    backgroundColor: "var(--ap-surface)",
    borderColor: "var(--ap-border)",
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 space-y-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(JSON_LD).replace(/</g, "\\u003c"),
        }}
      />

      <div className="space-y-2">
        <p className="text-xs font-semibold text-[#38bdf8]">
          Developer Diary #08 · Launch Beta Modes · Experimental AI
        </p>
        <h1
          className="text-3xl font-semibold tracking-tight sm:text-4xl"
          style={{ color: "var(--ap-text)" }}
        >
          Galaxy Unwritten Multiplayer, Co-Galaxy (4P) &amp; Onslaught (16P)
        </h1>
      </div>

      <GuideContext path="/multiplayer-coop" />

      <aside
        className="rounded-2xl border p-4 text-xs leading-relaxed"
        style={{
          backgroundColor: "var(--ap-recessed)",
          borderColor: "var(--ap-border)",
          color: "var(--ap-muted)",
        }}
      >
        <strong style={{ color: "var(--ap-text)" }}>Pre-Launch Beta Note:</strong>{" "}
        The details below are sourced directly from Exopoint Initiative&apos;s official{" "}
        <a
          href="https://store.steampowered.com/news/app/5489350/view/204514440888975834"
          target="_blank"
          rel="noopener noreferrer"
          className="underline"
          style={{ color: "var(--ap-text)" }}
        >
          Developer Diary #08 (Dec 18, 2026)
        </a>
        . Both multiplayer modes ship in <strong>Beta</strong> and AI companion features are marked <strong>Experimental</strong>—check live Steam availability on the store page once Early Access unlocks.
      </aside>

      <div className="grid gap-4 md:grid-cols-2">
        <section className="rounded-[22px] border p-5 space-y-2.5" style={cardStyle}>
          <Users className="h-5 w-5 text-[#38bdf8]" />
          <h2 className="text-sm font-semibold" style={{ color: "var(--ap-text)" }}>
            Co-Galaxy (Up to 4 Players · Beta)
          </h2>
          <p className="text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
            Share one sandbox galaxy with up to 4 players—mine asteroids, launch companies, salvage wrecks independently, or fly in formation for joint missions. If a teammate logs off early, the host can hand their ships to an AI with adjustable autonomy (defend only up to full fleet command).
          </p>
        </section>

        <section className="rounded-[22px] border p-5 space-y-2.5" style={cardStyle}>
          <Shield className="h-5 w-5 text-[#f43f5e]" />
          <h2 className="text-sm font-semibold" style={{ color: "var(--ap-text)" }}>
            Onslaught (Solo or Up to 16 Players · Beta)
          </h2>
          <p className="text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
            Fly solo or squad up with up to 16 players against NPC forces. Pick from 3 missions each round—traveling deeper across the map escalates combat difficulty. Spend credits on ships and modules, and earn XP to unlock passive skills.
          </p>
        </section>

        <section className="rounded-[22px] border p-5 space-y-2.5" style={cardStyle}>
          <Bot className="h-5 w-5 text-[#a855f7]" />
          <h2 className="text-sm font-semibold" style={{ color: "var(--ap-text)" }}>
            AI Companions via Built-in MCP Server &amp; Voice (Experimental)
          </h2>
          <p className="text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
            In single-player or as a Co-Galaxy host, copy invitations into a compatible AI assistant connected through Galaxy Unwritten&apos;s built-in MCP server, assign pilot roles and ships, and issue voice commands (e.g., return to outpost, scout nearby enemies, or follow your ship).
          </p>
        </section>

        <section className="rounded-[22px] border p-5 space-y-2.5" style={cardStyle}>
          <Wrench className="h-5 w-5 text-[#30d158]" />
          <h2 className="text-sm font-semibold" style={{ color: "var(--ap-text)" }}>
            Multiplayer Mod Support
          </h2>
          <p className="text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
            Both Co-Galaxy and Onslaught support mods. On a closed Onslaught server, hosts can customize ships, enemies, maps, mission types, and player progression alongside{" "}
            <Link href="/gu-modder" className="underline" style={{ color: "var(--ap-text)" }}>
              GU Modder
            </Link>{" "}
            assets.
          </p>
        </section>
      </div>

      <div className="flex flex-wrap gap-3">
        <Link
          href="/roadmap-faq"
          className="inline-flex items-center gap-1.5 rounded-full bg-[#38bdf8] px-5 py-2.5 text-xs font-bold text-black hover:opacity-90"
        >
          Roadmap &amp; 2027 DLC FAQ <ArrowRight className="h-3.5 w-3.5" />
        </Link>
        <Link
          href="/patch-notes"
          className="inline-flex items-center gap-1.5 rounded-full border px-5 py-2.5 text-xs font-semibold"
          style={{ borderColor: "var(--ap-border)", color: "var(--ap-text)" }}
        >
          All 8 Official Dev Diaries
        </Link>
        <Link
          href="/gu-modder"
          className="inline-flex items-center gap-1.5 rounded-full border px-5 py-2.5 text-xs font-semibold"
          style={{ borderColor: "var(--ap-border)", color: "var(--ap-text)" }}
        >
          GU Modder &amp; MCP ModKit
        </Link>
      </div>

      <GuideFaq questions={JSON_LD.mainEntity} />
    </div>
  );
}
