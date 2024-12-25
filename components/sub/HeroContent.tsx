"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { SparklesIcon } from "@heroicons/react/24/solid";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/swiper-bundle.css";

const newsArray = [
  {
    title: "CodeCrafterrs",
    title2: "20% OFF",
    content: "Inovação para Seu E-commerce",
    content2: "Ganhe 20% de desconto no primeiro mês de assinatura",
    content3: "Aproveite agora e impulsione suas vendas online com o melhor custo-benefício!",
  },
  {
    title: "Venda Mais",
    title2: "Frete Grátis",
    content: "Com soluções criadas para o seu negócio",
    content2: "Frete grátis para novas lojas cadastradas este mês",
    content3: "Ofereça mais valor aos seus clientes com frete grátis em todas as compras!",
  },
  {
    title: "Automatize Suas Vendas",
    title2: "Consultoria Grátis",
    content: "Tecnologia que trabalha por você",
    content2: "Obtenha uma consultoria gratuita ao assinar o plano premium",
    content3: "Descubra como automatizar processos e aumentar sua produtividade com nossa consultoria gratuita.",
  },
];

const newsInterval = 3900;

const HeroContent = () => {
  const [newsIndex, setNewsIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setNewsIndex((prevIndex) => (prevIndex + 1) % newsArray.length);
    }, newsInterval);

    return () => clearInterval(interval);
  }, []);

  const scrollToProducts = () => {
    const productsSection = document.querySelector("#products");
    if (productsSection) {
      productsSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div
      className="relative flex flex-col lg:flex-row items-center justify-between w-full px-4 sm:px-6 lg:px-16 gap-6 lg:gap-12 overflow-hidden" // overflow-hidden aplicado
      style={{
        zIndex: 20,
        position: "relative",
        height: "100vh", // Garante que a seção ocupe a tela inteira
      }}
    >
      {/* Texto */}
      <div className="flex flex-col gap-4 lg:gap-6 items-center lg:items-start text-center lg:text-left">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center py-1 px-3 border border-[#7042f88b] bg-black/50 opacity-90 rounded-lg"
        >
          <SparklesIcon className="text-[#b49bff] mr-2 h-5 w-5" />
          <div className="text-xs sm:text-sm text-white">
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
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-tight">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500">
              {newsArray[newsIndex].title}
            </span>{" "}
            {newsArray[newsIndex].content}
          </h1>
          <p className="text-sm sm:text-base lg:text-lg text-gray-300 mt-2">
            {newsArray[newsIndex].content3}
          </p>
        </motion.div>

        <div className="mt-auto w-full flex justify-center lg:justify-start">
          <motion.button
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            onClick={scrollToProducts}
            className="py-2 px-5 sm:px-6 bg-gradient-to-r from-blue-500 to-purple-500 text-white text-center rounded-lg hover:opacity-90 transition duration-300 text-sm sm:text-base"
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
        className="w-full max-w-xs sm:max-w-sm lg:max-w-lg"
      >
        <Swiper
          spaceBetween={0} // Reduz o espaçamento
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
              className="object-cover w-full rounded-lg shadow-lg max-h-[300px] sm:max-h-[350px] lg:max-h-[400px] aspect-video"
            />
          </SwiperSlide>
          <SwiperSlide>
            <img
              src="/Product03.png"
              alt="Produto"
              className="object-cover w-full rounded-lg shadow-lg max-h-[300px] sm:max-h-[350px] lg:max-h-[400px] aspect-video"
            />
          </SwiperSlide>
        </Swiper>
      </motion.div>
    </div>
  );
};

export default HeroContent;
