"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

type WindowWithGtag = Window & {
  gtag?: (...args: unknown[]) => void;
};

type EventParams = Record<string, string | number | boolean>;

function sendEvent(eventName: string, params: EventParams) {
  try {
    const w = window as WindowWithGtag;
    if (typeof w.gtag === "function") {
      w.gtag("event", eventName, params);
    }
  } catch {
    // Ignore analytics errors so user interactions never break.
  }
}

function truncate(value: string, maxLen: number): string {
  const normalized = value.replace(/\s+/g, " ").trim();
  if (!normalized) return "";
  return normalized.length > maxLen ? normalized.slice(0, maxLen) : normalized;
}

function getCleanLabel(el: Element): string {
  const track = el.getAttribute("data-track");
  if (track) return truncate(track, 60);

  const aria = el.getAttribute("aria-label");
  if (aria) return truncate(aria, 60);

  const title = el.getAttribute("title");
  if (title) return truncate(title, 60);

  if (el instanceof HTMLInputElement || el instanceof HTMLSelectElement) {
    const id = el.getAttribute("id");
    if (id) {
      const labelEl = document.querySelector(`label[for="${CSS.escape(id)}"]`);
      const labelText = labelEl?.textContent;
      if (labelText) return truncate(labelText, 60);
    }
    const name = el.getAttribute("name");
    if (name) return truncate(name, 60);
    if (id) return truncate(id, 60);
    return truncate(el.type || el.tagName.toLowerCase(), 60);
  }

  const text = el.textContent;
  if (text) {
    const cleaned = truncate(text, 60);
    if (cleaned) return cleaned;
  }

  const name = el.getAttribute("name");
  if (name) return truncate(name, 60);

  const id = el.getAttribute("id");
  if (id) return truncate(id, 60);

  return el.tagName.toLowerCase();
}

function getSection(el: Element): string {
  if (el.closest("header")) return "header";
  if (el.closest("footer")) return "footer";
  if (el.closest("nav")) return "nav";
  if (el.closest("main")) return "main";
  return "body";
}

function getScrollPct(): number {
  const doc = document.documentElement;
  const scrollTop = window.scrollY || doc.scrollTop || 0;
  const maxScroll = Math.max(doc.scrollHeight - window.innerHeight, 0);
  if (maxScroll <= 0) return 100;
  const pct = Math.round(((scrollTop + window.innerHeight) / doc.scrollHeight) * 100);
  return Math.max(0, Math.min(100, pct));
}

function getInputElementType(el: Element): string {
  if (el instanceof HTMLSelectElement) return "select";
  if (el instanceof HTMLInputElement) {
    const t = (el.type || "").toLowerCase();
    if (t === "checkbox") return "checkbox";
    if (t === "range") return "range";
    return "input";
  }
  return "button";
}

export function AnalyticsEvents() {
  const pathname = usePathname() || "/";
  const currentPathRef = useRef<string>(pathname);
  const enterTimeRef = useRef<number>(0);
  const maxScrollRef = useRef<number>(0);
  const interactionsRef = useRef<number>(0);
  const lastActionRef = useRef<string>("none");
  const flushedRef = useRef<boolean>(false);

  const flushPageExit = (path: string) => {
    if (flushedRef.current) return;
    if (!enterTimeRef.current) return;
    const elapsedSec = Math.round((Date.now() - enterTimeRef.current) / 1000);
    if (elapsedSec < 1) return;
    flushedRef.current = true;
    sendEvent("page_exit_summary", {
      page_path: path,
      time_spent_sec: elapsedSec,
      max_scroll_pct: maxScrollRef.current,
      interactions_count: interactionsRef.current,
      last_action: lastActionRef.current,
      transport_type: "beacon",
    });
  };

  useEffect(() => {
    const prevPath = currentPathRef.current;
    if (prevPath !== pathname) {
      flushPageExit(prevPath);
      currentPathRef.current = pathname;
      enterTimeRef.current = Date.now();
      maxScrollRef.current = getScrollPct();
      interactionsRef.current = 0;
      lastActionRef.current = "none";
      flushedRef.current = false;
    } else {
      maxScrollRef.current = Math.max(maxScrollRef.current, getScrollPct());
    }
  }, [pathname]);

  useEffect(() => {
    enterTimeRef.current = Date.now();
    maxScrollRef.current = getScrollPct();

    const handleScroll = () => {
      const pct = getScrollPct();
      if (pct > maxScrollRef.current) {
        maxScrollRef.current = pct;
      }
    };

    const handleClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;

      const anchor = target.closest("a");
      if (anchor instanceof HTMLAnchorElement) {
        const rawHref = anchor.getAttribute("href");
        if (!rawHref || rawHref.startsWith("#") || rawHref.startsWith("mailto:") || rawHref.startsWith("tel:")) {
          return;
        }
        let parsed: URL;
        try {
          parsed = new URL(anchor.href, window.location.origin);
        } catch {
          return;
        }
        if (parsed.protocol !== "http:" && parsed.protocol !== "https:") return;

        const section = getSection(anchor);
        const linkText = getCleanLabel(anchor);
        const pagePath = currentPathRef.current;

        if (parsed.hostname !== window.location.hostname) {
          interactionsRef.current += 1;
          lastActionRef.current = truncate(`outbound:${parsed.hostname}`, 60);
          sendEvent("outbound_click", {
            page_path: pagePath,
            link_domain: parsed.hostname,
            link_url: parsed.href.slice(0, 160),
            link_text: linkText,
            section,
          });
          return;
        }

        const targetPath = parsed.pathname || "/";
        if (targetPath !== pagePath) {
          interactionsRef.current += 1;
          lastActionRef.current = truncate(`nav:${targetPath}`, 60);
          sendEvent("internal_nav_click", {
            page_path: pagePath,
            target_path: targetPath,
            link_text: linkText,
            section,
          });
          return;
        }
      }

      const button = target.closest("main button");
      if (button) {
        const label = getCleanLabel(button);
        interactionsRef.current += 1;
        lastActionRef.current = truncate(`button:${label}`, 60);
        sendEvent("tool_interaction", {
          page_path: currentPathRef.current,
          element_type: "button",
          element_label: label,
          section: getSection(button),
        });
      }
    };

    const handleChange = (event: Event) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      if (!target.closest("main")) return;
      if (!(target instanceof HTMLInputElement || target instanceof HTMLSelectElement)) return;

      const elementType = getInputElementType(target);
      const label = getCleanLabel(target);
      interactionsRef.current += 1;
      lastActionRef.current = truncate(`${elementType}:${label}`, 60);
      sendEvent("tool_interaction", {
        page_path: currentPathRef.current,
        element_type: elementType,
        element_label: label,
        section: getSection(target),
      });
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === "hidden") {
        flushPageExit(currentPathRef.current);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    document.addEventListener("click", handleClick);
    document.addEventListener("change", handleChange);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("click", handleClick);
      document.removeEventListener("change", handleChange);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  return null;
}
