"use client";
import React from "react";
import { motion } from "framer-motion";
import {
  slideInFromLeft,
  slideInFromRight,
  slideInFromTop,
} from "@/utils/motion";
import { CheckBadgeIcon } from "@heroicons/react/24/solid";

const ProductsData = () => {
  return (
    <div className="w-full flex flex-col items-center justify-center px-4 py-6 mt-8">
      <motion.div
        variants={slideInFromTop}
        className="flex items-center py-2 px-3 border border-[#7042f88b] opacity-90 rounded-lg bg-black/50"
      >
        <CheckBadgeIcon className="text-[#b49bff] mr-2 h-4 w-4" />
        <h1 className="Welcome-text text-sm text-gray-200">
          Inovação e Estratégia ao Seu Alcance
        </h1>
      </motion.div>
      <motion.div
        variants={slideInFromLeft(0.5)}
        className="text-xl text-white font-semibold mt-4 text-center leading-snug"
      >
        Soluções de E-commerce Sob Medida
      </motion.div>
      <motion.div
        variants={slideInFromRight(0.5)}
        className="text-sm text-gray-300 mt-3 text-center leading-relaxed max-w-2xl"
      >
        Oferecemos plataformas completas e personalizadas para alavancar seu
        negócio online com eficiência e profissionalismo.
      </motion.div>
    </div>
  );
};

export default ProductsData;
