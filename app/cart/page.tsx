"use client";

import Navbar from "@/components/Navbar";
import { useCartStore } from "@/store/cart";
import Link from "next/link";
import { Trash2 } from "lucide-react";

export default function CartPage() {
  const { items, updateQuantity, removeItem } = useCartStore();

  const total = items.reduce((acc, item) => {
    // Basic price parsing, assuming format like "₹799"
    const priceNum = parseFloat(item.price.replace(/[^0-9.]/g, ""));
    return acc + priceNum * item.quantity;
  }, 0);

  return (
    <main>
      <Navbar />

      <section className="max-w-4xl mx-auto px-6 py-16">
        <h1 className="text-4xl font-bold mb-10">Your Cart</h1>

        {items.length === 0 ? (
          <div className="text-center py-20 bg-gray-50 rounded-3xl">
            <p className="text-xl text-gray-500 mb-6">Your cart is empty.</p>
            <Link href="/" className="hero-btn">
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="grid md:grid-cols-3 gap-12">
            <div className="md:col-span-2 space-y-6">
              {items.map((item) => (
                <div key={item.id} className="flex gap-6 bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
                  <img src={item.image} alt={item.title} className="w-24 h-24 object-cover rounded-xl" />
                  
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-semibold text-lg">{item.title}</h3>
                      <p className="text-gray-600">{item.price}</p>
                    </div>
                    
                    <div className="flex items-center gap-4 mt-4">
                      <div className="flex items-center border border-gray-200 rounded-lg">
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="px-3 py-1 text-gray-600 hover:bg-gray-50"
                        >-</button>
                        <span className="px-3 py-1 font-medium">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="px-3 py-1 text-gray-600 hover:bg-gray-50"
                        >+</button>
                      </div>
                      
                      <button 
                        onClick={() => removeItem(item.id)}
                        className="text-red-400 hover:text-red-500"
                        title="Remove item"
                      >
                        <Trash2 size={20} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-gray-50 p-6 rounded-3xl h-fit border border-gray-100">
              <h2 className="text-xl font-semibold mb-6">Order Summary</h2>
              
              <div className="space-y-4 text-gray-600 mb-6">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>₹{total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span>Free</span>
                </div>
                <div className="border-t border-gray-200 pt-4 flex justify-between font-semibold text-lg text-black">
                  <span>Total</span>
                  <span>₹{total.toFixed(2)}</span>
                </div>
              </div>

              <Link href="/checkout" className="hero-btn w-full block text-center py-4">
                Proceed to Checkout
              </Link>
            </div>
          </div>
        )}
      </section>
    </main>
  );
}
