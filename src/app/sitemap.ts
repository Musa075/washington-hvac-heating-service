import type { MetadataRoute } from "next";
import { BUSINESS_INFO } from "@/lib/schema";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = BUSINESS_INFO.url;

  const routes = [
    "",
    "/about",
    "/services",
    "/services/heating-repair",
    "/services/furnace-installation",
    "/services/ac-repair",
    "/services/ac-installation",
    "/services/hvac-maintenance",
    "/services/emergency-hvac",
    "/service-areas",
    "/service-areas/orting",
    "/service-areas/puyallup",
    "/service-areas/bonney-lake",
    "/service-areas/graham",
    "/service-areas/sumner",
    "/service-areas/south-hill",
    "/reviews",
    "/contact",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: route === "" ? 1.0 : route.includes("/services/") || route.includes("/service-areas/") ? 0.8 : 0.5,
  }));
}
