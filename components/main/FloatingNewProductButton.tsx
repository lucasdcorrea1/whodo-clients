"use client";

import React from "react";
import { motion } from "framer-motion";
import { FiPlus, FiArrowLeft } from "react-icons/fi";
import { useRouter } from "next/navigation";

interface FloatingNewProductButtonProps {
  onNewProductClick: () => void;
}

const FloatingNewProductButton: React.FC<FloatingNewProductButtonProps> = ({ onNewProductClick }) => {
  const router = useRouter();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      // Posiciona os botões fixos com top-40 para não encostar no menu superior
      className="fixed z-50 right-6 top-20 flex flex-col gap-4 items-end"
    >
      {/* Botão Voltar (canto superior esquerdo) */}
      <div className="relative group">
        <button
          onClick={() => router.back()}
          className="w-12 h-12 bg-indigo-600 text-white rounded-full mb-2 flex items-center justify-center shadow-lg hover:scale-110 transition"
          title="Voltar"
        >
          <FiArrowLeft size={20} className="text-white" />
        </button>
        {/* Tooltip que aparece à esquerda do botão */}
        <span className="absolute right-full top-1/2 transform -translate-y-1/2 mr-2 hidden group-hover:block bg-gray-800 text-white px-2 py-1 rounded-md text-sm whitespace-nowrap">
          Voltar
        </span>
      </div>

      {/* Botão Novo Produto (canto superior direito) */}
      <div className="relative group">
        <button
          onClick={onNewProductClick}
          className="w-12 h-12 bg-indigo-600 text-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition"
          title="Novo Produto"
        >
          <FiPlus size={20} className="text-white" />
        </button>
        {/* Tooltip que aparece à esquerda do botão */}
        <span className="absolute right-full top-1/2 transform -translate-y-1/2 mr-2 hidden group-hover:block bg-gray-800 text-white px-2 py-1 rounded-md text-sm whitespace-nowrap">
          Novo Produto
        </span>
      </div>
    </motion.div>
  );
};

export default FloatingNewProductButton;
