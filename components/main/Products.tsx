"use client";

import React from "react";
import { Product_data } from "@/constants";
import { useNotification } from "@/contexts/NotificationContext";
import axios from "axios";
import { motion } from "framer-motion";
import { slideInFromTop } from "@/utils/motion";
import { SparklesIcon } from "@heroicons/react/24/solid";

const Products = () => {
  const { showNotification } = useNotification();

  const handlePurchase = async (value: number) => {
    const token = localStorage.getItem("token");

    if (!token) {
      showNotification("Você precisa estar logado para realizar a compra.", "warning");
      return;
    }

    try {
      await axios.post(
        "https://apihml.codecrafterrs.com.br/api/v1/order/subscription",
        { value },
        {
          headers: {
            accept: "*/*",
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      showNotification("Compra realizada com sucesso!", "success");
    } catch (error: any) {
      // Garantindo que 'error' seja tratado como objeto esperado
      const errorMessage =
        error?.response?.data?.message || "Tente novamente.";
      showNotification(`Erro ao realizar a compra: ${errorMessage}`, "error");
    }
  };

  return (
    <section
      className="flex flex-col items-center justify-center gap-8 pt-24 pb-12 relative overflow-hidden min-h-screen px-4 lg:px-8"
    >
      <motion.div
        variants={slideInFromTop}
        className="flex items-center py-2 px-3 border border-[#7042f88b] opacity-90 rounded-lg bg-black/50 mb-8"
      >
        <SparklesIcon className="text-[#b49bff] mr-2 h-5 w-5" />
        <h1
          id="products"
          className="text-lg font-semibold text-white">
          Nossos Produtos

        </h1>
      </motion.div>
      <div
        className="z-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-6xl">
        {Product_data.map((product, index) => (
          <div
            key={index}
            className={`p-6 sm:p-8 rounded-xl flex flex-col items-center text-center backdrop-blur-md transition-all duration-300 ${index === 1
              ? "bg-gradient-to-r from-purple-600 via-purple-500 to-indigo-600 text-white shadow-lg transform scale-105 border-2 border-purple-500"
              : "bg-white/10 hover:bg-white/20 text-gray-50"
              }`}
          >
            <img
              src={product.Image}
              alt={product.skill_name}
              width={product.width}
              height={product.height}
              className={`rounded-lg mb-4 sm:mb-6 max-h-40 sm:max-h-48 object-cover w-full ${index === 1 ? "shadow-xl" : ""
                }`}
            />
            <h3
              className={`text-lg sm:text-xl lg:text-2xl font-semibold mb-2 sm:mb-4 leading-snug ${index === 1 ? "text-yellow-300" : "text-gray-50"
                }`}
            >
              {product.skill_name}
            </h3>
            <p className="text-gray-300 text-sm sm:text-base leading-relaxed mb-4 sm:mb-6">
              {product.description}
            </p>
            <p className="text-gray-200 text-lg font-medium mb-4">
              R$ {product.value.toFixed(2)}
            </p>
            <button
              onClick={() => handlePurchase(product.value)}
              className={`px-4 sm:px-6 py-2 sm:py-3 rounded-full text-sm sm:text-base font-medium transition-colors duration-300 relative ${index === 1
                ? "bg-yellow-400 hover:bg-yellow-500 text-black"
                : "bg-gradient-to-r from-blue-500 to-indigo-600 text-white hover:from-blue-600 hover:to-indigo-700"
                }`}
            >
              {product.action}
            </button>
          </div>
        ))}
      </div>

      <div className="absolute inset-0 opacity-30 flex items-center justify-center bg-cover">
        <video
          className="w-full h-full object-cover"
          preload="none"
          playsInline
          loop
          muted
          autoPlay
          src="/cards-video.webm"
        />
      </div>
    </section>
  );
};

export default Products;
