import { ImageResponse } from "next/og";
import { SITE_CONFIG } from "@/lib/site";

export const alt = "Galaxy Unwritten DB — Career Planner, Factions, Factories & GU Modder Wiki";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    <div style={{
      width: "100%", height: "100%", display: "flex", flexDirection: "column",
      padding: 76, color: "#f5f5f7", backgroundColor: "#08101c",
      justifyContent: "space-between", borderLeft: "20px solid #38bdf8",
    }}>
      <div style={{ display: "flex", alignItems: "center", color: "#7dd3fc", fontSize: 28, letterSpacing: 4 }}>
        INDEPENDENT GAME GUIDE · STEAM APP 5489350
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ fontSize: 96, fontWeight: 700, letterSpacing: -3 }}>{SITE_CONFIG.name}</div>
        <div style={{ color: "#cbd5e1", fontSize: 40 }}>Careers · Factions · Factories · GU Modder</div>
      </div>
      <div style={{ display: "flex", alignItems: "center", fontSize: 28 }}>
        galaxyunwrittendb.com
        <div style={{ display: "flex", marginLeft: 32, flexGrow: 1, height: 3, backgroundColor: "#0c4a6e" }} />
        {[0, 1, 2, 3, 4].map(i => (
          <div key={i} style={{ width: 14, height: 34, marginLeft: 10, backgroundColor: "#38bdf8", transform: "skewX(-20deg)" }} />
        ))}
      </div>
    </div>,
    size
  );
}
