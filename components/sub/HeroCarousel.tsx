"use client";

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react"; // Importando os componentes necessários
import { Autoplay } from "swiper"; // Importando o módulo autoplay
import "swiper/swiper-bundle.css"; // Importando o CSS do Swiper

const HeroContent = () => {
  return (
    <div className="relative flex flex-col lg:flex-row items-center justify-between w-full px-6 sm:px-8 lg:px-16 gap-8 lg:gap-12">
      {/* Texto */}
      <div className="relative flex flex-col gap-4 lg:gap-6 items-start text-center lg:text-left">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500">
            CodeCrafterrs
          </span>{" "}
          Seu <span className="whitespace-nowrap">E-commerce</span> Pronto para Crescer
        </h1>
        <p className="text-base sm:text-lg text-gray-300 leading-relaxed">
          Entregamos a plataforma perfeita para sua marca. Fácil de personalizar,
          pronta para vender e feita para crescer com você.
        </p>
      </div>

      {/* Carrossel */}
      <div className="relative w-full max-w-lg mt-8 lg:mt-0">
        <Swiper
          spaceBetween={10}
          slidesPerView={1}
          autoplay={{
            delay: 3000, // Atraso de 3 segundos entre os slides
            disableOnInteraction: false, // Continua o autoplay mesmo após a interação
          }}
          loop={true} // Faz o carrossel ser infinito
          pagination={{ clickable: true }} // Habilita os pontos de navegação
          modules={[Autoplay]} // Inclui o módulo autoplay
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
              src="/Product02.png"
              alt="Produto 2"
              className="object-contain w-full max-h-[500px] rounded-lg shadow-lg"
            />
          </SwiperSlide>
          <SwiperSlide>
            <img
              src="/Product03.png"
              alt="Produto 3"
              className="object-contain w-full max-h-[500px] rounded-lg shadow-lg"
            />
          </SwiperSlide>
        </Swiper>
      </div>
    </div>
  );
};

export default HeroContent;
