"use client";
import React from "react";

import { motion } from "framer-motion";
import { slideInFromTop } from "@/utils/motion";
import Image from "next/image";

const Encryption = () => {
  return (
    <div className="relative w-full min-h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* Vídeo de fundo */}
      <video
        loop
        muted
        autoPlay
        playsInline
        preload="false"
        className="absolute inset-0 w-full h-full object-cover z-[1] pointer-events-none"
      >
        <source src="/encryption.webm" type="video/webm" />
      </video>

      {/* Conteúdo */}
      <div className="relative flex flex-col items-center justify-center text-center z-[20] w-full px-4 md:px-8 lg:px-12">
        {/* Título principal */}
        <motion.div
          variants={slideInFromTop}
          className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-medium text-gray-200 mb-8 mt-4" // Subido um pouco mais
        >
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500">
            CodeCrafterrs
          </span>{" "}
          &{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500">
            Signa
          </span>{" "}
          LGPD em Ação
        </motion.div>

        {/* Cadeado e Guardião */}
        <div className="flex flex-col items-center justify-center mb-12">
          {/* Imagens do cadeado */}
          <div className="flex flex-col items-center group cursor-pointer">
            <Image
              src="/LockTop.png"
              alt="Lock top"
              width={50}
              height={50}
              className="w-10 md:w-12 lg:w-14 translate-y-2 md:translate-y-3 transition-all duration-200 group-hover:translate-y-6 md:group-hover:translate-y-8"
            />
            <Image
              src="/LockMain.png"
              alt="Lock Main"
              width={70}
              height={70}
              className="z-10 w-14 md:w-16 lg:w-20"
            />
          </div>

          {/* Texto "Guardião" */}
          <div className="Welcome-box px-4 py-2 z-[2] mt-4 border border-[#7042f88b] opacity-90 rounded-md text-center">
            <a
              href="https://www.instagram.com/signa.juris/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <h1 className="Welcome-text text-xs md:text-sm lg:text-base">
                Guardião
              </h1>
            </a>
          </div>
        </div>

        {/* Texto adicional */}
        <div className="text-sm md:text-base lg:text-lg font-medium text-gray-300 leading-snug mt-8"> {/* Ajustado mais para baixo */}
          Protegemos seus dados com excelência jurídica. Sua segurança, nossa
          prioridade.
        </div>
      </div>
    </div>
  );
};

export default Encryption;
