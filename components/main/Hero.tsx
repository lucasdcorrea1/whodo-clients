"use client";

import React, { useState } from "react";
import HeroContent from "../sub/HeroContent";
import Lottie from "lottie-react";
import scrollAnimation from "@/animations/scroll.json"; // Certifique-se de adicionar sua animação JSON aqui

const Hero = () => {
  const [isScrolling, setIsScrolling] = useState(false);

  const handleRedirection = (path: string) => {
    if (path.startsWith("#")) {
      // Se for uma âncora na mesma página
      const element = document.querySelector(path); 
      if (element) {
        setIsScrolling(true); // Exibir animação
        const offset = -80; // Ajuste para empurrar o conteúdo para baixo
        const elementPosition =
          element.getBoundingClientRect().top + window.scrollY;
        const offsetPosition = elementPosition + offset;

        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth",
        });

        // Remover animação após 1 segundo
        setTimeout(() => setIsScrolling(false), 1000);
      }
    } else {
      // Se for uma rota para outra página
      window.location.href = path;
    }
  };

  return (
    <div className="relative z-20 w-full pb-12">
      {/* Seção Principal */}
      <div className="relative flex flex-col items-center justify-center w-full min-h-screen px-6 sm:px-8 lg:px-16 z-10">
        {/* Texto Principal */}
        <div className="text-center">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-500 leading-normal sm:leading-tight">
            Transforme Seu Negócio Online
          </h1>
          <p className="mt-4 text-lg sm:text-xl text-gray-300 max-w-2xl mx-auto">
            A plataforma ideal para criar, gerenciar e expandir sua loja virtual
            com facilidade e eficiência.
          </p>

          {/* Botões de Ação */}
          <div className="mt-6 flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => handleRedirection("#news")}
              className="py-3 px-6 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg text-white font-semibold hover:opacity-90 transition-all duration-300 z-20"
            >
              Saiba Mais
            </button>
            <button
              onClick={() => handleRedirection("/consultoria")}
              className="py-3 px-6 bg-gray-800 border border-gray-600 rounded-lg text-gray-300 font-semibold hover:bg-gray-700 hover:text-white transition-all duration-300 z-20"
            >
              Fale com um Consultor
            </button>
          </div>
        </div>
      </div>

      {/* Exibição da Animação de Scroll */}
      {isScrolling && (
        <div className="fixed inset-0 flex items-center justify-center z-50 bg-black/50">
          <Lottie animationData={scrollAnimation} style={{ width: 200, height: 200 }} />
        </div>
      )}

      {/* Seção de Conteúdo */}
      <div id="news" className="relative">
        <HeroContent />
      </div>

      {/* Elementos Decorativos */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-0 left-1/4 w-40 h-40 bg-purple-500 rounded-full blur-3xl opacity-30"></div>
        <div className="absolute top-1/3 right-1/4 w-32 h-32 bg-blue-500 rounded-full blur-3xl opacity-30"></div>
        <div className="absolute bottom-0 left-1/3 w-48 h-48 bg-indigo-500 rounded-full blur-3xl opacity-30"></div>
      </div>
    </div>
  );
};

export default Hero;
