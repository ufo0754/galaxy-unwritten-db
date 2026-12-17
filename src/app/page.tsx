import { GuideContext } from "@/components/GuideContext";
import Link from "next/link";
import { Shield, Crown, Factory, Boxes, Monitor, Wrench } from "lucide-react";
import { CareerPlanner } from "@/components/CareerPlanner";
import { GuideFaq } from "@/components/GuideFaq";
import { SITE_CONFIG } from "@/lib/site";

const HOME_FAQS = [
  {
    q: "When does Galaxy Unwritten launch on Steam?",
    a: "Galaxy Unwritten (developed by Exopoint Initiative, Steam App ID 5489350) is scheduled to launch into Steam Early Access on December 18, 2026 for Windows PC.",
  },
  {
    q: "Which starting role is best for beginners in Galaxy Unwritten?",
    a: "Freelancer (starting in the Wayfarer medium multirole fighter) is the most flexible beginner role, letting you try mission contracts, light cargo, and spacesuit salvage before specializing into trading, mining, factories, or fleet command.",
  },
  {
    q: "Does Galaxy Unwritten support mods?",
    a: "Yes. It includes a built-in visual modding editor called GU Modder that lets players import .glb 3D ship models, map engines/turrets, generate damage zones, and tweak station modules or factions without deep coding.",
  },
  {
    q: "Which Galaxy Unwritten starts give me my own ship?",
    a: "Trader starts with a light freighter, Miner with a mining ship, Freelancer with a multirole fighter and Pirate with a heavy fighter. Enlisted pilots use ships from their faction instead.",
  },
];

const HOME_FAQ_ENTITY = HOME_FAQS.map((f) => ({
  "@type": "Question",
  name: f.q,
  acceptedAnswer: { "@type": "Answer", text: f.a },
}));

const JSON_LD = [
  {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "@id": SITE_CONFIG.url + "/#tool",
    isPartOf: { "@id": SITE_CONFIG.url + "/#website" },
    publisher: { "@id": SITE_CONFIG.url + "/#organization" },
    name: SITE_CONFIG.fullName,
    url: SITE_CONFIG.url,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Any (Web Browser)",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    description: SITE_CONFIG.description,
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: HOME_FAQ_ENTITY,
  },
];

const ICON_TILES = [
  { href: "/factions-ships", icon: Shield, color: "#38bdf8", label: "Factions", badge: "5+4" },
  { href: "/enlist-admiral", icon: Crown, color: "#f59e0b", label: "Enlist", badge: "Fleet" },
  { href: "/factories-trading", icon: Factory, color: "#30d158", label: "Factories", badge: "Trade" },
  { href: "/gu-modder", icon: Boxes, color: "#a855f7", label: "Modder", badge: ".glb" },
  { href: "/system-requirements", icon: Monitor, color: "#6366f1", label: "PC Specs", badge: "80 GB" },
  { href: "/patch-notes", icon: Wrench, color: "#f43f5e", label: "Patches", badge: "EA" },
];

export default function HomePage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12 space-y-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD).replace(/</g, "\\u003c") }} />

      {/* Icon-First Minimal Hero */}
      <section className="space-y-3 text-center">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-5xl" style={{ color: "var(--ap-text)" }}>
          Galaxy Unwritten DB.
        </h1>
        <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-semibold" style={{ color: "var(--ap-muted)" }}>
          <span className="rounded-full border px-3 py-1" style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}>🚀 5 Careers</span>
          <span className="rounded-full border px-3 py-1" style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}>🛡️ 5 Human Factions</span>
          <span className="rounded-full border px-3 py-1" style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}>🏭 Factories</span>
          <span className="rounded-full border px-3 py-1" style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}>🧩 GU Modder</span>
        </div>
      </section>

      {/* Clean 6-Tile Universal Icon Launcher */}
      <section aria-label="Galaxy Unwritten Guides" className="grid grid-cols-3 gap-2.5 sm:grid-cols-6">
        {ICON_TILES.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className="group flex flex-col items-center justify-center gap-2 rounded-[22px] border p-3.5 text-center transition-all hover:scale-[1.02]"
              style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}
            >
              <span
                className="flex h-11 w-11 items-center justify-center rounded-2xl border transition-transform group-hover:-translate-y-0.5"
                style={{ backgroundColor: "var(--ap-recessed)", borderColor: "var(--ap-border)", color: item.color }}
              >
                <Icon className="h-5 w-5" />
              </span>
              <span className="text-xs font-semibold" style={{ color: "var(--ap-text)" }}>{item.label}</span>
              <span className="rounded-full px-2 py-0.5 text-[10px] font-semibold" style={{ backgroundColor: "var(--ap-recessed)", color: "var(--ap-muted)" }}>
                {item.badge}
              </span>
            </Link>
          );
        })}
      </section>

      <CareerPlanner />

      <GuideContext path="/" />

      <GuideFaq questions={HOME_FAQ_ENTITY} />
    </div>
  );
}
