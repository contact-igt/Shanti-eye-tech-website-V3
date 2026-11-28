import type { MetadataRoute } from "next";

const BASE_URL = "https://www.shantieyetech.com";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/error"],
    },
    sitemap: `${BASE_URL}/sitemap.xml`,
  };
}
