import {
  Backend_skill,
  Frontend_skill,
  Full_stack,
  Product_data,
} from "@/constants";
import React from "react";
import SkillDataProvider from "../sub/SkillDataProvider";
import SkillText from "../sub/SkillText";
import SkillTextAWS from "../sub/SkillTextAWS";
import SkillTextWhodo from "../sub/SkillTextWhodo";

const Products = () => {
  return (
    <section
      id="products"
      className="flex flex-col items-center justify-center gap-8 py-12 relative overflow-hidden min-h-screen" // Adicionado min-h-screen
      style={{ transform: "scale(0.9)" }}
    >
      <SkillText />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-10 px-6 w-full max-w-6xl">
        {Product_data.map((product, index) => (
          <div
            key={index}
            className="p-8 rounded-xl flex flex-col items-center text-center backdrop-blur-md bg-white/10 hover:bg-white/20 transition-all duration-300"
          >
            <img
              src={product.Image}
              alt={product.skill_name}
              width={product.width}
              height={product.height}
              className="rounded-lg mb-6 max-h-48 object-cover"
            />
            <h3 className="text-2xl font-semibold text-gray-50 mb-4 leading-normal">
              {product.skill_name}
            </h3>
            <p className="text-gray-300 text-base leading-relaxed mb-6">
              {product.description}
            </p>
            <button className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-6 py-3 rounded-full text-base font-medium hover:from-blue-600 hover:to-indigo-700 transition-colors duration-300">
              {product.action}
            </button>
          </div>
        ))}
      </div>

      <div className="w-full h-full absolute">
        <div className="w-full h-full z-[-10] opacity-30 absolute flex items-center justify-center bg-cover">
          <video
            className="w-full h-auto"
            preload="false"
            playsInline
            loop
            muted
            autoPlay
            src="/cards-video.webm"
          />
        </div>
      </div>
    </section>
  );
};

export default Products;
