import {
  Backend_skill,
  Frontend_skill,
  Full_stack,
  Product_data,
} from "@/constants";
import React from "react";
import SkillText from "../sub/SkillText";

const Products = () => {
  return (
    <section
      id="products"
      className="flex flex-col items-center justify-center gap-8 py-12 relative overflow-hidden min-h-screen px-4 lg:px-8"
    >
      {/* Texto de introdução */}
      <SkillText />

      {/* Grid de produtos */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-6xl">
        {Product_data.map((product, index) => (
          <div
            key={index}
            className="p-6 sm:p-8 rounded-xl flex flex-col items-center text-center backdrop-blur-md bg-white/10 hover:bg-white/20 transition-all duration-300"
          >
            <img
              src={product.Image}
              alt={product.skill_name}
              width={product.width}
              height={product.height}
              className="rounded-lg mb-4 sm:mb-6 max-h-40 sm:max-h-48 object-cover w-full"
            />
            <h3 className="text-lg sm:text-xl lg:text-2xl font-semibold text-gray-50 mb-2 sm:mb-4 leading-snug sm:leading-normal">
              {product.skill_name}
            </h3>
            <p className="text-gray-300 text-sm sm:text-base leading-relaxed mb-4 sm:mb-6">
              {product.description}
            </p>
            <button className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-full text-sm sm:text-base font-medium hover:from-blue-600 hover:to-indigo-700 transition-colors duration-300">
              {product.action}
            </button>
          </div>
        ))}
      </div>

      {/* Vídeo de fundo */}
      <div className="absolute inset-0 z-[-10] opacity-30 flex items-center justify-center bg-cover">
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
