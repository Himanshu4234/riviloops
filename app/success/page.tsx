"use client";

import Navbar from "@/components/Navbar";
import { motion } from "framer-motion";
import Link from "next/link";
import { CheckCircle } from "lucide-react";

export default function SuccessPage() {
  return (
    <main className="min-h-screen bg-slate-50 flex flex-col relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-green-300/20 rounded-full blur-[150px] pointer-events-none"></div>
      
      <Navbar />

      <div className="flex-1 flex justify-center items-center px-6 py-20 relative z-10">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, type: "spring" }}
          className="bg-white/80 backdrop-blur-xl p-10 md:p-16 rounded-[3rem] shadow-2xl border border-white max-w-lg w-full text-center"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="flex justify-center mb-8"
          >
            <CheckCircle className="text-green-500 w-24 h-24 drop-shadow-md" />
          </motion.div>

          <h1 className="text-4xl font-extrabold text-gray-900 mb-4 tracking-tight">Order Confirmed!</h1>
          <p className="text-gray-500 text-lg leading-relaxed mb-10">
            Thank you for shopping with RiviLoops. Your beautiful handmade creations will be on their way to you soon.
          </p>

          <Link href="/">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full py-4 text-lg bg-gray-900 text-white rounded-2xl font-bold shadow-xl shadow-gray-200 hover:shadow-2xl transition-all"
            >
              Continue Shopping
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </main>
  );
}
