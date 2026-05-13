"use client";

import Navbar from "@/components/Navbar";
import { motion } from "framer-motion";
import { ArrowLeftRight } from "lucide-react";

export default function ReturnsPolicyPage() {
  return (
    <main className="min-h-screen bg-slate-50 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-300/20 rounded-full blur-[120px] pointer-events-none animate-pulse"></div>
      <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-indigo-300/20 rounded-full blur-[120px] pointer-events-none animate-pulse" style={{ animationDelay: "2s" }}></div>
      
      <Navbar />

      <section className="max-w-4xl mx-auto px-6 py-20 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-white/80 backdrop-blur-xl p-10 md:p-16 rounded-[3rem] shadow-2xl border border-white"
        >
          <div className="flex items-center gap-4 mb-8 border-b border-gray-100 pb-8">
            <div className="w-16 h-16 bg-indigo-50 text-indigo-500 rounded-2xl flex items-center justify-center shadow-inner">
              <ArrowLeftRight className="w-8 h-8" />
            </div>
            <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight">Returns & Refunds</h1>
          </div>

          <div className="space-y-8 text-gray-600 text-lg leading-relaxed font-light">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
              <h2 className="text-xl font-bold text-gray-900 mb-3">Our 14-Day Return Policy</h2>
              <p>We want you to be completely completely satisfied with your handmade purchase! We accept returns up to <strong>14 days after delivery</strong>, if the item is unused and in its original condition. We will refund the full order amount minus the shipping costs for the return.</p>
            </motion.div>

            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
              <h2 className="text-xl font-bold text-gray-900 mb-3">Exceptions / Non-returnable Items</h2>
              <p>Because of the nature of these items, unless they arrive damaged or defective, we can't accept returns for:</p>
              <ul className="list-disc ml-6 mt-2 space-y-1">
                <li>Custom or personalized orders</li>
                <li>Digital downloads (patterns)</li>
                <li>Items on sale</li>
              </ul>
            </motion.div>

            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}>
              <h2 className="text-xl font-bold text-gray-900 mb-3">Damages and Issues</h2>
              <p>In the event that your order arrives damaged in any way, please message us immediately via our WhatsApp support with your order number and a photo of the item's condition. We address these on a case-by-case basis but will try our best to work towards a satisfactory solution.</p>
            </motion.div>

            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
              <h2 className="text-xl font-bold text-gray-900 mb-3">Refund Process</h2>
              <p>We will notify you once we’ve received and inspected your return, and let you know if the refund was approved. If approved, you’ll be automatically refunded on your original payment method. Please remember it can take some time for your bank or credit card company to process the refund.</p>
            </motion.div>
          </div>
        </motion.div>
      </section>
    </main>
  );
}
