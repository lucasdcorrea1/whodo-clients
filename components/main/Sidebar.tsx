"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { FiGrid, FiPackage, FiCreditCard, FiHelpCircle } from "react-icons/fi";

const Sidebar = () => {
  const [isVisible, setIsVisible] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  const menuItems = [
    { label: "Home", path: "/dashboard", icon: <FiGrid /> },
    { label: "Soluções", path: "/solutions", icon: <FiPackage /> },
    { label: "Assinatura", path: "/subscriptions", icon: <FiCreditCard /> },
    { label: "Ajuda", path: "/support", icon: <FiHelpCircle /> },
  ];

  const marginAboveFooter = 350; // Margem para esconder antes do rodapé

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    const handleScroll = () => {
      const scrollPosition = window.scrollY + window.innerHeight;
      const documentHeight = document.body.offsetHeight;

      // Esconde o menu próximo ao rodapé
      if (scrollPosition >= documentHeight - marginAboveFooter) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("scroll", handleScroll);

    handleResize(); // Verifica no carregamento inicial

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [marginAboveFooter]);

  return (
    <motion.aside
      animate={{
        width: isMobile ? 64 : 64, // Sempre mantém a largura fixa
        opacity: isVisible ? 1 : 0, // Esconde o menu perto do rodapé
        pointerEvents: isVisible ? "auto" : "none",
      }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className={`fixed top-24 left-4 ${
        isMobile ? "h-auto" : "h-[75vh]"
      } z-30 flex flex-col justify-between p-2`}
    >
      {/* Menu */}
      <nav
        className={`flex flex-col ${
          isMobile ? "gap-3" : "gap-4"
        } items-center mt-6`}
      >
        {menuItems.map((item) => (
          <a
            key={item.path}
            href={item.path}
            className="relative flex items-center justify-center group"
          >
            {/* Ícone */}
            <motion.div
              className={`text-xl w-12 h-12 flex items-center justify-center text-white bg-gradient-to-b from-blue-500 to-indigo-600 rounded-full shadow-md hover:bg-gradient-to-b hover:from-indigo-500 hover:to-blue-500 hover:shadow-lg transition-all duration-300`}
              whileHover={{ scale: 1.1 }}
            >
              {item.icon}
            </motion.div>
          </a>
        ))}
      </nav>
    </motion.aside>
  );
};

export default Sidebar;
