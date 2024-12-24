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
      className="relative flex flex-col lg:flex-row items-center justify-between w-full px-6 sm:px-8 lg:px-16 gap-8 lg:gap-12"
      style={{
        zIndex: 20, // Prioridade máxima para garantir que fique acima de tudo
        position: "relative",
      }}
    >
      {/* Texto */}
      <div className="relative flex flex-col gap-4 lg:gap-6 items-start text-center lg:text-left">
        <motion.div
          variants={slideInFromTop}
          className="flex items-center py-2 px-4 border border-[#7042f88b] bg-black/50 opacity-90 rounded-lg"
        >
          <SparklesIcon className="text-[#b49bff] mr-2 h-5 w-5" />
          <h1 className="text-sm text-white">
            Venda mais com tecnologia, cresça com eficiência
          </h1>
        </motion.div>

        <motion.h1
          variants={slideInFromLeft(0.5)}
          className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight"
        >
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500">
            CodeCrafterrs
          </span>{" "}
          Seu <span className="whitespace-nowrap">E-commerce</span> Pronto para
          Crescer
        </motion.h1>

        <motion.p
          variants={slideInFromLeft(0.8)}
          className="text-base sm:text-lg text-gray-300 leading-relaxed"
        >
          Entregamos a plataforma perfeita para sua marca. Fácil de personalizar,
          pronta para vender e feita para crescer com você.
        </motion.p>

        <motion.button
          onClick={scrollToProducts}
          variants={slideInFromLeft(1)}
          className="py-2 px-6 bg-gradient-to-r from-blue-500 to-purple-500 text-white text-center rounded-lg hover:opacity-90 transition-all duration-300"
        >
          Comece e venda mais!
        </motion.button>
      </div>

      {/* Carrossel de Vídeo e Imagens */}
      <motion.div
        variants={slideInFromRight(0.8)}
        className="relative w-full max-w-lg"
        style={{
          marginTop: "-20px", // Subindo o vídeo para melhor alinhamento
        }}
      >
        <Swiper
          spaceBetween={10}
          slidesPerView={1}
          autoplay={{
            delay: 4000, // Tempo de espera entre cada slide
            disableOnInteraction: false, // Permite que o carrossel continue após interação
          }}
          loop={true} // Faz com que o carrossel seja infinito
          pagination={{ clickable: true }} // Permite que a navegação por pontos seja clicável
        >
          <SwiperSlide>
            <video
              src="/video04.mp4"
              autoPlay
              muted
              loop
              playsInline
              className="object-contain w-full max-h-[500px] rounded-lg shadow-lg"
            />
          </SwiperSlide>
          <SwiperSlide>
            <img
              src="/Product03.png" // Usando a imagem Product02.png
              alt="Produto 2"
              className="object-contain w-full max-h-[500px] rounded-lg shadow-lg"
            />
          </SwiperSlide>
          {/* Adicione mais slides conforme necessário */}
        </Swiper>
      </motion.div>
    </div>
  );
};

export default HeroContent;
