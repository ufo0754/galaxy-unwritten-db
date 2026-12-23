"use client";

import { trackGoal } from "./AnalyticsEvents";

import { useEffect, useState } from "react";
import { Compass, Shield } from "lucide-react";

const ROLES = [
  {
    id: "freelancer",
    label: "Freelancer",
    ship: "Wayfarer (Medium Multirole Fighter)",
    focus: "Most flexible beginner start—space for mission contracts, light cargo, and spacesuit salvage.",
    steps: [
      "Filter mission boards for 'Easy' contracts to build safe starting credits.",
      "Salvage wreck fields in your spacesuit for early equipment upgrades.",
      "Buy a faction Trading License before scaling into your first trade/mining wingman.",
    ],
  },
  {
    id: "miner",
    label: "Miner",
    ship: "Dedicated Mining Ship",
    focus: "Immediate asteroid harvesting, mineral yield tracking, and industrial supply chains.",
    steps: [
      "Harvest nearby asteroid belts and sell raw ore to high-demand stations.",
      "Unlock a Trading License to spot station ore shortages directly on the sector map.",
      "Reinvest profits into AI mining ships and modular refining station modules.",
    ],
  },
  {
    id: "trader",
    label: "Trader",
    ship: "Light Freighter",
    focus: "Station price-sheet arbitrage, shortage runs, and automated freight logistics.",
    steps: [
      "Prioritize a faction Trading License immediately to compare prices at that faction’s stations.",
      "Assign escort fighters before running high-value cargo through contested lanes.",
      "Link modular station factories to supply your own trade routes.",
    ],
  },
  {
    id: "pirate",
    label: "Pirate",
    ship: "Heavy Fighter",
    focus: "High-risk combat, ship disabling, and boarding-pod captures.",
    steps: [
      "Pick isolated targets and disable engines/shields rather than destroying valuable hulls.",
      "Bring enough spare crew and combat robots before launching boarding pods so you can fly both ships home.",
      "Keep a friendly black-market or neutral sector ready for repairs and fencing.",
    ],
  },
  {
    id: "enlist",
    label: "Enlist Mode",
    ship: "Faction ultralight or light fighter",
    focus: "Start as a faction recruit, earn promotions, command wingmen, and unlock the Admiral Tab.",
    steps: [
      "Fly faction assignments to climb ranks and unlock larger warship classes.",
      "Use tactical wingman orders (such as pulling back at 50% hull) to preserve squadrons.",
      "Reach Admiral rank to move entire fleets, declare wars, and defend sectors.",
    ],
  },
];

const FACTIONS = [
  { id: "orion", name: "Orion", style: "Logistics & Freight Security (Notable ship: Camel freighter)" },
  { id: "helion", name: "Helion", style: "High-Speed Intercept Tactics (Notable ship: Flarestrike)" },
  {
    id: "meridian",
    name: "Meridian",
    style: "Heavy Shielding & Infrastructure (Notable ships: Seedwright, Greenmantle)",
  },
  { id: "caldera", name: "Caldera", style: "Heavy Industrial Armor Plating (Mining & Heavy Warships)" },
  { id: "varda", name: "Varda", style: "Massive Military Scale (Notable ship: Imperator dreadnought)" },
];

export function CareerPlanner() {
  const [roleId, setRoleId] = useState("freelancer");
  const [factionId, setFactionId] = useState("orion");

  const role = ROLES.find((r) => r.id === roleId) ?? ROLES[0];
  const faction = FACTIONS.find((f) => f.id === factionId) ?? FACTIONS[0];

  const [done, setDone] = useState<string[]>([]);
  const [local, setLocal] = useState(true);
  const [share, setShare] = useState("");
  const [goal, setGoal] = useState("Explore");
  const [risk, setRisk] = useState(false);
  const [team, setTeam] = useState(false);
  const route = role.id + "/" + faction.id + "/";
  const count = role.steps.filter((step) => done.includes(route + step)).length;
  const suggestion = team
    ? "enlist"
    : goal === "Industry"
      ? "miner"
      : goal === "Trade"
        ? "trader"
        : risk
          ? "pirate"
          : "freelancer";
  useEffect(() => {
    const query = new URLSearchParams(location.search);
    const r = ROLES.find((x) => x.id === query.get("role"));
    const f = FACTIONS.find((x) => x.id === query.get("faction"));
    if (r) setRoleId(r.id);
    if (f) setFactionId(f.id);
    try {
      const list = JSON.parse(localStorage.getItem("gu_routes_v1") || "[]");
      if (Array.isArray(list)) setDone(list.filter((x) => typeof x === "string"));
    } catch {
      setLocal(false);
    }
  }, []);
  function toggle(key: string) {
    const next = done.includes(key) ? done.filter((x) => x !== key) : [...done, key];
    if (!done.includes(key)) trackGoal("career_step_completed");
    setDone(next);
    try {
      localStorage.setItem("gu_routes_v1", JSON.stringify(next));
    } catch {
      setLocal(false);
    }
  }
  const path = "/?role=" + role.id + "&faction=" + faction.id + "#planner";

  return (
    <section
      id="planner"
      className="rounded-[28px] border p-6 sm:p-8 space-y-6"
      style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}
    >
      <div className="readout">
        <div>
          Ship<b>{role.ship.split(" (")[0]}</b>
        </div>
        <div>
          Faction<b>{faction.name}</b>
        </div>
        <div>
          Steps
          <b>
            {count} / {role.steps.length}
          </b>
        </div>
      </div>
      <div className="bench">
        <details>
          <summary>Find a starting career</summary>
          <div className="pairs">
            <label>
              Focus
              <select value={goal} data-track="career_focus" onChange={(e) => setGoal(e.target.value)}>
                {["Explore", "Industry", "Trade"].map((x) => (
                  <option key={x}>{x}</option>
                ))}
              </select>
            </label>
            <label>
              Exploration risk
              <select value={risk ? "yes" : "no"} data-track="risk" onChange={(e) => setRisk(e.target.value === "yes")}>
                <option value="no">Low</option>
                <option value="yes">High</option>
              </select>
            </label>
            <label>
              Priority
              <select value={team ? "yes" : "no"} data-track="priority" onChange={(e) => setTeam(e.target.value === "yes")}>
                <option value="no">Independent</option>
                <option value="yes">Military service</option>
              </select>
            </label>
          </div>
          <button type="button" data-track="try_career" onClick={() => setRoleId(suggestion)}>
            Try {ROLES.find((r) => r.id === suggestion)?.label}
          </button>
        </details>
        <button
          type="button"
          data-track="copy_route" onClick={async () => {
            try {
              await navigator.clipboard.writeText(location.origin + path);
              setShare(path);
            } catch {
              setShare("manual");
            }
          }}
        >
          Copy route link
        </button>
        <small aria-live="polite">
          {share === path
            ? "Link copied"
            : local
              ? "Progress stays on this device"
              : "Storage unavailable · session only"}
        </small>
        {share === "manual" && (
          <input
            aria-label="Route link"
            readOnly
            value={location.origin + path}
            onFocus={(e) => e.target.select()}
          />
        )}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Compass className="h-5 w-5 text-[#38bdf8]" />
          <h2 className="text-base font-semibold sm:text-lg" style={{ color: "var(--ap-text)" }}>
            Starting Career &amp; Faction Planner
          </h2>
        </div>
        <span className="text-[11px] font-medium" style={{ color: "var(--ap-muted)" }}>
          Community route suggestions
        </span>
      </div>

      {/* Role Selector (2-row responsive wrap on 320px) */}
      <div className="space-y-2">
        <p
          className="text-[11px] font-semibold uppercase tracking-wider"
          style={{ color: "var(--ap-muted)" }}
        >
          1. Choose Opening Career
        </p>
        <div className="grid grid-cols-2 gap-1.5 sm:flex sm:flex-wrap">
          {ROLES.map((r) => {
            const active = r.id === roleId;
            return (
              <button
                key={r.id}
                type="button"
                data-track="career" onClick={() => setRoleId(r.id)}
                className="rounded-xl border px-3 py-2 text-xs font-semibold transition"
                style={{
                  backgroundColor: active ? "#38bdf8" : "var(--ap-recessed)",
                  borderColor: active ? "#38bdf8" : "var(--ap-border)",
                  color: active ? "#000000" : "var(--ap-text)",
                }}
              >
                {r.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Faction Selector */}
      <div className="space-y-2">
        <p
          className="text-[11px] font-semibold uppercase tracking-wider"
          style={{ color: "var(--ap-muted)" }}
        >
          2. Choose Human Faction Alignment
        </p>
        <div className="grid grid-cols-2 gap-1.5 sm:flex sm:flex-wrap">
          {FACTIONS.map((f) => {
            const active = f.id === factionId;
            return (
              <button
                key={f.id}
                type="button"
                data-track="faction" onClick={() => setFactionId(f.id)}
                className="rounded-xl border px-3 py-2 text-xs font-semibold transition"
                style={{
                  backgroundColor: active ? "#30d158" : "var(--ap-recessed)",
                  borderColor: active ? "#30d158" : "var(--ap-border)",
                  color: active ? "#000000" : "var(--ap-text)",
                }}
              >
                {f.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Output Plan */}
      <div
        className="rounded-2xl border p-5 space-y-3"
        style={{ backgroundColor: "var(--ap-recessed)", borderColor: "var(--ap-border)" }}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm font-semibold" style={{ color: "var(--ap-text)" }}>
            Starting Ship: <span className="text-[#38bdf8]">{role.ship}</span>
          </p>
          <span
            className="inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold"
            style={{ borderColor: "var(--ap-border)", color: "#30d158" }}
          >
            <Shield className="h-3 w-3" /> {faction.name}
          </span>
        </div>
        <p className="text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
          <strong style={{ color: "var(--ap-text)" }}>Role Focus:</strong> {role.focus}
        </p>
        <p className="text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
          <strong style={{ color: "var(--ap-text)" }}>Faction Doctrine:</strong> {faction.style}
        </p>
        <ol
          className="space-y-1.5 text-xs leading-relaxed list-decimal pl-4 pt-1"
          style={{ color: "var(--ap-muted)" }}
        >
          {role.steps.map((s) => (
            <li key={s}>
              <label className="flex cursor-pointer items-start gap-2 py-2">
                <input
                  type="checkbox"
                  checked={done.includes(route + s)}
                  data-track="route_step" onChange={() => toggle(route + s)}
                />
                {s}
              </label>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
