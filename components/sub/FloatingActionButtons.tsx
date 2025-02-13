"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { FiBox, FiLayers, FiSettings, FiExternalLink } from "react-icons/fi";

interface FloatingActionButtonsProps {
  onSave: () => void;
  companyId: string;
  themeId: string;
}

const FloatingActionButtons: React.FC<FloatingActionButtonsProps> = ({
  onSave,
  companyId,
  themeId,
}) => {
  const router = useRouter();
  const [isMobile, setIsMobile] = useState<boolean>(false);

  // Verifica se a tela é mobile com base na largura da janela
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Definição das opções do menu
  const menuOptions = [
    {
      label: "Gerenciar Produtos",
      icon: <FiBox size={20} />,
      path: `/store/products?company=${companyId}`,
      gradient: "from-purple-500 to-purple-400",
    },
    {
      label: "Configurar Tema",
      icon: <FiLayers size={20} />,
      path: `/store/layout?company=${companyId}&theme=${themeId}`,
      gradient: "from-indigo-500 to-indigo-400",
    },
    {
      label: "Configurar SEO",
      icon: <FiSettings size={20} />,
      path: `/store/seo?company=${companyId}`,
      gradient: "from-yellow-500 to-yellow-400",
    },
    {
      label: "Acessar Loja",
      icon: <FiExternalLink size={20} />,
      path: `/store/preview?company=${companyId}`,
      gradient: "from-cyan-500 to-cyan-400",
    },
  ];

  // Variants para animação da label (somente para desktop)
  const labelVariants = {
    initial: {
      opacity: 0,
      x: -10,
      transition: { duration: 0.2 },
    },
    hover: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.2 },
    },
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="fixed z-50 right-6 top-[80px] flex flex-col gap-4 items-end"
    >
      {menuOptions.map((option, index) => (
        <motion.div
          key={index}
          className="relative"
          whileHover={!isMobile ? "hover" : undefined}
          initial={!isMobile ? "initial" : undefined}
        >
          <button
            onClick={() => router.push(option.path)}
            className={`w-12 h-12 bg-gradient-to-r ${option.gradient} text-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform`}
          >
            {option.icon}
          </button>
          {/* Renderiza a label somente se não for mobile */}
          {!isMobile && (
            <motion.span
              variants={labelVariants}
              className="absolute right-full top-1/2 transform -translate-y-1/2 mr-2 bg-gray-800 text-white px-2 py-1 rounded-md text-sm whitespace-nowrap"
            >
              {option.label}
            </motion.span>
          )}
        </motion.div>
      ))}
    </motion.div>
  );
};

export default FloatingActionButtons;
