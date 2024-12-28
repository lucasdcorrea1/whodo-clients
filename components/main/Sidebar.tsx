"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { FiGrid, FiPackage, FiCreditCard, FiHelpCircle } from "react-icons/fi";
import { useRouter } from "next/navigation";
import Lottie from "react-lottie"; // Importa o Lottie
import loadingAnimation from "@/animations/astronaut.json"; // Caminho do arquivo JSON da animação

const Sidebar = () => {
  const [isMobile, setIsMobile] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [isLoading, setIsLoading] = useState(false); // Estado de carregamento
  const router = useRouter();

  const menuItems = [
    { label: "Home", path: "/dashboard", icon: <FiGrid /> },
    { label: "Soluções", path: "/solutions", icon: <FiPackage /> },
    { label: "Assinatura", path: "/subscriptions", icon: <FiCreditCard /> },
    { label: "Ajuda", path: "/support", icon: <FiHelpCircle /> },
  ];

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    const handleScroll = () => {
      const scrollPosition = window.scrollY + window.innerHeight;
      const documentHeight = document.body.offsetHeight;
      const marginAboveFooter = 200; // Margem para esconder antes do rodapé
      setIsVisible(scrollPosition < documentHeight - marginAboveFooter);
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handleClick = async (path: string) => {
    if (!isLoading) {
      setIsLoading(true); // Ativa o estado de carregamento
      router.push(path); // Redireciona para a página clicada

      // Aguarda um pequeno atraso para redefinir o estado
      setTimeout(() => setIsLoading(false), 1000);
    }
  };

  const defaultOptions = {
    loop: true,
    autoplay: true,
    animationData: loadingAnimation, // JSON da animação
    rendererSettings: {
      preserveAspectRatio: "xMidYMid slice",
    },
  };

  return (
    <>
      {isLoading && (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-50 flex items-center justify-center">
          <Lottie options={defaultOptions} height={200} width={200} />
        </div>
      )}
      <motion.div
        animate={{
          width: isMobile ? "100%" : "auto",
          height: isMobile ? "70px" : "calc(100vh - 80px)",
          bottom: isMobile ? "0" : "auto",
          left: isMobile ? "0" : "16px",
          top: isMobile ? "auto" : "80px",
          opacity: isVisible ? 1 : 0,
          pointerEvents: isLoading ? "none" : "auto", // Bloqueia interações durante o carregamento
          backgroundColor: isMobile ? "rgba(13, 13, 37, 0.9)" : "transparent",
          borderRadius: isMobile ? "16px 16px 0 0" : "12px",
          boxShadow: isMobile ? "0 -4px 10px rgba(0,0,0,0.2)" : "none",
        }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className={`fixed z-50 ${
          isMobile
            ? "flex items-center justify-around px-6 py-4"
            : "flex flex-col items-center gap-6 p-4"
        }`}
      >
        {menuItems.map((item) => (
          <div
            key={item.path}
            onClick={() => handleClick(item.path)}
            className={`text-white flex items-center justify-center bg-gradient-to-br from-blue-600 to-cyan-500 rounded-full shadow-md cursor-pointer ${
              isMobile ? "w-14 h-14" : "w-12 h-12"
            } hover:scale-110 transition-all duration-300`}
          >
            {item.icon}
          </div>
        ))}
      </motion.div>
    </>
  );
};

export default Sidebar;
