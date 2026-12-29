"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const TAGS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"] as const;
const KEY = "visit";

type Visit = { visit: string; referrer: string } & Partial<Record<(typeof TAGS)[number], string>>;

/** Where this visit came from. Read once per tab, so a later résumé click keeps its source. */
function currentVisit(): Visit {
  const saved = sessionStorage.getItem(KEY);
  if (saved) return JSON.parse(saved);
  const query = new URLSearchParams(location.search);
  const host = document.referrer ? new URL(document.referrer).hostname : "";
  const visit: Visit = { visit: crypto.randomUUID(), referrer: host === location.hostname ? "" : host };
  for (const tag of TAGS) {
    const value = query.get(tag);
    if (value) visit[tag] = value;
  }
  sessionStorage.setItem(KEY, JSON.stringify(visit));
  return visit;
}

function send(event: string, path: string) {
  try {
    navigator.sendBeacon("/api/visit", JSON.stringify({ ...currentVisit(), event, path }));
  } catch {
    // Storage or beacons can be blocked. The page works the same without the count.
  }
}

function clicked(href: string) {
  if (href.startsWith("mailto:")) return "email";
  if (href.endsWith("_Resume.pdf")) return "resume";
  if (href.includes("linkedin.com/in/")) return "linkedin";
}

/** Counts page views and clicks on the contact links. Sets no cookies and stores no names or IP addresses. */
export default function VisitCounter() {
  const path = usePathname();

  useEffect(() => send("view", path), [path]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = e.target instanceof Element ? e.target.closest("a") : null;
      const event = link && clicked(link.href);
      if (event) send(event, location.pathname);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
