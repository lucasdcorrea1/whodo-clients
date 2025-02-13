"use client";

import React from "react";
import { useRouter } from "next/navigation";

const HomeInfo = () => {
  const router = useRouter();

  return (
    // Aumentei o padding inferior de pb-12 para pb-32 para dar mais espaço.
    <div className="relative z-20 w-full pb-32">
      {/* Seção Principal */}
      <div className="relative flex flex-col items-center justify-center w-full min-h-screen px-6 sm:px-8 lg:px-16 z-10 text-center overflow-visible">
        {/* Título e Descrição */}
        <h1 className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-purple-700 leading-tight sm:leading-snug p-2">
          Inovação Digital para sua Empresa
        </h1>
        <p className="mt-4 text-base sm:text-lg text-gray-300 max-w-2xl mx-auto">
          Liberte o potencial digital do seu negócio com soluções inovadoras que transformam ideias em realidade. Otimize processos, integre novas tecnologias e prepare sua empresa para o futuro.
        </p>

        {/* Botão de Ação */}
        <button
          onClick={() => router.push("/solutions")}
          className="mt-8 py-3 px-8 bg-gradient-to-r from-purple-600 to-purple-800 text-white font-semibold text-base sm:text-lg rounded-full shadow-lg hover:shadow-xl hover:opacity-95 transition-all duration-300 relative overflow-hidden"
          aria-label="Conheça nossas soluções"
        >
          <span className="absolute inset-0 bg-gradient-to-r from-purple-700 to-purple-900 opacity-0 hover:opacity-20 transition-opacity duration-300"></span>
          Conheça nossas soluções
        </button>
      </div>

      {/* Elementos Decorativos */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-0 left-1/4 w-40 h-40 bg-purple-500 rounded-full blur-3xl opacity-30"></div>
        <div className="absolute top-1/3 right-1/4 w-32 h-32 bg-purple-600 rounded-full blur-3xl opacity-30"></div>
        <div className="absolute bottom-0 left-1/3 w-48 h-48 bg-purple-700 rounded-full blur-3xl opacity-30"></div>
      </div>
    </div>
  );
};

export default HomeInfo;
