import type { MetadataRoute } from "next";
import { SITE } from "@/lib/constants";

/**
 * Sitemap (Phase 6).
 *
 * Served at /sitemap.xml. Submit it in Search Console at launch, after the
 * production domain is verified AND the `robots: { index: false }` block has
 * been removed from src/app/layout.tsx — submitting while the site is still
 * noindex just tells Google about pages it has been told to ignore.
 *
 * URLs are absolute and built from SITE.url, so this starts producing correct
 * output the moment the real domain replaces the placeholder there.
 */
const ROUTES: { path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] }[] = [
  { path: "/", priority: 1.0, changeFrequency: "weekly" },
  { path: "/about", priority: 0.8, changeFrequency: "monthly" },
  { path: "/residential", priority: 0.9, changeFrequency: "weekly" },
  { path: "/commercial", priority: 0.9, changeFrequency: "weekly" },
  { path: "/land", priority: 0.9, changeFrequency: "weekly" },
  { path: "/investment", priority: 0.9, changeFrequency: "weekly" },
  { path: "/tools", priority: 0.6, changeFrequency: "monthly" },
  { path: "/chat", priority: 0.5, changeFrequency: "monthly" },
  { path: "/contact", priority: 0.8, changeFrequency: "monthly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return ROUTES.map(({ path, priority, changeFrequency }) => ({
    url: new URL(path, SITE.url).toString(),
    lastModified,
    changeFrequency,
    priority,
  }));
}
