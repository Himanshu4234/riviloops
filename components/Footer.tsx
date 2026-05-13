import Link from "next/link";
import { Facebook, Instagram, Twitter, Mail, Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-300 pt-20 pb-10 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        
        {/* Brand Section */}
        <div className="space-y-6">
          <Link href="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
            <img src="/images/logo.png" alt="RiviLoops Logo" className="w-10 h-10 rounded-full" />
            <h2 className="text-2xl font-extrabold bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">RiviLoops</h2>
          </Link>
          <p className="text-gray-400 text-sm leading-relaxed">
            Premium handmade crochet and crosia creations. Every piece is crafted with love, dedication, and the finest artisan materials to bring warmth into your life.
          </p>
          <div className="flex items-center gap-4 pt-2">
            <a href="#" className="w-10 h-10 rounded-full bg-gray-900 border border-gray-800 flex items-center justify-center hover:bg-pink-500 hover:border-pink-500 hover:text-white transition-all">
              <Instagram className="w-4 h-4" />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-gray-900 border border-gray-800 flex items-center justify-center hover:bg-blue-500 hover:border-blue-500 hover:text-white transition-all">
              <Facebook className="w-4 h-4" />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-gray-900 border border-gray-800 flex items-center justify-center hover:bg-sky-400 hover:border-sky-400 hover:text-white transition-all">
              <Twitter className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-white font-bold mb-6 text-lg">Quick Links</h3>
          <ul className="space-y-4">
            <li><Link href="/" className="hover:text-pink-400 transition-colors text-sm">Home</Link></li>
            <li><Link href="/category/all" className="hover:text-pink-400 transition-colors text-sm">Shop All</Link></li>
            <li><Link href="/categories" className="hover:text-pink-400 transition-colors text-sm">Collections</Link></li>
            <li><Link href="/search" className="hover:text-pink-400 transition-colors text-sm">Search Products</Link></li>
          </ul>
        </div>

        {/* Customer Care */}
        <div>
          <h3 className="text-white font-bold mb-6 text-lg">Customer Care</h3>
          <ul className="space-y-4">
            <li><Link href="/profile" className="hover:text-pink-400 transition-colors text-sm">My Account</Link></li>
            <li><Link href="/track-order" className="hover:text-pink-400 transition-colors text-sm">Track Order</Link></li>
            <li><Link href="/policies/shipping" className="hover:text-pink-400 transition-colors text-sm">Shipping Policy</Link></li>
            <li><Link href="/policies/returns" className="hover:text-pink-400 transition-colors text-sm">Returns & Refunds</Link></li>
          </ul>
          
          {/* WhatsApp Integration */}
          <div className="mt-8">
            <h3 className="text-white font-bold mb-4 text-sm">Need Help?</h3>
            <a 
              href="https://wa.me/919654801167?text=Hi%20RiviLoops,%20I%20need%20some%20help%20with%20my%20order!" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#25D366] text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg shadow-[#25D366]/20 hover:scale-105 transition-transform"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Chat on WhatsApp
            </a>
          </div>
        </div>

        {/* Newsletter */}
        <div>
          <h3 className="text-white font-bold mb-6 text-lg">Join the Family</h3>
          <p className="text-gray-400 text-sm mb-4">
            Subscribe to receive updates, access to exclusive deals, and more.
          </p>
          <form className="space-y-3">
            <div className="relative">
              <input 
                type="email" 
                placeholder="Enter your email address" 
                className="w-full bg-gray-900 border border-gray-800 rounded-xl py-3 px-4 text-sm focus:outline-none focus:border-pink-500 focus:ring-1 focus:ring-pink-500 transition-all text-white placeholder-gray-500"
                required
              />
              <Mail className="w-4 h-4 text-gray-500 absolute right-4 top-1/2 -translate-y-1/2" />
            </div>
            <button 
              type="button" 
              className="w-full bg-white text-gray-900 font-bold py-3 rounded-xl hover:bg-pink-500 hover:text-white transition-colors text-sm shadow-lg"
            >
              Subscribe
            </button>
          </form>
        </div>

      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto px-6 pt-8 border-t border-gray-800 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-gray-500 text-xs">
          &copy; {new Date().getFullYear()} RiviLoops. All rights reserved.
        </p>
        <div className="flex items-center gap-1 text-gray-500 text-xs">
          Crafted with <Heart className="w-3 h-3 text-pink-500 fill-pink-500" /> by RiviLoops
        </div>
      </div>
    </footer>
  );
}
