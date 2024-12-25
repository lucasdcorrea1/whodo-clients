"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  slideInFromLeft,
  slideInFromRight,
  slideInFromTop,
} from "@/utils/motion";
import { SparklesIcon } from "@heroicons/react/24/solid";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/swiper-bundle.css"; // Importando o CSS do swiper

const HeroContent = () => {
  const scrollToProducts = () => {
    const productsSection = document.querySelector("#products");
    if (productsSection) {
      productsSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div
      className="relative flex flex-col lg:flex-row items-center justify-between w-full px-4 sm:px-8 lg:px-16 gap-8 lg:gap-12"
      style={{
        zIndex: 20,
        position: "relative",
      }}
    >
      {/* Texto */}
      <div className="relative flex flex-col gap-4 lg:gap-6 items-center lg:items-start text-center lg:text-left">
        <motion.div
          variants={slideInFromTop}
          className="flex items-center py-1 px-3 border border-[#7042f88b] bg-black/50 opacity-90 rounded-lg"
        >
          <SparklesIcon className="text-[#b49bff] mr-2 h-5 w-5" />
          <h1 className="text-xs sm:text-sm text-white">
            Venda mais com tecnologia, cresça com eficiência
          </h1>
        </motion.div>

        <motion.h1
          variants={slideInFromLeft(0.5)}
          className="text-2xl sm:text-3xl lg:text-5xl font-bold text-white leading-snug"
        >
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500">
            CodeCrafterrs
          </span>{" "}
          Seu <span className="whitespace-nowrap">E-commerce</span> Pronto para
          Crescer
        </motion.h1>

        <motion.p
          variants={slideInFromLeft(0.8)}
          className="text-sm sm:text-base lg:text-lg text-gray-300 leading-relaxed max-w-xs sm:max-w-md lg:max-w-lg"
        >
          Entregamos a plataforma perfeita para sua marca. Fácil de personalizar,
          pronta para vender e feita para crescer com você.
        </motion.p>

        <motion.button
          onClick={scrollToProducts}
          variants={slideInFromLeft(1)}
          className="py-2 px-5 sm:px-6 bg-gradient-to-r from-blue-500 to-purple-500 text-white text-center rounded-lg hover:opacity-90 transition-all duration-300 text-sm sm:text-base"
        >
          Comece e venda mais!
        </motion.button>
      </div>

      {/* Carrossel de Vídeo e Imagens */}
      <motion.div
        variants={slideInFromRight(0.8)}
        className="relative w-full max-w-sm sm:max-w-md lg:max-w-xl flex justify-center items-center"
        style={{
          margin: "0 auto", // Centraliza o container horizontalmente
        }}
      >
        <Swiper
          spaceBetween={10}
          slidesPerView={1}
          autoplay={{
            delay: 4000,
            disableOnInteraction: false,
          }}
          loop={true}
          pagination={{ clickable: true }}
        >
          <SwiperSlide>
            <video
              src="/video04.mp4"
              autoPlay
              muted
              loop
              playsInline
              className="object-cover w-[90%] sm:w-[80%] lg:w-[70%] rounded-lg shadow-lg max-h-[150px] sm:max-h-[250px] lg:max-h-[300px] aspect-video mx-auto"
            />
          </SwiperSlide>
          <SwiperSlide>
            <img
              src="/Product03.png"
              alt="Produto 2"
              className="object-cover w-[90%] sm:w-[80%] lg:w-[70%] rounded-lg shadow-lg max-h-[150px] sm:max-h-[250px] lg:max-h-[300px] aspect-video mx-auto"
            />
          </SwiperSlide>
        </Swiper>
      </motion.div>
    </div>
  );
};

export default HeroContent;
