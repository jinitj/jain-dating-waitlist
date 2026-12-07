"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { rememberSource, track } from "@/lib/track";

// Counts an anonymous page view and clicks on any "Apply" button, so /admin can show where visitors drop off.
export default function Tracker() {
  const path = usePathname();
  useEffect(() => {
    if (path.startsWith("/admin")) return;
    const q = new URLSearchParams(window.location.search);
    rememberSource(q.get("utm_source") || q.get("src") || (q.get("ref") ? "referral" : null) || externalReferrer());
    track("view", undefined, path);
  }, [path]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest?.("a");
      if (a && a.getAttribute("href")?.endsWith("#join")) track("cta", undefined, a.dataset.cta || "apply");
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  return null;
}

// Instagram's in-app browser and Google set a referrer; name the site so "direct" isn't the only answer.
function externalReferrer(): string | null {
  try {
    if (!document.referrer) return null;
    const host = new URL(document.referrer).hostname.replace(/^www\./, "");
    if (host === window.location.hostname.replace(/^www\./, "")) return null;
    if (host.includes("instagram")) return "instagram";
    if (host.includes("google")) return "google";
    if (host.includes("whatsapp") || host === "wa.me") return "whatsapp";
    if (host.includes("facebook")) return "facebook";
    return host.slice(0, 40);
  } catch {
    return null;
  }
}
