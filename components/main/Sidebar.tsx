"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { FiGrid, FiShoppingBag } from "react-icons/fi";
import { BiSolidDashboard } from "react-icons/bi";
import { IoStorefrontSharp, IoBagAdd ,IoHelpCircleSharp, IoCardSharp   } from "react-icons/io5";
import { SiConsul } from "react-icons/si";
import { useRouter } from "next/navigation";
import Lottie from "react-lottie";
import loadingAnimation from "@/animations/astronaut.json";

const Sidebar = () => {
  const [isMobile, setIsMobile] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [hasAdminRole, setHasAdminRole] = useState(false);
  const router = useRouter();

  const menuItems = [
    { label: "Home", path: "/dashboard", icon: <BiSolidDashboard /> },
    { label: "Soluções", path: "/solutions", icon: <IoBagAdd /> },
    { label: "Assinatura", path: "/subscriptions", icon: <IoCardSharp /> },
    { label: "Consultorias", path: "/consultorias", icon: <SiConsul  /> },
  ];

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    const handleScroll = () => {
      const scrollPosition = window.scrollY + window.innerHeight;
      const documentHeight = document.body.offsetHeight;
      const marginAboveFooter = 100;
      setIsVisible(scrollPosition < documentHeight - marginAboveFooter);
    };

    const checkAdminRole = () => {
      try {
        const userData = localStorage.getItem("user");
        if (userData) {
          const user = JSON.parse(userData);
          const roles = user?.userRoles?.map((role: any) => role.roleName) || [];
          setHasAdminRole(roles.includes("Admin") || roles.includes("Super Admin"));
          console.log("Has Admin Role:", roles.includes("Admin") || roles.includes("Super Admin"));
        }
      } catch (error) {
        console.error("Erro ao verificar as roles do usuário:", error);
      }
    };

    handleResize();
    checkAdminRole();
    window.addEventListener("resize", handleResize);
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handleClick = async (path: string) => {
    if (!isLoading) {
      setIsLoading(true);
      router.push(path);
      setTimeout(() => setIsLoading(false), 1000);
    }
  };

  const defaultOptions = {
    loop: true,
    autoplay: true,
    animationData: loadingAnimation,
    rendererSettings: {
      preserveAspectRatio: "xMidYMid slice",
    },
  };

  if (hasAdminRole) {
    menuItems.push({ label: "Store", path: "/store", icon: <IoStorefrontSharp  /> });
  }

  return (
    <>
      {isLoading && (
        <div className="fixed inset-0 z-50 bg-gradient-to-br from-[#3b82f6]/30 to-[#8b5cf6]/30 backdrop-blur-lg flex items-center justify-center">
          <Lottie options={defaultOptions} height={140} width={140} />
        </div>
      )}
      <motion.div
        animate={{
          width: isMobile ? "100%" : "auto",
          height: isMobile ? "56px" : "calc(100vh - 140px)",
          bottom: isMobile ? "0" : "auto",
          left: isMobile ? "0" : "24px",
          top: isMobile ? "auto" : "80px",
          opacity: isVisible ? 1 : 0,
          pointerEvents: isLoading ? "none" : "auto",
          backgroundColor: isMobile
            ? "rgba(26, 32, 56, 0.95)"
            : "transparent",
          borderRadius: isMobile ? "16px 16px 0 0" : "none",
          boxShadow: isMobile ? "0 -4px 12px rgba(0,0,0,0.2)" : "none",
        }}
        transition={{ duration: 0.4, ease: "easeInOut" }}
        className={`fixed z-50 ${
          isMobile
            ? "flex items-center justify-around px-4 py-2 backdrop-blur-lg"
            : "flex flex-col items-center gap-6"
        }`}
      >
        {menuItems.map((item) => (
          <div
            key={item.path}
            onClick={() => handleClick(item.path)}
            className={`text-white flex items-center justify-center bg-gradient-to-r from-blue-500 to-purple-500 ${
              isMobile ? "opacity-90" : "opacity-70"
            } hover:opacity-100 rounded-full cursor-pointer ${
              isMobile ? "w-12 h-12" : "w-10 h-10"
            } hover:scale-110 transition-transform duration-300`}
          >
            {item.icon}
          </div>
        ))}
      </motion.div>
    </>
  );
};

export default Sidebar;
