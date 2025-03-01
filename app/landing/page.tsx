"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, Variants } from "framer-motion";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { 
    opacity: 1,
    transition: { staggerChildren: 0.2, duration: 1 }
  }
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
};

interface LandingPageProps {}

const LandingPage: React.FC<LandingPageProps> = () => {
  return (
    <main className="relative min-h-screen bg-transparent text-gray-100 overflow-hidden">
      {/* Fundo (Ex: partículas dark) */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 to-black opacity-80" />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-20 flex flex-col items-center px-4 py-16"
      >
        {/* Cabeçalho com bola de fundo cortada e imagem central */}
        <motion.section variants={itemVariants} className="relative mb-16">
          <div className="relative w-80 h-80">
            {/* Fundo: Bola recortada */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              className="absolute inset-0 rounded-full"
              style={{
                clipPath: "polygon(0 0, 100% 0, 100% 50%, 0 50%)",
                background: "linear-gradient(135deg, #6b46c1, #9f7aea 50%, #805ad5)"
              }}
            >
              <div 
                className="absolute inset-0 rounded-full mix-blend-overlay"
                style={{ background: "linear-gradient(135deg, transparent, rgba(255,255,255,0.2))" }}
              />
            </motion.div>
            {/* Barra horizontal que corta a bola */}
            <div className="absolute inset-x-0 top-1/2 h-1 bg-white z-40" />
            {/* Imagem central (não recortada) */}
            <div className="absolute inset-0 flex items-center justify-center z-50">
              <motion.div
                initial={{ y: -50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 1, duration: 0.8 }}
              >
                <Image
                  src="/sua-imagem.svg"
                  alt="Imagem Central"
                  width={200}
                  height={200}
                  className="rounded-full"
                />
              </motion.div>
            </div>
          </div>
        </motion.section>

        {/* Texto de Cabeçalho */}
        <motion.section variants={itemVariants} className="max-w-4xl text-center mb-16">
          <h1 className="text-6xl sm:text-7xl font-extrabold mb-6 tracking-tight drop-shadow-2xl">
            <span className="block bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-green-500">
              Codecrafters
            </span>
            <span className="block text-purple-400">
              by whodo Group
            </span>
          </h1>
          <p className="text-2xl sm:text-3xl text-gray-300">
            Soluções digitais personalizadas para impulsionar sua empresa.
          </p>
        </motion.section>

        {/* Outras seções... */}
      </motion.div>
    </main>
  );
};

export default LandingPage;
