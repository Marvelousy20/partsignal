import type { MetadataRoute } from "next";
import { site } from "@/lib/config/site";

const routes = [
  "/",
  "/how-it-works",
  "/industries",
  "/suppliers",
  "/pricing",
  "/about",
  "/contact",
  "/privacy",
  "/terms",
  "/identify",
  "/requests",
  "/technicians",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((path) => ({
    url: new URL(path, site.url).toString(),
  }));
}
