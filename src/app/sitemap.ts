import type { MetadataRoute } from "next";
import { config } from "@/config";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/play", "/privacy-policy", "/terms", "/support", "/delete-data"].map((p) => ({
    url: `${config.siteUrl}${p}`,
    lastModified: new Date("2026-12-21"),
  }));
}
