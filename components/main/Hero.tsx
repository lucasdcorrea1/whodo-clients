"use client";

import React from "react";

const Hero = () => {
  const handleContactClick = () => {
    if (typeof window !== "undefined") {
      window.location.href = "/consultoria";
    }
  };

  return (
    <div className="relative z-20 w-full min-h-screen flex flex-col items-center justify-center text-center px-6 sm:px-8 lg:px-16">
      {/* Main Content */}
      <div className="max-w-3xl relative z-10">
        {/* Título Principal */}
        <h1 className="text-5xl sm:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-800 to-purple-700 leading-[1.2]">
          Consultoria de TI que Transforma Negócios
        </h1>

        {/* Texto Secundário */}
        <p className="mt-4 text-lg sm:text-xl text-gray-300 leading-relaxed">
          Estratégias sob medida para otimizar sua tecnologia, reduzir custos e
          aumentar a eficiência. Resultados reais, feitos para durar.
        </p>

        {/* Botão de Ação */}
        <button
          onClick={handleContactClick}
          className="mt-8 py-4 px-10 bg-gradient-to-r from-blue-500 to-cyan-500 text-white text-lg font-semibold rounded-md shadow-lg hover:shadow-xl hover:scale-105 transform transition duration-300"
          aria-label="Solicitar consultoria agora"
        >
          Solicitar Consultoria Agora
        </button>
      </div>

      {/* Elementos Decorativos */}
      <div className="absolute inset-0 pointer-events-none z-0">
        {/* Círculo Superior Direito */}
        <div className="absolute top-12 right-12 w-48 h-48 bg-gradient-to-r from-blue-800 to-purple-700 rounded-full blur-2xl opacity-20"></div>

        {/* Círculo Inferior Esquerdo */}
        <div className="absolute bottom-12 left-12 w-56 h-56 bg-gradient-to-r from-purple-900 to-blue-800 rounded-full blur-2xl opacity-25"></div>
      </div>
    </div>
  );
};

export default Hero;
