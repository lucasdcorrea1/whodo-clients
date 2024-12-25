"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { SparklesIcon } from "@heroicons/react/24/solid";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/swiper-bundle.css"; // Importando o CSS do swiper

const newsArray = [
  {
    title: "CodeCrafterrs",
    title2: "20% OFF",
    content: "Inovação para Seu E-commerce",
    content2: "Ganhe 20% de desconto no primeiro mês de assinatura",
  },
  {
    title: "Venda Mais",
    title2: "Frete Grátis",
    content: "Com soluções criadas para o seu negócio",
    content2: "Frete grátis para novas lojas cadastradas este mês",
  },
  {
    title: "Automatize Suas Vendas",
    title2: "Consultoria Grátis",
    content: "Tecnologia que trabalha por você",
    content2: "Obtenha uma consultoria gratuita ao assinar o plano premium",
  },
  {
    title: "Cresça com Eficiência",
    title2: "Upgrade Grátis",
    content: "A plataforma perfeita para escalar seu e-commerce",
    content2: "Faça upgrade para o plano empresarial sem custos adicionais",
  },
  {
    title: "Insights Avançados",
    title2: "Análise Grátis",
    content: "Descubra novas oportunidades com dados inteligentes",
    content2: "Receba análises gratuitas para otimizar suas vendas",
  },
  {
    title: "Suporte Premium",
    title2: "24/7 Suporte",
    content: "Acompanhamos você em cada etapa do crescimento",
    content2: "Suporte dedicado 24/7 para todos os planos premium",
  },
];

const newsInterval = 3900; // Intervalo entre as notícias em ms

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
      className="relative flex flex-col lg:flex-row items-center justify-between w-full px-4 sm:px-8 lg:px-16 gap-8 lg:gap-12"
      style={{
        zIndex: 20,
        position: "relative",
      }}
    >
      {/* Texto */}
      <div className="relative flex flex-col gap-4 lg:gap-6 items-center lg:items-start text-center lg:text-left">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center py-1 px-3 border border-[#7042f88b] bg-black/50 opacity-90 rounded-lg"
        >
          <SparklesIcon className="text-[#b49bff] mr-2 h-5 w-5" />
          <div className="text-xs sm:text-sm text-white flex">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 font-semibold mr-2">
              {newsArray[newsIndex].title2}
            </span>
            <span>{newsArray[newsIndex].content2}</span>
          </div>
        </motion.div>

        <motion.div
          key={newsIndex}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          style={{
            minHeight: "60px", // Define um tamanho mínimo para evitar oscilações
          }}
        >
          <h1 className="text-2xl sm:text-3xl lg:text-5xl font-bold text-white leading-snug">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500">
              {newsArray[newsIndex].title}
            </span>{" "}
            {newsArray[newsIndex].content}
          </h1>
        </motion.div>

        <motion.p
          key={`${newsIndex}-desc`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          style={{
            minHeight: "40px", // Define um tamanho mínimo para evitar oscilações
          }}
          className="text-sm sm:text-base lg:text-lg text-gray-300 leading-relaxed max-w-xs sm:max-w-md lg:max-w-lg"
        >
          Entregamos a plataforma perfeita para sua marca. Fácil de personalizar,
          pronta para vender e feita para crescer com você.
        </motion.p>

        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          onClick={scrollToProducts}
          className="py-2 px-5 sm:px-6 bg-gradient-to-r from-blue-500 to-purple-500 text-white text-center rounded-lg hover:opacity-90 transition-all duration-300 text-sm sm:text-base"
        >
          Comece e venda mais!
        </motion.button>
      </div>

      {/* Carrossel de Vídeo e Imagens */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="relative w-full max-w-sm sm:max-w-md lg:max-w-xl flex justify-center items-center"
        style={{
          margin: "0 auto",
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
