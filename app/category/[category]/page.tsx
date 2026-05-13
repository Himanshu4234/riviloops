import { supabase } from "@/lib/supabase";
import Navbar from "@/components/Navbar";
import ProductCard from "@/components/ProductCard";
import type { Metadata } from "next";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  const isAll = category === "all";
  const categoryTitle = isAll ? "All Products" : category.charAt(0).toUpperCase() + category.slice(1);

  return {
    title: `${categoryTitle} | RiviLoops`,
    description: `Shop the best handmade ${categoryTitle.toLowerCase()} crochet products online at RiviLoops.`,
    keywords: [category, "handmade", "crochet", "buy online"],
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const isAll = category === "all";

  // Build the query
  let query = supabase.from("products").select("*");
  if (!isAll) {
    query = query.eq("category", category);
  }

  const { data: products, error } = await query;

  if (error) {
    console.error("Error fetching category products:", error);
  }

  const displayProducts = products && products.length > 0 ? products : [];
  const categoryTitle = isAll ? "All Products" : category.charAt(0).toUpperCase() + category.slice(1);

  return (
    <main>
      <Navbar />

      <section className="max-w-7xl mx-auto px-6 py-16">
        <h1 className="text-4xl font-bold text-center mb-4">
          {categoryTitle}
        </h1>
        <p className="text-center text-gray-500 mb-16">
          Browse our collection of beautiful {isAll ? "handmade items" : categoryTitle.toLowerCase()}
        </p>

        {displayProducts.length === 0 ? (
          <div className="text-center py-20 bg-gray-50 rounded-3xl">
            <p className="text-xl text-gray-500">No products found in this category.</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-3 gap-8">
            {displayProducts.map((product) => (
              <ProductCard
                key={product.id}
                id={product.id}
                title={product.name}
                price={`₹${product.price}`}
                image={product.image_url}
              />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
