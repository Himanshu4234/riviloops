"use client";

import { useState } from "react";
import { login, signup } from "./actions";
import Navbar from "@/components/Navbar";
import { motion, AnimatePresence } from "framer-motion";
import { useSearchParams } from "next/navigation";

export default function LoginPage() {
  const [isLogin, setIsLogin] = useState(true);
  const searchParams = useSearchParams();
  const message = searchParams?.get("message");

  return (
    <main className="min-h-screen flex flex-col relative overflow-hidden bg-white">
      {/* Premium Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 w-full h-full bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-pink-100/60 via-transparent to-transparent"></div>
        <div className="absolute bottom-0 w-full h-full bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-purple-100/60 via-transparent to-transparent"></div>
        
        {/* Floating background shapes */}
        <motion.div
          animate={{ y: [0, -30, 0], x: [0, 20, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[20%] left-[10%] w-96 h-96 bg-pink-300/20 rounded-full blur-[100px]"
        />
        <motion.div
          animate={{ y: [0, 40, 0], x: [0, -30, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-[20%] right-[10%] w-96 h-96 bg-purple-300/20 rounded-full blur-[100px]"
        />
      </div>

      <div className="relative z-10 flex flex-col flex-1">
        <Navbar />

        <div className="flex-1 flex justify-center items-center py-20 px-6">
          <div className="w-full max-w-md">
            {message && (
              <motion.div
                initial={{ opacity: 0, y: -20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                className={`mb-6 p-4 rounded-2xl text-center border backdrop-blur-md shadow-lg ${
                  message.toLowerCase().includes("could not") 
                    ? "bg-red-50/80 text-red-700 border-red-200 shadow-red-100/50" 
                    : "bg-green-50/80 text-green-700 border-green-200 shadow-green-100/50"
                }`}
              >
                <p className="font-medium">{message}</p>
              </motion.div>
            )}

            {/* Glassmorphism Card */}
            <motion.div 
              layout
              className="bg-white/70 backdrop-blur-xl rounded-[2rem] shadow-2xl shadow-pink-100/40 border border-white/60 overflow-hidden"
            >
              {/* Toggle Header */}
              <div className="flex p-3 bg-white/40 border-b border-white/40">
                <button
                  onClick={() => setIsLogin(true)}
                  className={`flex-1 py-3 text-sm font-bold rounded-xl transition-all duration-300 ${
                    isLogin
                      ? "bg-white text-gray-900 shadow-sm ring-1 ring-black/5"
                      : "text-gray-500 hover:text-gray-800"
                  }`}
                >
                  Log In
                </button>
                <button
                  onClick={() => setIsLogin(false)}
                  className={`flex-1 py-3 text-sm font-bold rounded-xl transition-all duration-300 ${
                    !isLogin
                      ? "bg-white text-gray-900 shadow-sm ring-1 ring-black/5"
                      : "text-gray-500 hover:text-gray-800"
                  }`}
                >
                  Sign Up
                </button>
              </div>

              {/* Forms Container */}
              <div className="p-8 md:p-10">
                <AnimatePresence mode="wait">
                  {isLogin ? (
                    <motion.form
                      key="login"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      transition={{ duration: 0.3 }}
                      className="flex flex-col gap-6"
                    >
                      <div className="text-center mb-2">
                        <h2 className="text-3xl font-extrabold tracking-tight text-gray-900">Welcome Back</h2>
                        <p className="text-gray-500 mt-2">
                          Sign in to continue your journey.
                        </p>
                      </div>

                      <div className="space-y-5">
                        <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Email Address
                          </label>
                          <input
                            className="w-full px-5 py-4 rounded-2xl border border-gray-200/80 focus:outline-none focus:ring-2 focus:ring-pink-400 focus:border-transparent bg-white/50 backdrop-blur-sm transition-all"
                            id="email"
                            name="email"
                            type="email"
                            placeholder="hello@example.com"
                            required
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Password
                          </label>
                          <input
                            className="w-full px-5 py-4 rounded-2xl border border-gray-200/80 focus:outline-none focus:ring-2 focus:ring-pink-400 focus:border-transparent bg-white/50 backdrop-blur-sm transition-all"
                            id="password"
                            name="password"
                            type="password"
                            placeholder="••••••••"
                            required
                          />
                        </div>
                      </div>

                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        formAction={login}
                        className="w-full py-4 text-lg mt-4 bg-gradient-to-r from-pink-500 to-purple-500 text-white rounded-2xl font-bold shadow-lg shadow-pink-200/50 hover:shadow-pink-300/50 transition-all"
                      >
                        Log In
                      </motion.button>
                    </motion.form>
                  ) : (
                    <motion.form
                      key="signup"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.3 }}
                      className="flex flex-col gap-6"
                    >
                      <div className="text-center mb-2">
                        <h2 className="text-3xl font-extrabold tracking-tight text-gray-900">Create Account</h2>
                        <p className="text-gray-500 mt-2">
                          Join us to discover beautiful creations.
                        </p>
                      </div>

                      <div className="space-y-5">
                        <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Email Address
                          </label>
                          <input
                            className="w-full px-5 py-4 rounded-2xl border border-gray-200/80 focus:outline-none focus:ring-2 focus:ring-pink-400 focus:border-transparent bg-white/50 backdrop-blur-sm transition-all"
                            id="signup-email"
                            name="email"
                            type="email"
                            placeholder="hello@example.com"
                            required
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Password
                          </label>
                          <input
                            className="w-full px-5 py-4 rounded-2xl border border-gray-200/80 focus:outline-none focus:ring-2 focus:ring-pink-400 focus:border-transparent bg-white/50 backdrop-blur-sm transition-all"
                            id="signup-password"
                            name="password"
                            type="password"
                            placeholder="Create a strong password"
                            required
                            minLength={6}
                          />
                        </div>
                      </div>

                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        formAction={signup}
                        className="w-full py-4 text-lg mt-4 bg-gray-900 text-white rounded-2xl font-bold shadow-xl hover:shadow-2xl transition-all"
                      >
                        Create Account
                      </motion.button>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </main>
  );
}
