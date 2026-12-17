import { pageMetadata } from "@/lib/page-metadata";
import { SITE_CONFIG } from "@/lib/site";

export const metadata = pageMetadata("/terms", {
  title: "Terms of Use",
  description: `Terms of Use for ${SITE_CONFIG.name}.`,
});

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 space-y-4">
      <h1 className="text-2xl font-semibold" style={{ color: "var(--ap-text)" }}>Terms of Use</h1>
      <p className="text-sm leading-relaxed" style={{ color: "var(--ap-muted)" }}>
        {SITE_CONFIG.name} is provided &ldquo;as is&rdquo; for informational purposes. Game names, trademarks, and assets belong to their respective owners. We never host copyrighted game files or unofficial downloads.
      </p>
    </div>
  );
}
