"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { SparklesIcon } from "@heroicons/react/24/solid";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/swiper-bundle.css";
import Lottie from "lottie-react";
import astronautAnimation from "@/animations/astronaut.json";

const newsArray = [
  {
    title: "CodeCrafterrs",
    title2: "20% OFF",
    content: "Inovação para Seu E-commerce",
    content2: "Desconto no 1º mês",
    content3: "Aproveite agora e impulsione suas vendas online com o melhor custo-benefício!",
  },
  {
    title: "Venda Mais",
    title2: "Frete Grátis",
    content: "Com soluções criadas para o seu negócio",
    content2: "Frete grátis neste mês",
    content3: "Ofereça mais valor aos seus clientes com frete grátis em todas as compras!",
  },
  {
    title: "Automatize Suas Vendas",
    title2: "Consultoria Grátis",
    content: "Tecnologia que trabalha por você",
    content2: "Consultoria gratuita",
    content3: "Descubra como automatizar processos e aumentar sua produtividade com nossa consultoria gratuita.",
  },
];

const newsInterval = 3900;

const HeroContent = () => {
  const [newsIndex, setNewsIndex] = useState(0);

  useEffect(() => {
    const newsTimer = setInterval(() => {
      setNewsIndex((prevIndex) => (prevIndex + 1) % newsArray.length);
    }, newsInterval);

    return () => clearInterval(newsTimer);
  }, []);

  const handleScrollToProducts = () => {
    if (typeof window !== "undefined") {
      const element = document.querySelector("#products");
      if (element) {
        const isMobile = window.innerWidth <= 768; // Verifica se está no mobile
        const offset = isMobile ? -100 : -50; // Ajusta a posição no scroll
        const elementPosition = element.getBoundingClientRect().top + window.scrollY;
        const offsetPosition = elementPosition + offset;

        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth",
        });
      }
    }
  };

  return (
    <div
      className="relative flex flex-col lg:flex-row items-center lg:items-start justify-center lg:justify-between w-full px-4 sm:px-6 lg:px-16 gap-6 min-h-screen"
      style={{
        zIndex: 20,
        position: "relative",
      }}
    >
      {/* Texto de Notícias */}
      <div className="flex flex-col gap-4 lg:gap-6 items-center lg:items-start text-center lg:text-left w-full lg:w-1/2">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center py-1 px-3 border border-[#7042f88b] bg-black/50 opacity-90 rounded-lg"
        >
          <SparklesIcon className="text-[#b49bff] mr-2 h-5 w-5" />
          <div className="text-xs sm:text-sm text-white break-words">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 font-semibold mr-2">
              {newsArray[newsIndex].title2}
            </span>
            {newsArray[newsIndex].content2}
          </div>
        </motion.div>

        <motion.div
          key={newsIndex}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col max-w-full sm:max-w-md lg:max-w-lg"
        >
          <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white leading-tight break-words">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 break-words">
              {newsArray[newsIndex].title}
            </span>{" "}
            {newsArray[newsIndex].content}
          </h1>
          <p className="text-xs sm:text-sm lg:text-base text-gray-300 mt-2 break-words">
            {newsArray[newsIndex].content3}
          </p>
        </motion.div>

        <div className="mt-4 w-full flex justify-center lg:justify-start">
          <motion.button
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            onClick={handleScrollToProducts}
            className="py-2 px-4 sm:px-5 bg-gradient-to-r from-blue-500 to-purple-500 text-white text-center rounded-lg hover:opacity-90 transition duration-300 text-xs sm:text-sm break-words"
          >
            Comece e venda mais!
          </motion.button>
        </div>
      </div>

      {/* Carrossel */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="relative w-full lg:w-1/2 max-w-xs sm:max-w-sm lg:max-w-lg mt-8 lg:mt-0"
      >
        <Swiper
          modules={[Autoplay, Pagination]}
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
            <div className="relative">
              <video
                src="/video04.mp4"
                autoPlay
                muted
                loop
                playsInline
                className="object-cover w-full h-[200px] sm:h-[280px] lg:h-[350px] rounded-lg shadow-lg"
              />
              <div className="absolute top-2 right-2 w-12 h-12 sm:w-16 sm:h-16 lg:w-20 lg:h-20">
                <Lottie animationData={astronautAnimation} loop />
              </div>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <img
              src="/product06.png"
              alt="Produto"
              className="object-cover w-full h-[200px] sm:h-[280px] lg:h-[350px] rounded-lg shadow-lg"
            />
          </SwiperSlide>
        </Swiper>
      </motion.div>
    </div>
  );
};

export default HeroContent;
