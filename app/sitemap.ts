import { MetadataRoute } from "next";
import { createClient } from "@supabase/supabase-js";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

  // Initialize Supabase admin client for fetching all data
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );

  // Base routes
  const routes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1,
    },
    {
      url: `${baseUrl}/category/all`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.9,
    },
  ];

  // Fetch all products
  const { data: products } = await supabase.from("products").select("id, category, updated_at");

  if (products) {
    // Extract unique categories
    const categories = Array.from(new Set(products.map((p) => p.category).filter(Boolean)));
    
    // Add Category pages to sitemap
    categories.forEach((category) => {
      routes.push({
        url: `${baseUrl}/category/${category}`,
        lastModified: new Date(),
        changeFrequency: "weekly",
        priority: 0.8,
      });
    });

    // Add individual Product pages to sitemap
    products.forEach((product) => {
      routes.push({
        url: `${baseUrl}/product/${product.id}`,
        lastModified: new Date(product.updated_at || new Date()),
        changeFrequency: "weekly",
        priority: 0.7,
      });
    });
  }

  return routes;
}
