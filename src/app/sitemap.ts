import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_CONFIG.url.replace(/\/$/, "");
  // Update dates only when the page content or tool changes materially.
  return [
    { url: `${base}/`, lastModified: "2026-12-23", changeFrequency: "daily", priority: 1.0 },
    { url: `${base}/factions-ships`, lastModified: "2026-12-18", changeFrequency: "weekly", priority: 0.95 },
    { url: `${base}/enlist-admiral`, lastModified: "2026-12-18", changeFrequency: "weekly", priority: 0.95 },
    { url: `${base}/factories-trading`, lastModified: "2026-12-23", changeFrequency: "weekly", priority: 0.95 },
    { url: `${base}/gu-modder`, lastModified: "2026-12-20", changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/system-requirements`, lastModified: "2026-12-19", changeFrequency: "monthly", priority: 0.85 },
    { url: `${base}/patch-notes`, lastModified: "2026-12-23", changeFrequency: "daily", priority: 0.9 },
    { url: `${base}/pirates-smugglers-scanner`, lastModified: "2026-12-23", changeFrequency: "weekly", priority: 0.95 },
    { url: `${base}/multiplayer-coop`, lastModified: "2026-12-21", changeFrequency: "weekly", priority: 0.95 },
    { url: `${base}/brain-ai-companions`, lastModified: "2026-12-22", changeFrequency: "weekly", priority: 0.95 },
    { url: `${base}/roadmap-faq`, lastModified: "2026-12-18", changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/boarding-crew`, lastModified: "2026-12-18", changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/about`, lastModified: "2026-12-18", changeFrequency: "monthly", priority: 0.4 },
    { url: `${base}/privacy`, lastModified: "2026-12-17", changeFrequency: "monthly", priority: 0.3 },
    { url: `${base}/terms`, lastModified: "2026-12-17", changeFrequency: "monthly", priority: 0.3 },
    { url: `${base}/contact`, lastModified: "2026-12-17", changeFrequency: "monthly", priority: 0.3 },
  ];
}
