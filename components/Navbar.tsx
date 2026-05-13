import Link from "next/link";
import AuthButton from "./AuthButton";
import { Search } from "lucide-react";

export default function Navbar() {
  return (
    <header className="w-full border-b border-white/40 bg-white/60 backdrop-blur-xl sticky top-0 z-50 shadow-sm shadow-pink-100/20">
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
          <img src="/images/logo.png" alt="RiviLoops Logo" className="w-12 h-12 rounded-full shadow-sm" />
          <h1 className="text-2xl font-extrabold bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">RiviLoops</h1>
        </Link>

        {/* Search Bar */}
        <form action="/search" className="hidden md:flex flex-1 max-w-sm mx-8 relative">
          <input 
            type="text" 
            name="q" 
            placeholder="Search products..." 
            className="w-full pl-10 pr-4 py-2 bg-white/50 border border-gray-200 rounded-full focus:outline-none focus:ring-2 focus:ring-pink-300 focus:bg-white transition-all text-sm"
            required
          />
          <Search className="w-4 h-4 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
        </form>

        <nav className="flex items-center gap-6 text-sm font-medium">
          <Link href="/" className="hover:text-pink-500 transition-colors">Home</Link>
          <Link href="/category/all" className="hover:text-pink-500 transition-colors">Shop</Link>
          <Link href="/categories" className="hover:text-pink-500 transition-colors">Categories</Link>
          <Link href="/cart" className="hover:text-pink-500 transition-colors">Cart</Link>
          <div className="w-px h-6 bg-gray-200 mx-2"></div>
          <AuthButton />
        </nav>
      </div>
    </header>
  );
}