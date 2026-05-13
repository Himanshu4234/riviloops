"use client";

import Navbar from "@/components/Navbar";
import { motion } from "framer-motion";
import { Search, MapPin } from "lucide-react";
import { useState } from "react";

export default function TrackOrderPage() {
  const [orderId, setOrderId] = useState("");
  const [email, setEmail] = useState("");
  const [isSearching, setIsSearching] = useState(false);

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSearching(true);
    // Simulate API call
    setTimeout(() => {
      setIsSearching(false);
      alert("Order tracking system is currently being integrated with our courier partners. Please check your email for the direct tracking link!");
    }, 1500);
  };

  return (
    <main className="min-h-screen bg-slate-50 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-pink-300/20 rounded-full blur-[120px] pointer-events-none animate-pulse"></div>
      <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-purple-300/20 rounded-full blur-[120px] pointer-events-none animate-pulse" style={{ animationDelay: "2s" }}></div>
      
      <Navbar />

      <section className="max-w-3xl mx-auto px-6 py-20 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-white/80 backdrop-blur-xl p-10 md:p-16 rounded-[3rem] shadow-2xl border border-white text-center"
        >
          <div className="w-20 h-20 bg-pink-50 text-pink-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner">
            <MapPin className="w-10 h-10" />
          </div>
          
          <h1 className="text-4xl font-extrabold text-gray-900 mb-4 tracking-tight">Track Your Order</h1>
          <p className="text-gray-500 text-lg mb-10">
            Enter your order details below to see the current shipping status of your handmade items.
          </p>

          <form onSubmit={handleTrack} className="space-y-6 text-left max-w-md mx-auto">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Order ID</label>
              <input 
                type="text" 
                placeholder="e.g. #RVL-10492"
                value={orderId}
                onChange={(e) => setOrderId(e.target.value)}
                className="w-full px-5 py-4 rounded-2xl bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-pink-300 focus:border-transparent transition-all"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Email Address</label>
              <input 
                type="email" 
                placeholder="The email used at checkout"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-5 py-4 rounded-2xl bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-pink-300 focus:border-transparent transition-all"
                required
              />
            </div>

            <button 
              type="submit" 
              disabled={isSearching}
              className="w-full bg-gray-900 text-white font-bold text-lg py-4 rounded-2xl shadow-xl hover:bg-pink-500 hover:shadow-pink-300/50 transition-all flex items-center justify-center gap-2 disabled:opacity-70"
            >
              {isSearching ? (
                <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              ) : (
                <>
                  <Search className="w-5 h-5" />
                  Track Package
                </>
              )}
            </button>
          </form>

        </motion.div>
      </section>
    </main>
  );
}
