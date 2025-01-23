"use client";

import React from "react";
import { useRouter } from "next/navigation";

const Hero = () => {
  const router = useRouter();

  const handleRedirection = (path: string) => {
    if (typeof window === "undefined" || typeof document === "undefined") {
      return; // Garante que o código só será executado no cliente
    }

    if (path.startsWith("#")) {
      const element = document.querySelector(path);
      if (element) {
        const isMobile = window.innerWidth <= 768;
        const offset = isMobile ? 80 : -80;

        const elementPosition =
          element.getBoundingClientRect().top + window.scrollY;
        const offsetPosition = elementPosition + offset;

        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth",
        });
      }
    } else {
      router.push(path);
    }
  };

  return (
    <div className="relative z-20 w-full pb-12">
      {/* Seção Principal */}
      <div className="relative flex flex-col items-center justify-center w-full min-h-screen px-6 sm:px-8 lg:px-16 z-10">
        {/* Texto Principal */}
        <div className="text-center">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-blue-600 leading-normal sm:leading-tight">
            Consultoria Especializada em TI
          </h1>
          <p className="mt-4 text-lg sm:text-xl text-gray-300 max-w-2xl mx-auto">
            Soluções completas para transformar sua área de TI. Gerenciamos seu
            time, otimizamos processos e garantimos resultados concretos para o
            sucesso do seu negócio.
          </p>

          {/* Botão de Ação */}
          <div className="mt-6">
            <button
              onClick={() => handleRedirection("/consultoria")}
              className="py-3 px-6 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg text-white font-semibold hover:opacity-90 transition-all duration-300 z-20"
              aria-label="Saiba Mais sobre nossa consultoria"
            >
              Entre em Contato
            </button>
          </div>
        </div>
      </div>

      {/* Elementos Decorativos */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-0 left-1/4 w-40 h-40 bg-purple-600 rounded-full blur-3xl opacity-40"></div>
        <div className="absolute top-1/3 right-1/4 w-32 h-32 bg-blue-600 rounded-full blur-3xl opacity-40"></div>
        <div className="absolute bottom-0 left-1/3 w-48 h-48 bg-indigo-700 rounded-full blur-3xl opacity-40"></div>
      </div>
    </div>
  );
};

export default Hero;
