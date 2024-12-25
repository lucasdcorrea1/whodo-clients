"use client";

import { Product_data } from "@/constants";
import React from "react";
import { motion } from "framer-motion";
import { SparklesIcon } from "@heroicons/react/24/solid";
import { slideInFromTop } from "@/utils/motion";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.6,
      staggerChildren: 0.2,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut",
    },
  },
};

const Products = () => {
  return (
    <motion.section
      className="flex flex-col items-center justify-center gap-8 pt-16 pb-12 relative min-h-screen px-4 lg:px-8"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={containerVariants}
    >
      {/* Título da Seção */}
      <motion.div
        variants={cardVariants}
        className="flex flex-col items-center text-center mb-8"
      >
        <h1
          id="products"
          className="text-3xl sm:text-4xl lg:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400"
        >
          Planos para sua Loja Virtual
        </h1>
        <p className="text-gray-400 text-sm sm:text-base lg:text-lg mt-2 max-w-2xl">
          Escolha o plano ideal para transformar seu negócio.
        </p>
      </motion.div>

      <motion.div
        className="z-20 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 w-full max-w-6xl"
        variants={containerVariants}
      >
        {Product_data.map((product, index) => (
          <motion.div
            key={index}
            className={`p-6 sm:p-8 rounded-xl flex flex-col items-center text-center backdrop-blur-md transition-all duration-300 ${
              index === 1
                ? "bg-gradient-to-r from-purple-600 via-purple-500 to-indigo-600 text-white shadow-xl transform scale-105 border-4 border-yellow-500"
                : "bg-white/10 hover:bg-white/20 text-gray-50 shadow-lg"
            }`}
            variants={cardVariants}
          >
            {/* Imagem do Produto */}
            <motion.img
              src={product.Image}
              alt={product.skill_name}
              width={product.width}
              height={product.height}
              className="rounded-lg mb-4 sm:mb-6 max-h-40 sm:max-h-48 object-cover w-full"
              whileHover={{ scale: 1.05 }}
            />
            {/* Título */}
            <h3
              className={`text-lg sm:text-xl lg:text-2xl font-semibold mb-2 sm:mb-4 ${
                index === 1 ? "text-yellow-300" : "text-gray-50"
              }`}
            >
              {product.skill_name}
            </h3>
            {/* Descrição */}
            <p className="text-gray-300 text-sm sm:text-base leading-relaxed mb-4 sm:mb-6">
              {product.description}
            </p>
            {/* Benefícios */}
            <ul className="text-left text-gray-300 text-sm sm:text-base mb-4 sm:mb-6 space-y-2">
              {product.benefits.map((benefit, idx) => (
                <li key={idx} className="flex items-center gap-2">
                  <span className="text-green-400">✔</span>
                  {benefit}
                </li>
              ))}
            </ul>
            {/* Valor */}
            <p
              className={`text-lg font-bold mb-4 ${
                index === 1 ? "text-yellow-400" : "text-gray-200"
              }`}
            >
              R$ {product.value.toFixed(2)}/mês
            </p>
            {/* Botão */}
            <motion.button
              className={`px-4 sm:px-6 py-2 sm:py-3 rounded-full text-sm sm:text-base font-medium transition-colors duration-300 ${
                index === 1
                  ? "bg-yellow-400 hover:bg-yellow-500 text-black"
                  : "bg-gradient-to-r from-blue-500 to-indigo-600 text-white hover:from-blue-600 hover:to-indigo-700"
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {product.action}
            </motion.button>
          </motion.div>
        ))}
      </motion.div>
    </motion.section>
  );
};

export default Products;
