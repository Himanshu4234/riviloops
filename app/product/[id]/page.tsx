import { supabase } from "@/lib/supabase";
import Navbar from "@/components/Navbar";
import { notFound } from "next/navigation";
import AddToCartButton from "@/components/AddToCartButton";
import type { Metadata } from "next";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const { data: product } = await supabase
    .from("products")
    .select("name, seo_title, seo_description, seo_keywords, image_url, category")
    .eq("id", id)
    .single();

  if (!product) return {};

  return {
    title: product.seo_title || product.name,
    description: product.seo_description || `Buy ${product.name} handmade crochet product online.`,
    keywords: product.seo_keywords ? product.seo_keywords.split(",") : [product.name, "crochet", "handmade", product.category],
    openGraph: {
      title: product.seo_title || product.name,
      description: product.seo_description || `Premium handmade ${product.category} - ${product.name}`,
      images: [product.image_url],
    },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const { data: product, error } = await supabase
    .from("products")
    .select("*")
    .eq("id", id)
    .single();

  if (error || !product) {
    return notFound();
  }

  // Calculate discounted price
  const originalPrice = parseFloat(product.price);
  const discountPercent = product.discount_percent || 0;
  const currentPrice = discountPercent > 0 
    ? originalPrice - (originalPrice * (discountPercent / 100)) 
    : originalPrice;

  return (
    <main className="min-h-screen bg-slate-50">
      <Navbar />

      <section className="max-w-7xl mx-auto px-6 py-16 md:py-24">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          
          {/* Sticky Left: Product Image */}
          <div className="lg:sticky lg:top-32 rounded-[2rem] overflow-hidden shadow-2xl shadow-pink-100/50 border border-white relative bg-white">
            {discountPercent > 0 && (
              <div className="absolute top-6 left-6 bg-red-500 text-white px-4 py-1.5 rounded-full font-bold text-sm z-10 shadow-lg">
                {discountPercent}% OFF
              </div>
            )}
            <img
              src={product.image_url}
              alt={product.name}
              className="w-full h-[500px] lg:h-[700px] object-cover hover:scale-105 transition-transform duration-700 ease-out"
            />
          </div>

          {/* Scrolling Right: Product Info */}
          <div className="flex flex-col py-8">
            <div className="flex items-center gap-3 mb-4">
              {product.category && (
                <span className="uppercase tracking-[0.2em] text-xs font-bold text-pink-500 bg-pink-50 px-3 py-1 rounded-full">
                  {product.category}
                </span>
              )}
              {product.stock && product.stock < 10 && product.stock > 0 && (
                <span className="uppercase tracking-[0.1em] text-xs font-bold text-orange-500 bg-orange-50 px-3 py-1 rounded-full">
                  Only {product.stock} Left!
                </span>
              )}
              {product.stock === 0 && (
                <span className="uppercase tracking-[0.1em] text-xs font-bold text-red-500 bg-red-50 px-3 py-1 rounded-full">
                  Out of Stock
                </span>
              )}
            </div>
            
            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight text-gray-900 tracking-tight">
              {product.name}
            </h1>
            
            <div className="flex items-center gap-4 mt-6">
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <svg key={star} className={`w-6 h-6 ${star <= (product.rating || 5) ? 'text-yellow-400' : 'text-gray-200'}`} fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <span className="text-gray-500 font-medium">{product.rating || 5.0} ({product.reviews_count || 12} reviews)</span>
            </div>

            <div className="flex items-end gap-4 mt-8">
              <span className="text-4xl font-light text-gray-900">
                ₹{currentPrice.toFixed(2)}
              </span>
              {discountPercent > 0 && (
                <span className="text-2xl text-gray-400 line-through mb-1">
                  ₹{originalPrice.toFixed(2)}
                </span>
              )}
            </div>

            <div className="w-full h-px bg-gray-200 my-8"></div>

            <h3 className="text-xl font-bold text-gray-900 mb-4">Description</h3>
            <p className="text-gray-600 text-lg leading-relaxed font-light">
              {product.long_description || product.description ||
                "A beautiful handmade crochet item. Lovingly crafted to bring warmth and joy to your space. Each piece is unique and made with high-quality soft yarn."}
            </p>

            <div className="mt-12">
              <AddToCartButton 
                id={product.id}
                title={product.name}
                price={`₹${currentPrice.toFixed(2)}`}
                image={product.image_url}
              />
            </div>
            
            <div className="mt-16 bg-white rounded-3xl p-8 border border-gray-100 shadow-sm">
              <h3 className="font-bold text-gray-900 mb-6">Why shop with us?</h3>
              <div className="space-y-6 text-gray-600 font-medium">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-pink-50 text-pink-500 rounded-full flex items-center justify-center">✨</div>
                  <p>Handmade with premium materials</p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-purple-50 text-purple-500 rounded-full flex items-center justify-center">🚚</div>
                  <p>Free shipping on orders over ₹1500</p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-green-50 text-green-500 rounded-full flex items-center justify-center">♻️</div>
                  <p>Eco-friendly packaging</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </main>
  );
}
