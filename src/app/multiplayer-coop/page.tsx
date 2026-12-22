import { GuideContext } from "@/components/GuideContext";
import { GuideFaq } from "@/components/GuideFaq";
import { pageMetadata } from "@/lib/page-metadata";
import Link from "next/link";
import { Users, Shield, Bot, Wrench, ArrowRight } from "lucide-react";

export const metadata = pageMetadata("/multiplayer-coop", {
  title:
    "Galaxy Unwritten Multiplayer & Co-op Guide: Co-Galaxy (4P), Onslaught (16P) & BRAIN and Voice AI Companions",
  description:
    "Official Galaxy Unwritten multiplayer modes: Co-Galaxy (4P shared sandbox + v1.0.4 co-op fixes), Onslaught (16P co-op vs NPCs), multiplayer mods, and BRAIN and Voice MCP AI companions (invitation code, permission tiers, voice & autonomous logistics).",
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
    q: "How do BRAIN and Voice MCP AI companions work?",
    a: "Copy the invitation code from the game and paste it into a compatible MCP AI assistant (such as Claude). You can assign permission tiers ranging from an immediate helper to running your company, or acting as a faction CEO once you own an outpost. Companions speak proactively with voice options, gather floating containers, send ships for loot, and manage fleet/logistics without overriding your manual helm control.",
  },
  {
    q: "What did Patch v1.0.4 fix for Co-Galaxy multiplayer?",
    a: "Patch v1.0.4 (Dec 21, 2026) resolved several Co-Galaxy guest issues: guests pay once for hired tugs, guest salvage lasers track the cursor smoothly, landing pad guide lights display properly for guests, and host sector visibility stays separate. It also added the Turtle fleet formation, preserved paid missiles on dock-rearmed ships, and let independent solo ships bypass jump-gate queues via travel drive.",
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
          Developer Diary #08 · v1.0.4 Co-Galaxy Fixes · BRAIN &amp; Voice AI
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
        <strong style={{ color: "var(--ap-text)" }}>Official Beta &amp; Patch Note:</strong>{" "}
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
        ,{" "}
        <a
          href="https://store.steampowered.com/news/app/5489350/view/204514440888976560"
          target="_blank"
          rel="noopener noreferrer"
          className="underline"
          style={{ color: "var(--ap-text)" }}
        >
          BRAIN and Voice (Dec 21, 2026)
        </a>
        , and{" "}
        <a
          href="https://store.steampowered.com/news/app/5489350/view/204514440888976558"
          target="_blank"
          rel="noopener noreferrer"
          className="underline"
          style={{ color: "var(--ap-text)" }}
        >
          Patch v1.0.4 (Dec 21, 2026)
        </a>
        . Both multiplayer modes ship in <strong>Beta</strong> and AI companion features continue to evolve during Early Access.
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
          <p className="text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
            <strong style={{ color: "var(--ap-text)" }}>v1.0.4 Co-Galaxy Guest Fixes:</strong>{" "}
            Per{" "}
            <a
              href="https://store.steampowered.com/news/app/5489350/view/204514440888976558"
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
              style={{ color: "var(--ap-text)" }}
            >
              Patch v1.0.4 (Dec 21, 2026)
            </a>
            , guests now pay only once for hired tugs, guest salvage lasers track the cursor smoothly, landing pad guide lights display properly for guests, and host sector visibility remains separate. The patch also introduces the fleet <strong>Turtle</strong> formation, keeps paid missiles on dock-rearmed ships, and lets independent solo ships bypass jump-gate queues via travel drive.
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
            BRAIN &amp; Voice MCP AI Companions
          </h2>
          <p className="text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
            Detailed in{" "}
            <a
              href="https://store.steampowered.com/news/app/5489350/view/204514440888976560"
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
              style={{ color: "var(--ap-text)" }}
            >
              BRAIN and Voice (Dec 21, 2026)
            </a>
            , setup uses an in-game invitation code: copy the invitation code from Galaxy Unwritten and paste it into a compatible MCP AI assistant (for example, Claude).
          </p>
          <p className="text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
            <strong style={{ color: "var(--ap-text)" }}>Permission Tiers &amp; Autonomy:</strong>{" "}
            Assign access from an immediate helper to running your company, or acting as a faction CEO once you own an outpost. Companions speak proactively with voice options, gather floating containers, send ships for loot, and manage fleet and logistics without overriding your manual helm control.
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
        <Link
          href="/brain-ai-companions"
          className="inline-flex items-center gap-1.5 rounded-full border px-5 py-2.5 text-xs font-semibold"
          style={{ borderColor: "var(--ap-border)", color: "var(--ap-text)" }}
        >
          BRAIN &amp; Voice AI Guide
        </Link>
      </div>

      <GuideFaq questions={JSON_LD.mainEntity} />
    </div>
  );
}
