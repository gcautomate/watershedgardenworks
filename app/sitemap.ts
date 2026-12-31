import type { MetadataRoute } from "next";

const BASE = "https://watershedgardenworks.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/nursery", "/farm", "/our-story", "/services", "/availability", "/resources", "/contact"];
  return routes.map(r => ({
    url: BASE + r,
    lastModified: new Date(),
    changeFrequency: r === "/availability" ? "weekly" : "monthly",
    priority: r === "" ? 1 : r === "/availability" ? 0.9 : 0.8,
  }));
}
