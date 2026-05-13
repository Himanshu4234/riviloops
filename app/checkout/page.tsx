"use client";

import Navbar from "@/components/Navbar";
import { useCartStore } from "@/store/cart";
import { placeOrder } from "./actions";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function CheckoutPage({
  searchParams,
}: {
  searchParams: { error?: string };
}) {
  const { items, clearCart, updateQuantity, removeItem } = useCartStore();
  const [address, setAddress] = useState("");
  const [isLocating, setIsLocating] = useState(false);

  // Avoid hydration mismatch by rendering nothing until mounted if needed, 
  // but here we just safely compute total.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const total = items.reduce((acc, item) => {
    const priceNum = parseFloat(String(item.price).replace(/[^0-9.]/g, ""));
    return acc + priceNum * item.quantity;
  }, 0);

  const fetchLocation = () => {
    setIsLocating(true);
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          try {
            const { latitude, longitude } = position.coords;
            // Reverse geocoding using OpenStreetMap Nominatim
            const response = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`);
            const data = await response.json();
            if (data && data.display_name) {
              setAddress(data.display_name);
            } else {
              alert("Could not fetch address details.");
            }
          } catch (error) {
            console.error("Geocoding error", error);
            alert("Error fetching address details.");
          } finally {
            setIsLocating(false);
          }
        },
        (error) => {
          console.error("Geolocation error", error);
          alert("Please allow location access to use this feature.");
          setIsLocating(false);
        }
      );
    } else {
      alert("Geolocation is not supported by your browser");
      setIsLocating(false);
    }
  };

  if (!mounted) return null;

  return (
    <main className="min-h-screen bg-slate-50 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-pink-300/20 rounded-full blur-[120px] pointer-events-none"></div>

      <Navbar />

      <section className="mx-auto px-6 py-16 relative z-10">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4 text-gray-900 tracking-tight">Checkout</h1>
        <p className="text-gray-500 mb-10 text-lg">Securely complete your purchase.</p>

        {searchParams?.error && (
          <div className="mb-8 p-4 bg-red-50 text-red-600 border border-red-200 rounded-2xl shadow-sm text-center font-medium">
            {searchParams.error}
          </div>
        )}

        <div className="grid md:grid-cols-3 gap-12">

          {/* Shipping Form */}
          <div className="md:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white/80 backdrop-blur-xl p-8 rounded-[2rem] shadow-xl border border-white"
            >
              <h2 className="text-2xl font-bold mb-8 text-gray-900">Shipping Details</h2>

              <form action={placeOrder} className="space-y-6">
                <input type="hidden" name="cartData" value={JSON.stringify(items)} />
                <input type="hidden" name="total" value={total.toString()} />

                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">First Name</label>
                    <input type="text" name="firstName" className="w-full px-5 py-4 bg-gray-50 rounded-2xl border border-gray-200 focus:ring-2 focus:ring-pink-400 focus:outline-none transition-all" required />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Last Name</label>
                    <input type="text" name="lastName" className="w-full px-5 py-4 bg-gray-50 rounded-2xl border border-gray-200 focus:ring-2 focus:ring-pink-400 focus:outline-none transition-all" required />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-end mb-2">
                    <label className="block text-sm font-semibold text-gray-700">Delivery Address</label>
                    <button
                      type="button"
                      onClick={fetchLocation}
                      disabled={isLocating}
                      className="text-xs font-bold text-pink-500 bg-pink-50 px-3 py-1.5 rounded-full hover:bg-pink-100 transition-colors flex items-center gap-1 disabled:opacity-50"
                    >
                      {isLocating ? "Locating..." : "📍 Use GPS Location"}
                    </button>
                  </div>
                  <textarea
                    name="address"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full px-5 py-4 bg-gray-50 rounded-2xl border border-gray-200 focus:ring-2 focus:ring-pink-400 focus:outline-none transition-all h-32 resize-none"
                    required
                    placeholder="Enter your full address"
                  ></textarea>
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  onClick={() => setTimeout(clearCart, 1000)}
                  className="w-full py-4 text-lg mt-8 bg-gradient-to-r from-pink-500 to-purple-500 text-white rounded-2xl font-bold shadow-xl shadow-pink-200/50 hover:shadow-2xl hover:shadow-pink-300/50 transition-all"
                >
                  Place Order Securely
                </motion.button>
              </form>
            </motion.div>
          </div>

          {/* Order Summary Sidebar */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-gray-900 text-white p-8 rounded-[2rem] shadow-2xl sticky top-32"
            >
              <h2 className="text-xl font-bold mb-6 border-b border-gray-700 pb-4">Order Summary</h2>

              <div className="space-y-4 mb-6 max-h-60 overflow-y-auto pr-2 custom-scrollbar">
                {items.map(item => (
                  <div key={item.id} className="flex flex-col gap-2 border-b border-gray-800 pb-3 last:border-0">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-300 font-medium truncate pr-4">{item.title}</span>
                      <span className="font-bold">{item.price}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3 bg-gray-800 rounded-lg p-1">
                        <button
                          onClick={() => item.quantity > 1 ? updateQuantity(item.id, item.quantity - 1) : removeItem(item.id)}
                          className="w-6 h-6 flex items-center justify-center text-gray-400 hover:text-white hover:bg-gray-700 rounded transition-colors"
                        >
                          -
                        </button>
                        <span className="text-sm font-medium w-4 text-center">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-6 h-6 flex items-center justify-center text-gray-400 hover:text-white hover:bg-gray-700 rounded transition-colors"
                        >
                          +
                        </button>
                      </div>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="text-xs text-red-400 hover:text-red-300 transition-colors"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-3 pt-6 border-t border-gray-700 text-sm">
                <div className="flex justify-between text-gray-400">
                  <span>Subtotal</span>
                  <span>₹{total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-400">
                  <span>Shipping</span>
                  <span className="text-green-400">Free</span>
                </div>
                <div className="flex justify-between font-bold text-xl text-white pt-4">
                  <span>Total</span>
                  <span>₹{total.toFixed(2)}</span>
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </section>
    </main>
  );
}
