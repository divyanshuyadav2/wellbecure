import type { MetadataRoute } from "next";
import { COMPANY } from "@/data/company";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${COMPANY.url}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${COMPANY.url}/products`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${COMPANY.url}/new-launches`, changeFrequency: "monthly", priority: 0.8 },
  ];
}
