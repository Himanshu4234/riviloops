import { supabase } from "@/lib/supabase";
import Navbar from "@/components/Navbar";
import ProductCard from "@/components/ProductCard";

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const query = q || "";

  // Perform case-insensitive search on name or description
  const { data: products, error } = await supabase
    .from("products")
    .select("*")
    .or(`name.ilike.%${query}%,description.ilike.%${query}%`);

  if (error) {
    console.error("Search error", error);
  }

  const results = products || [];

  return (
    <main className="min-h-screen bg-slate-50 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-pink-300/20 rounded-full blur-[120px] pointer-events-none"></div>
      
      <Navbar />

      <section className="max-w-7xl mx-auto px-6 py-16 relative z-10">
        <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-2">
          Search Results
        </h1>
        <p className="text-gray-500 mb-12 text-lg">
          {results.length} {results.length === 1 ? "result" : "results"} found for <span className="font-bold text-pink-500">"{query}"</span>
        </p>

        {results.length === 0 ? (
          <div className="bg-white/80 backdrop-blur-xl p-16 rounded-[2rem] text-center border border-white shadow-xl">
            <div className="text-6xl mb-6">🔍</div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">No products found</h2>
            <p className="text-gray-500">Try searching for something else like "bag" or "amigurumi".</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-8">
            {results.map((product) => (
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
