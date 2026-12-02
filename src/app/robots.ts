import type { MetadataRoute } from "next";

const siteUrl = "https://personalscheduleapp.vercel.app";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // Private routes expose noindex metadata. Do not block them here,
      // otherwise crawlers cannot read the noindex directive.
      disallow: ["/api/"],
    },
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}
