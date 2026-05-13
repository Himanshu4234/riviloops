import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/profile/"],
      },
      {
        userAgent: ["GPTBot", "ChatGPT-User", "Anthropic-ai", "Claude-Web", "PerplexityBot"],
        allow: ["/", "/llms.txt"],
      }
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
