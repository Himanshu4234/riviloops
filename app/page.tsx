import Navbar from "@/components/Navbar";
import { supabase } from "@/lib/supabase";
import AnimatedHomeContent from "@/components/AnimatedHomeContent";

export default async function HomePage() {
  // Fetch products from Supabase, newest first
  const { data: products, error } = await supabase
    .from("products")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error fetching products:", error);
  }

  // Fallback to empty array if no products are found or error occurs
  const displayProducts = products && products.length > 0 ? products : [];
  
  // Extract unique categories
  const categories = Array.from(new Set(displayProducts.map((p) => p.category).filter(Boolean)));

  return (
    <main>
      <Navbar />
      <AnimatedHomeContent products={displayProducts} categories={categories} />
    </main>
  );
}