import { MetadataRoute } from "next";
import { siteConfig, services, courseTypes } from "@/data/site";
import { universities } from "@/data/universities";
import { cityPages } from "@/data/cities";
import { guides } from "@/data/guides";
import { languagePages } from "@/data/languages";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.domain;
  const now = new Date();

  const entries: {
    path: string;
    priority: number;
    changeFrequency: "weekly" | "monthly";
  }[] = [
    { path: "", priority: 1, changeFrequency: "weekly" },
    { path: "/apply-to-university", priority: 0.95, changeFrequency: "weekly" },
    { path: "/help", priority: 0.95, changeFrequency: "weekly" },
    { path: "/help/how-to-apply-to-university", priority: 0.95, changeFrequency: "weekly" },
    { path: "/facts", priority: 0.8, changeFrequency: "monthly" },
    { path: "/about", priority: 0.9, changeFrequency: "monthly" },
    { path: "/services", priority: 0.85, changeFrequency: "monthly" },
    { path: "/courses", priority: 0.85, changeFrequency: "weekly" },
    { path: "/apply", priority: 0.8, changeFrequency: "monthly" },
    { path: "/book", priority: 0.8, changeFrequency: "monthly" },
    { path: "/study-without-qualifications", priority: 0.85, changeFrequency: "monthly" },
    { path: "/privacy-policy", priority: 0.3, changeFrequency: "monthly" },
    ...guides
      .filter((guide) => guide.slug !== "how-to-apply-to-university")
      .map((guide) => ({
        path: `/help/${guide.slug}`,
        priority: 0.85,
        changeFrequency: "monthly" as const,
      })),
    ...cityPages.map((city) => ({
      path: `/university-application/${city.slug}`,
      priority: 0.8,
      changeFrequency: "monthly" as const,
    })),
    ...languagePages.map((language) => ({
      path: `/apply-to-university/${language.code}`,
      priority: 0.7,
      changeFrequency: "monthly" as const,
    })),
    ...services.map((s) => ({
      path: s.href,
      priority: 0.75,
      changeFrequency: "monthly" as const,
    })),
    ...courseTypes.map((c) => ({
      path: c.href,
      priority: 0.8,
      changeFrequency: "weekly" as const,
    })),
    ...universities.map((u) => ({
      path: `/courses/${u.slug}`,
      priority: 0.7,
      changeFrequency: "monthly" as const,
    })),
  ];

  return entries.map(({ path, priority, changeFrequency }) => ({
    url: `${base}${path}`,
    lastModified: now,
    changeFrequency,
    priority,
  }));
}
