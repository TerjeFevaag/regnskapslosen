import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";
import { SERVICES } from "@/lib/services";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE.url}`, changeFrequency: "weekly", priority: 1.0 },
    { url: `${SITE.url}/tjenester`, changeFrequency: "monthly", priority: 0.9 },
    ...SERVICES.map((s) => ({
      url: `${SITE.url}/tjenester/${s.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    { url: `${SITE.url}/tripletex`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE.url}/om-oss`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE.url}/kontakt`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE.url}/personvern`, changeFrequency: "yearly", priority: 0.3 },
  ];
}
