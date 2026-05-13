import { supabase } from "@/lib/supabase";
import Navbar from "@/components/Navbar";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Shop by Category | RiviLoops",
  description: "Browse our premium handmade crochet categories including amigurumi, bags, clothing, and more.",
};

export default async function CategoriesDirectoryPage() {
  // Fetch all products, newest first
  const { data: products, error } = await supabase
    .from("products")
    .select("category, image_url")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error fetching categories data:", error);
  }

  // Reduce to unique categories with the image of the most recent product
  const categoryMap = new Map<string, string>();
  
  if (products) {
    products.forEach((product) => {
      if (product.category && product.image_url) {
        // Only set if it doesn't exist yet (meaning the first/newest one we encounter is kept)
        if (!categoryMap.has(product.category)) {
          categoryMap.set(product.category, product.image_url);
        }
      }
    });
  }

  const categoryEntries = Array.from(categoryMap.entries());

  return (
    <main className="min-h-screen bg-slate-50 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-pink-300/20 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-purple-300/20 rounded-full blur-[120px] pointer-events-none"></div>
      
      <Navbar />

      <section className="max-w-7xl mx-auto px-6 py-16 md:py-24 relative z-10">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 mb-4 tracking-tight">
            Shop by Category
          </h1>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            Explore our diverse collections of premium handmade crosia products. From beautiful bags to adorable amigurumi, find your perfect piece.
          </p>
        </div>

        {categoryEntries.length === 0 ? (
          <div className="text-center py-20 bg-white/50 backdrop-blur-md rounded-[3rem] border border-white shadow-xl">
            <p className="text-xl text-gray-500 font-medium">No categories available at the moment.</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {categoryEntries.map(([category, imageUrl]) => (
              <Link href={`/category/${category}`} key={category} className="group relative rounded-[2.5rem] overflow-hidden shadow-lg hover:shadow-2xl hover:shadow-pink-200/50 transition-all duration-500 bg-white block aspect-[4/3]">
                {/* Background Image */}
                <div 
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-110"
                  style={{ backgroundImage: `url('${imageUrl}')` }}
                ></div>
                
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-gray-900/20 to-transparent transition-opacity duration-500 group-hover:opacity-90"></div>
                
                {/* Content */}
                <div className="absolute inset-0 p-8 flex flex-col justify-end">
                  <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <h2 className="text-3xl font-extrabold text-white mb-2 capitalize tracking-tight drop-shadow-md">
                      {category}
                    </h2>
                    <div className="flex items-center gap-2 text-pink-200 font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                      <span>Explore Collection</span>
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
