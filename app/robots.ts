import type { MetadataRoute } from "next";
import { getSiteMetadataBase } from "@/data/portfolio";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = getSiteMetadataBase().toString().replace(/\/$/, "");
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
