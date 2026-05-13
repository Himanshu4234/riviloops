"use client";

import Link from "next/link";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import React from "react";

type Props = {
  id: string;
  title: string;
  price: string;
  image: string;
};

export default function ProductCard({ id, title, price, image }: Props) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 20 });

  // Rotate between -15 and 15 degrees based on mouse position
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <Link href={`/product/${id}`} className="group block" style={{ perspective: "1000px" }}>
      <motion.div 
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        whileHover={{ scale: 1.05 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className="bg-white/80 backdrop-blur-md rounded-3xl shadow-lg border border-white/50 hover:shadow-2xl hover:shadow-pink-200/50 overflow-hidden relative"
      >
        <div style={{ transform: "translateZ(30px)" }}>
          <img
            src={image}
            alt={title}
            className="w-full h-72 object-cover rounded-t-3xl"
          />
        </div>

        <div className="p-6" style={{ transform: "translateZ(40px)" }}>
          <h3 className="font-bold text-xl text-gray-900">{title}</h3>
          <p className="mt-2 text-gray-600 font-medium">{price}</p>

          <button className="mt-5 w-full py-3 bg-gray-900 text-white rounded-xl font-semibold shadow-md group-hover:bg-gradient-to-r group-hover:from-pink-500 group-hover:to-purple-500 transition-all duration-300">
            View Details
          </button>
        </div>
      </motion.div>
    </Link>
  );
}