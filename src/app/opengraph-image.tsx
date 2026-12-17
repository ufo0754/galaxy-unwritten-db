import { ImageResponse } from "next/og";
import { SITE_CONFIG } from "@/lib/site";

export const alt = "Defilade DB — independent game guides and community mods";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    <div style={{
      width: "100%", height: "100%", display: "flex", flexDirection: "column",
      padding: 76, color: "#f5f5f7", backgroundColor: "#09140f",
      justifyContent: "space-between", borderLeft: "20px solid #30d158",
    }}>
      <div style={{ display: "flex", alignItems: "center", color: "#63e68a", fontSize: 28, letterSpacing: 4 }}>
        INDEPENDENT GAME GUIDE
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ fontSize: 126, fontWeight: 700, letterSpacing: -5 }}>{SITE_CONFIG.name}</div>
        <div style={{ color: "#bdcec4", fontSize: 42 }}>Community mods · Controls · Patch notes</div>
      </div>
      <div style={{ display: "flex", alignItems: "center", fontSize: 28 }}>
        defiladedb.com
        <div style={{ display: "flex", marginLeft: 32, flexGrow: 1, height: 3, backgroundColor: "#265c39" }} />
        {[0, 1, 2, 3, 4].map(i => (
          <div key={i} style={{ width: 14, height: 34, marginLeft: 10, backgroundColor: "#30d158", transform: "skewX(-20deg)" }} />
        ))}
      </div>
    </div>,
    size
  );
}
