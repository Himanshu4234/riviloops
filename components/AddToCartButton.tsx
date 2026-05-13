"use client";

import { useCartStore } from "@/store/cart";
import { useRouter } from "next/navigation";

type Props = {
  id: string;
  title: string;
  price: string;
  image: string;
};

export default function AddToCartButton({ id, title, price, image }: Props) {
  const addItem = useCartStore((state) => state.addItem);
  const router = useRouter();

  const handleAddToCart = () => {
    addItem({ id, title, price, image });
    alert("Added to cart!"); // Simple feedback for now
  };

  const handleBuyNow = () => {
    addItem({ id, title, price, image });
    router.push("/checkout");
  };

  return (
    <div className="mt-10 flex gap-4 w-full">
      <button
        onClick={handleAddToCart}
        className="hero-btn flex-1 py-4 text-lg text-center"
      >
        Add to Cart
      </button>
      <button
        onClick={handleBuyNow}
        className="border-2 border-pink-100 text-pink-400 rounded-full flex-1 py-4 font-semibold hover:bg-pink-50 transition-colors text-center"
      >
        Buy Now
      </button>
    </div>
  );
}
