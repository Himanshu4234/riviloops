"use client";

import Navbar from "@/components/Navbar";
import { motion } from "framer-motion";
import { Truck } from "lucide-react";

export default function ShippingPolicyPage() {
  return (
    <main className="min-h-screen bg-slate-50 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-pink-300/20 rounded-full blur-[120px] pointer-events-none animate-pulse"></div>
      <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-purple-300/20 rounded-full blur-[120px] pointer-events-none animate-pulse" style={{ animationDelay: "2s" }}></div>
      
      <Navbar />

      <section className="max-w-4xl mx-auto px-6 py-20 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-white/80 backdrop-blur-xl p-10 md:p-16 rounded-[3rem] shadow-2xl border border-white"
        >
          <div className="flex items-center gap-4 mb-8 border-b border-gray-100 pb-8">
            <div className="w-16 h-16 bg-pink-50 text-pink-500 rounded-2xl flex items-center justify-center shadow-inner">
              <Truck className="w-8 h-8" />
            </div>
            <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight">Shipping Policy</h1>
          </div>

          <div className="space-y-8 text-gray-600 text-lg leading-relaxed font-light">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
              <h2 className="text-xl font-bold text-gray-900 mb-3">Order Processing Time</h2>
              <p>All our products are 100% handmade with love. Please allow <strong>3-7 business days</strong> for your order to be crafted, processed, and packaged before it is shipped.</p>
            </motion.div>

            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
              <h2 className="text-xl font-bold text-gray-900 mb-3">Shipping Rates & Estimates</h2>
              <p>We offer standard and expedited shipping options. Free standard shipping is available on all domestic orders over ₹1500. Shipping charges for your order will be calculated and displayed at checkout.</p>
            </motion.div>

            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}>
              <h2 className="text-xl font-bold text-gray-900 mb-3">International Shipping</h2>
              <p>We proudly ship worldwide! International shipping rates vary by destination. Please note that your order may be subject to import duties and taxes (including VAT), which are incurred once a shipment reaches your destination country.</p>
            </motion.div>

            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
              <h2 className="text-xl font-bold text-gray-900 mb-3">How do I check the status of my order?</h2>
              <p>When your order has shipped, you will receive an email notification from us which will include a tracking number you can use to check its status. You can also use the <strong>Track Order</strong> portal on our website.</p>
            </motion.div>
          </div>
        </motion.div>
      </section>
    </main>
  );
}
