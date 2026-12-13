import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

// Required for `output: "export"`.
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        // Service-worker fallback page: nothing to index.
        // Analytics dashboard: private stats, marked noindex in its layout.
        // Cloudflare's internal paths (including email obfuscation) are not
        // pages on this site and should not be crawled.
        disallow: ["/offline", "/analytics", "/cdn-cgi/"],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
