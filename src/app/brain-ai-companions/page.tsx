import { GuideContext } from "@/components/GuideContext";
import { GuideFaq } from "@/components/GuideFaq";
import { pageMetadata } from "@/lib/page-metadata";
import Link from "next/link";
import { Bot, Mic, Layers, ShieldCheck, ArrowRight } from "lucide-react";

export const metadata = pageMetadata("/brain-ai-companions", {
  title: "Galaxy Unwritten BRAIN & Voice AI Companions Guide (v1.0.4 MCP Setup & Fleet Automation)",
  description:
    "How to set up Galaxy Unwritten BRAIN and Voice MCP AI companions (invitation code, up to 8 companions, Helper/Company/Faction CEO permissions) plus v1.0.3 multi-ship Gleaner & Packrat Reclaimer salvage automation.",
});

const FAQS = [
  {
    q: "How do you enable BRAIN and Voice AI companions in Galaxy Unwritten?",
    a: "Per the official Dec 21, 2026 BRAIN and Voice announcement, copy the in-game invitation code and paste it into a compatible MCP AI assistant (such as Claude). You can then configure up to 8 AI companions with personalities, voice replies, and adjustable autonomy.",
  },
  {
    q: "What permission tiers can you give an AI companion?",
    a: "You control how much freedom each companion gets: immediate Helper, running your Company, or acting as a Faction CEO once you own an outpost. With BRAIN enabled, companions watch over you, speak up proactively, collect floating containers, and fly missions with their own ships without overriding your manual helm control.",
  },
  {
    q: "What did Patch v1.0.4 change for AI companions?",
    a: "Released Dec 21, 2026, v1.0.4 enabled AI companions to collect floating containers and dispatch their ships to pick up loot, respond faster with a visible thinking indicator, and speak proactively with BRAIN enabled.",
  },
  {
    q: "How does v1.0.3 multi-ship salvage automation work for Gleaners and Packrat Reclaimers?",
    a: "Select multiple salvage ships (such as Gleaners or Packrat Reclaimers) and right-click a wreck to issue one combined order. The nearest ships fill available slots around the primary wreck first, and overflow ships automatically route to nearby wrecks. Selecting multiple ships also opens a unified window for Auto Trade, Auto Mining, and Auto Recycle.",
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

const TIERS = [
  {
    tier: "Helper",
    scope: "Immediate wingman / radio support",
    autonomy: "Answers questions, collects floating containers, and assists nearby tasks while you fly.",
  },
  {
    tier: "Company",
    scope: "Fleet & commercial operations",
    autonomy: "Sends ships for loot, coordinates trade/salvage logistics, and handles routine orders.",
  },
  {
    tier: "Faction CEO",
    scope: "Requires owning an outpost",
    autonomy: "Broader strategic oversight over faction ships and logistics—never overrides your manual helm.",
  },
];

export default function BrainAiCompanionsPage() {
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
        <p className="text-xs font-semibold text-[#a855f7]">
          Experimental Feature · Dec 21, 2026 · v1.0.3 – v1.0.4
        </p>
        <h1
          className="text-3xl font-semibold tracking-tight sm:text-4xl"
          style={{ color: "var(--ap-text)" }}
        >
          Galaxy Unwritten AI Companions: BRAIN &amp; Voice Guide
        </h1>
      </div>

      <GuideContext path="/brain-ai-companions" />

      <div className="grid gap-4 md:grid-cols-2">
        <section className="rounded-[22px] border p-6 space-y-2.5" style={cardStyle}>
          <div className="flex items-center gap-2">
            <Bot className="h-5 w-5 text-[#a855f7]" />
            <h2 className="text-base font-semibold" style={{ color: "var(--ap-text)" }}>
              MCP Invitation-Code Setup (Up to 8 Companions)
            </h2>
          </div>
          <ol className="space-y-1.5 text-xs leading-relaxed list-decimal list-inside" style={{ color: "var(--ap-muted)" }}>
            <li>Open the AI companion panel inside Galaxy Unwritten and copy the in-game invitation code.</li>
            <li>Paste the code into a compatible MCP AI assistant (such as Claude).</li>
            <li>Assign up to 8 companions distinct personalities, voices, and permission tiers.</li>
            <li>Toggle <strong style={{ color: "var(--ap-text)" }}>BRAIN</strong> on if you want companions to act proactively, speak unasked, and fly missions with their own ships.</li>
          </ol>
        </section>

        <section className="rounded-[22px] border p-6 space-y-2.5" style={cardStyle}>
          <div className="flex items-center gap-2">
            <Mic className="h-5 w-5 text-[#38bdf8]" />
            <h2 className="text-base font-semibold" style={{ color: "var(--ap-text)" }}>
              What v1.0.4 Added (Dec 21, 2026)
            </h2>
          </div>
          <ul className="space-y-1.5 text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
            <li>• <strong style={{ color: "var(--ap-text)" }}>Autonomous Loot Pickup:</strong> AI companions collect floating containers and dispatch their ships to retrieve loot.</li>
            <li>• <strong style={{ color: "var(--ap-text)" }}>Faster Thinking Feedback:</strong> Companions answer sooner and show when they are processing a reply.</li>
            <li>• <strong style={{ color: "var(--ap-text)" }}>Full Voice Output:</strong> Companions speak full replies aloud in their own voices via microphone/radio integration.</li>
            <li>• <strong style={{ color: "var(--ap-text)" }}>Manual Control Protected:</strong> BRAIN handles logistics and fleet orders without overriding your manual helm.</li>
          </ul>
        </section>
      </div>

      {/* Permission Tiers Table */}
      <section className="rounded-[22px] border p-6 space-y-4" style={cardStyle}>
        <div className="flex items-center gap-2">
          <ShieldCheck className="h-5 w-5 text-[#30d158]" />
          <h2 className="text-base font-semibold" style={{ color: "var(--ap-text)" }}>
            AI Companion Permission Tiers
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[320px] border-collapse text-left text-xs">
            <thead>
              <tr style={{ borderBottom: "1px solid var(--ap-border)" }}>
                <th className="py-2 pr-4 font-semibold" style={{ color: "var(--ap-text)" }}>Tier</th>
                <th className="py-2 pr-4 font-semibold" style={{ color: "var(--ap-text)" }}>Scope / Unlock</th>
                <th className="py-2 font-semibold" style={{ color: "var(--ap-text)" }}>Autonomous Behavior</th>
              </tr>
            </thead>
            <tbody>
              {TIERS.map((row) => (
                <tr key={row.tier} style={{ borderBottom: "1px solid var(--ap-border)" }}>
                  <td className="py-2 pr-4 font-medium" style={{ color: "var(--ap-text)" }}>{row.tier}</td>
                  <td className="py-2 pr-4" style={{ color: "var(--ap-muted)" }}>{row.scope}</td>
                  <td className="py-2" style={{ color: "var(--ap-muted)" }}>{row.autonomy}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Multi-Ship Salvage & Bulk Automation (v1.0.3) */}
      <section className="rounded-[22px] border p-6 space-y-3" style={cardStyle}>
        <div className="flex items-center gap-2">
          <Layers className="h-5 w-5 text-[#f59e0b]" />
          <h2 className="text-base font-semibold" style={{ color: "var(--ap-text)" }}>
            v1.0.3 Multi-Ship Salvage &amp; Bulk Fleet Automation
          </h2>
        </div>
        <p className="text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
          Even without external AI companions enabled, Patch{" "}
          <a
            href="https://store.steampowered.com/news/app/5489350/view/204514440888976477"
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
            style={{ color: "var(--ap-text)" }}
          >
            v1.0.3 (Dec 20, 2026)
          </a>{" "}
          streamlined multi-ship commands: select several <strong style={{ color: "var(--ap-text)" }}>Gleaners</strong> or{" "}
          <strong style={{ color: "var(--ap-text)" }}>Packrat Reclaimers</strong>, right-click a wreck, and the game assigns the nearest ships to fill that wreck first while routing overflow ships to nearby wrecks. Selecting multiple ships also opens one unified Automation window to start or stop <strong>Auto Trade</strong>, <strong>Auto Mining</strong>, or <strong>Auto Recycle</strong> across the whole group.
        </p>
        <p className="text-[11px]" style={{ color: "var(--ap-muted)" }}>
          Sources:{" "}
          <a
            href="https://store.steampowered.com/news/app/5489350/view/204514440888976560"
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
          >
            BRAIN and Voice announcement
          </a>{" "}
          ·{" "}
          <a
            href="https://store.steampowered.com/news/app/5489350/view/204514440888976558"
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
          >
            Patch v1.0.4 notes
          </a>{" "}
          ·{" "}
          <a
            href="https://store.steampowered.com/news/app/5489350/view/204514440888976477"
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
          >
            Patch v1.0.3 notes
          </a>
        </p>
      </section>

      <div className="flex flex-wrap gap-3">
        <Link
          href="/multiplayer-coop"
          className="inline-flex items-center gap-1.5 rounded-full bg-[#38bdf8] px-5 py-2.5 text-xs font-bold text-black hover:opacity-90"
        >
          Co-Galaxy &amp; Onslaught Multiplayer <ArrowRight className="h-3.5 w-3.5" />
        </Link>
        <Link
          href="/factories-trading"
          className="inline-flex items-center gap-1.5 rounded-full border px-5 py-2.5 text-xs font-semibold"
          style={{ borderColor: "var(--ap-border)", color: "var(--ap-text)" }}
        >
          Factories, Trading &amp; Automation
        </Link>
      </div>

      <GuideFaq questions={JSON_LD.mainEntity} />
    </div>
  );
}
