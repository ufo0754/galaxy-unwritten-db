import { pageMetadata } from "@/lib/page-metadata";
import { SITE_CONFIG } from "@/lib/site";

export const metadata = pageMetadata("/contact", {
  title: "Contact",
  description: `Contact ${SITE_CONFIG.name} for corrections, patch updates, or copyright requests.`,
});

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 space-y-4">
      <h1 className="text-2xl font-semibold" style={{ color: "var(--ap-text)" }}>Contact</h1>
      <p className="text-sm leading-relaxed" style={{ color: "var(--ap-muted)" }}>
        Spotted a new Early Access patch change or correction? Email us at{" "}
        <a href={`mailto:${SITE_CONFIG.email}`} className="underline" style={{ color: "var(--ap-text)" }}>
          {SITE_CONFIG.email}
        </a>
        .
      </p>
    </div>
  );
}
