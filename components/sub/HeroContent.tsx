"use client"; // Coloque isso no topo do arquivo

import React from "react";
import { motion } from "framer-motion";
import {
  slideInFromLeft,
  slideInFromRight,
  slideInFromTop,
} from "@/utils/motion";
import { SparklesIcon } from "@heroicons/react/24/solid";

const HeroContent = () => {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      className="flex flex-col-reverse lg:flex-row items-center justify-between w-full px-6 sm:px-12 lg:px-20 mt-20 lg:mt-0"
    >
      {/* Texto */}
      <div className="flex flex-col gap-5 items-start max-w-lg w-full text-center lg:text-left">
        <motion.div
          variants={slideInFromTop}
          className="flex items-center py-2 px-3 border border-[#7042f88b] opacity-90 rounded-lg bg-black/50"
        >
          <SparklesIcon className="text-[#b49bff] mr-2 h-5 w-5" />
          <h1 className="text-sm text-white">
            Venda mais com tecnologia, cresça com eficiência
          </h1>
        </motion.div>

        <motion.div
          variants={slideInFromLeft(0.5)}
          className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight"
        >
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500">
            CodeCrafterrs
          </span>{" "}
          Seu <span className="whitespace-nowrap">E-commerce</span> Pronto para Crescer
        </motion.div>

        <motion.p
          variants={slideInFromLeft(0.8)}
          className="text-base sm:text-lg text-gray-400"
        >
          Entregamos a plataforma perfeita para sua marca. Fácil de personalizar,
          pronta para vender e feita para crescer com você.
        </motion.p>

        <motion.a
          href="/login"
          variants={slideInFromLeft(1)}
          className="py-2 px-6 bg-gradient-to-r from-blue-500 to-purple-500 text-white text-center rounded-lg hover:opacity-90 transition-all duration-300"
        >
          Comece e venda mais!
        </motion.a>
      </div>

      {/* Vídeo */}
      <motion.div
        variants={slideInFromRight(0.8)}
        className="flex justify-center items-center w-full max-w-xs sm:max-w-md lg:max-w-lg relative z-10"
      >
        <video
          src="/video01.mp4"
          autoPlay
          muted
          loop
          playsInline
          className="object-contain w-full rounded-lg shadow-lg z-20"
          style={{
            zIndex: 20,
            display: "block",
            position: "relative",
          }}
        />
      </motion.div>
    </motion.div>
  );
};

export default HeroContent;
