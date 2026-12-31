import type { MetadataRoute } from "next";
import { answers } from "@/lib/answers";
import { audiences, services } from "@/lib/content";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/services",
    ...services.map((s) => `/services/${s.slug}`),
    ...audiences.map((a) => `/for/${a.slug}`),
    "/care-plans",
    "/pricing",
    "/how-it-works",
    "/plan",
    "/roadmap",
    "/answers",
    ...answers.map((a) => `/answers/${a.slug}`),
    "/work",
    "/case-study",
    "/reviews",
    "/about",
  ];
  return paths.map((p) => ({ url: `https://jehanzaib007.com${p}`, lastModified: new Date() }));
}
