"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import ProductCard from "./ProductCard";
import { supabase } from "@/lib/supabase";

type Product = {
  id: string;
  name: string;
  price: number | string;
  image_url: string;
};

// Featured images for the slider
const sliderImages = [
  "/images/slider1.jpg",
  "/images/slider2.jpg",
  "/images/slider3.jpg",
];

export default function AnimatedHomeContent({ products, categories }: { products: Product[], categories: string[] }) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [liveProducts, setLiveProducts] = useState<Product[]>(products);

  // Supabase Realtime Subscription
  useEffect(() => {
    const channel = supabase
      .channel('schema-db-changes')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'products',
        },
        (payload) => {
          if (payload.eventType === 'INSERT') {
            setLiveProducts((current) => [payload.new as Product, ...current]);
          } else if (payload.eventType === 'UPDATE') {
            setLiveProducts((current) =>
              current.map((product) =>
                product.id === payload.new.id ? (payload.new as Product) : product
              )
            );
          } else if (payload.eventType === 'DELETE') {
            setLiveProducts((current) =>
              current.filter((product) => product.id !== payload.old.id)
            );
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  // Auto-play slider
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % sliderImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 400, damping: 30 } },
  };

  return (
    <>
      <section className="relative max-w-7xl mx-auto px-6 py-12">
        {/* Slider Container */}
        <div className="relative w-full h-[500px] md:h-[600px] rounded-[3rem] overflow-hidden shadow-2xl shadow-purple-200/50">
          <AnimatePresence mode="popLayout">
            <motion.img
              key={currentSlide}
              src={sliderImages[currentSlide]}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
              className="absolute inset-0 w-full h-full object-cover"
              alt="Featured Crochet"
            />
          </AnimatePresence>
          
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>

          {/* Floating Glass Box over Slider */}
          <div className="absolute inset-0 flex items-center justify-center p-6">
            <motion.div
              initial="hidden"
              animate="show"
              variants={containerVariants}
              className="bg-white/20 backdrop-blur-md border border-white/30 p-10 md:p-14 rounded-3xl text-center max-w-3xl shadow-2xl"
            >
              <motion.p variants={itemVariants} className="uppercase tracking-[0.3em] text-xs font-bold text-pink-200 mb-4">
                Premium Handmade Quality
              </motion.p>
              
              <motion.h1 variants={itemVariants} className="text-5xl md:text-6xl font-extrabold leading-tight text-white drop-shadow-md">
                Elevate Your Space
              </motion.h1>
              
              <motion.p variants={itemVariants} className="mt-6 text-white/90 text-lg md:text-xl font-light">
                Discover artisan-crafted crochet pieces that bring warmth and elegance to your everyday life.
              </motion.p>

              <motion.button
                variants={itemVariants}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="mt-8 bg-white text-gray-900 px-10 py-4 rounded-full font-bold text-lg shadow-xl hover:shadow-pink-300/50 transition-all"
              >
                Shop the Collection
              </motion.button>
            </motion.div>
          </div>

          {/* Slider Controls */}
          <div className="absolute bottom-8 left-0 right-0 flex justify-center gap-3">
            {sliderImages.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentSlide(idx)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  currentSlide === idx ? "bg-white scale-125" : "bg-white/50 hover:bg-white/80"
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      {categories.length > 0 && (
        <section className="max-w-7xl mx-auto px-6 py-12">
          <div className="flex items-center justify-between mb-10">
            <h2 className="text-3xl font-extrabold text-gray-900">Shop by Category</h2>
          </div>
          <div className="flex gap-4 overflow-x-auto pb-4 custom-scrollbar">
            {categories.map((category) => (
              <motion.a
                href={`/category/${category}`}
                key={category}
                whileHover={{ y: -5, scale: 1.05 }}
                className="flex-shrink-0 bg-white border border-pink-100 rounded-2xl px-8 py-6 text-center shadow-sm hover:shadow-xl hover:shadow-pink-200/50 transition-all min-w-[160px]"
              >
                <div className="w-12 h-12 bg-pink-50 text-pink-500 rounded-full mx-auto mb-4 flex items-center justify-center text-xl font-bold">
                  {category.charAt(0).toUpperCase()}
                </div>
                <h3 className="font-bold text-gray-900 capitalize">{category}</h3>
              </motion.a>
            ))}
          </div>
        </section>
      )}

      {/* Latest Arrivals Section */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-extrabold text-gray-900">Latest Arrivals</h2>
          <p className="text-gray-500 mt-4">Fresh off the hook, just for you.</p>
        </div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "0px" }}
          variants={containerVariants}
          className="grid md:grid-cols-3 lg:grid-cols-4 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {liveProducts.map((product) => (
              <motion.div 
                key={product.id} 
                variants={itemVariants}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.3 }}
              >
                <ProductCard
                  id={product.id}
                  title={product.name}
                  price={`₹${product.price}`}
                  image={product.image_url}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* Behind the Craft Section */}
      <section className="max-w-7xl mx-auto px-6 py-20 mb-20">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="relative w-full rounded-[3rem] overflow-hidden shadow-2xl bg-gray-900 flex flex-col md:flex-row items-center"
        >
          {/* Image Side */}
          <div className="w-full md:w-1/2 h-64 md:h-[500px] relative">
            <img 
              src="https://images.unsplash.com/photo-1605282869037-772b260b41c0?w=800&h=800&fit=crop" 
              alt="Crafting Process" 
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent to-gray-900 hidden md:block"></div>
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-gray-900 block md:hidden"></div>
          </div>

          {/* Content Side */}
          <div className="w-full md:w-1/2 p-10 md:p-16 text-center md:text-left relative z-10">
            <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-6 leading-tight">
              The RiviLoops Promise
            </h2>
            <p className="text-gray-300 text-lg mb-8 leading-relaxed">
              Every loop, every stitch, and every knot is made entirely by hand. We source only the finest, most durable yarns to create pieces that aren't just beautiful—they are made to last a lifetime.
            </p>
            
            <div className="grid grid-cols-2 gap-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-pink-500/20 text-pink-400 flex items-center justify-center font-bold text-xl border border-pink-500/30">
                  🧵
                </div>
                <span className="text-white font-medium">100% Handmade</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-purple-500/20 text-purple-400 flex items-center justify-center font-bold text-xl border border-purple-500/30">
                  ✨
                </div>
                <span className="text-white font-medium">Premium Yarn</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center font-bold text-xl border border-blue-500/30">
                  🌍
                </div>
                <span className="text-white font-medium">Global Shipping</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-green-500/20 text-green-400 flex items-center justify-center font-bold text-xl border border-green-500/30">
                  💚
                </div>
                <span className="text-white font-medium">Made with Love</span>
              </div>
            </div>
          </div>
        </motion.div>
      </section>
    </>
  );
}
