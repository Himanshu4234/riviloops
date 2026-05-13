import "./globals.css";
import type { Metadata } from "next";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: {
    template: "%s | RiviLoops",
    default: "RiviLoops | Premium Handmade Crochet Creations",
  },
  description: "Discover beautiful, high-quality handmade crochet products, amigurumi, and artisan accessories crafted with love. Shop the exclusive RiviLoops collection.",
  keywords: ["crochet", "handmade crochet", "crosia products", "amigurumi", "handmade bags", "buy crochet online", "RiviLoops", "premium crochet"],
  openGraph: {
    title: "RiviLoops | Premium Handmade Crochet",
    description: "Discover beautiful handmade crochet creations crafted with love.",
    url: "/",
    siteName: "RiviLoops",
    images: [
      {
        url: "/images/logo.png",
        width: 800,
        height: 600,
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "RiviLoops | Premium Handmade Crochet",
    description: "Discover beautiful handmade crochet creations crafted with love.",
    images: ["/images/logo.png"],
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-slate-50 min-h-screen text-slate-900 overflow-x-hidden selection:bg-pink-200 selection:text-pink-900">
        {/* Global Premium Animated Background Elements */}
        <div className="fixed inset-0 z-[-1] pointer-events-none overflow-hidden">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-pink-300/20 rounded-full blur-[120px] animate-pulse"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-purple-300/20 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: "2s" }}></div>
          <div className="absolute top-[40%] left-[60%] w-[30%] h-[30%] bg-orange-200/20 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: "4s" }}></div>
        </div>
        
        {children}
        <Footer />
      </body>
    </html>
  );
}