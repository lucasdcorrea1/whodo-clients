"use client";

import { useAuth } from "@/contexts/AuthProvider";
import { useRouter, usePathname } from "next/navigation";
import Image from "next/image";
import { useState, useEffect } from "react";
import { AiOutlineMenu, AiOutlineClose } from "react-icons/ai";
import { FaSignInAlt, FaSignOutAlt } from "react-icons/fa";
import Lottie from "react-lottie"; // Importa o Lottie
import loadingAnimation from "@/animations/Animation03.json"; // Caminho da animação JSON

const Navbar = () => {
  const { user, logout } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false); // Estado de carregamento

  useEffect(() => {
    if (pathname === "/login" && user) {
      router.push("/");
    }
  }, [pathname, user, router]);

  const handleLogout = async () => {
    setIsLoading(true); // Ativa o estado de carregamento
    localStorage.clear();
    sessionStorage.clear();
    logout();
    router.replace("/");
    setTimeout(() => setIsLoading(false), 1000); // Simula o término do carregamento
  };

  const handlePageNavigation = async (path: string) => {
    setIsLoading(true); // Ativa o estado de carregamento
    router.push(path);
    setTimeout(() => setIsLoading(false), 1000); // Simula o término do carregamento
  };

  const handleNavigation = async (hash: string) => {
    if (pathname !== "/") {
      router.push(`/${hash}`);
    } else if (typeof document !== "undefined") {
      const element = document.querySelector(hash);
      if (element) {
        const offset = 120;
        const elementPosition =
          element.getBoundingClientRect().top + window.scrollY;
        const offsetPosition = elementPosition - offset;

        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth",
        });
      }
    }
    setMenuOpen(false);
  };

  const defaultOptions = {
    loop: true,
    autoplay: true,
    animationData: loadingAnimation, // JSON da animação
    rendererSettings: {
      preserveAspectRatio: "xMidYMid slice",
    },
  };

  useEffect(() => {
    if (typeof document !== "undefined") {
      const handleClickOutside = (event: MouseEvent) => {
        const target = event.target as HTMLElement;
        const menuElement = document.querySelector(".menu-content");
        const buttonElement = document.querySelector(".menu-button");

        if (
          menuOpen &&
          menuElement &&
          buttonElement &&
          !menuElement.contains(target) &&
          !buttonElement.contains(target)
        ) {
          setMenuOpen(false);
        }
      };

      document.addEventListener("mousedown", handleClickOutside);
      return () => {
        document.removeEventListener("mousedown", handleClickOutside);
      };
    }
  }, [menuOpen]);

  return (
    <>
      {isLoading && (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-50 flex items-center justify-center">
          <Lottie options={defaultOptions} height={200} width={200} />
        </div>
      )}
      <nav
        className={`fixed top-0 w-full h-16 flex items-center justify-between px-6 sm:px-8 bg-gradient-to-r from-[#0d0d25] to-[#1a1a2c]/80 ${
          pathname === "/login" ? "bg-transparent" : ""
        } backdrop-blur-lg shadow-lg z-50`}
      >
        {/* Logo e Bem-vindo */}
        <div
          onClick={() => router.push("/")}
          className="flex items-center cursor-pointer"
        >
          <Image src="/NavLogo.svg" alt="Logo" width={30} height={30} />
          <span className="ml-2 text-white text-xl font-semibold hidden md:block">
            CodeCrafterrs
          </span>
          {user && (
            <span className="ml-2 text-gray-300 text-sm sm:text-base hidden md:block">
              Bem-vindo,{" "}
              <span className="text-white font-semibold">{user.name}</span>!
            </span>
          )}
        </div>

        {/* Mobile menu button */}
        <button
          className="menu-button text-white text-2xl md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle Menu"
        >
          {menuOpen ? <AiOutlineClose /> : <AiOutlineMenu />}
        </button>

        {/* Navigation links */}
        <div
          className={`menu-content ${
            menuOpen ? "flex" : "hidden"
          } md:flex flex-col md:flex-row items-center gap-6 absolute md:static top-16 md:top-0 left-0 w-full md:w-auto bg-[#1a1a2c] md:bg-transparent p-4 md:p-0`}
        >
          <button
            onClick={() => handleNavigation("#home")}
            className="text-gray-300 hover:text-purple-500 transition"
          >
            Home
          </button>
          <button
            onClick={() => handleNavigation("#news")}
            className="text-gray-300 hover:text-purple-500 transition"
          >
            News
          </button>
          <button
            onClick={() => handlePageNavigation("/solutions")}
            className="text-gray-300 hover:text-purple-500 transition"
          >
            Planos
          </button>
          <button
            onClick={() => handlePageNavigation("/consultoria")}
            className="text-gray-300 hover:text-purple-500 transition"
          >
            Consultoria
          </button>

          {/* User actions */}
          <div className="mt-4 md:mt-0 flex flex-col md:flex-row items-center gap-6">
            {user ? (
              <button
                onClick={handleLogout}
                className="text-white bg-gradient-to-r from-purple-600 to-blue-600 rounded-full p-3 transition-all hover:bg-gradient-to-r hover:from-red-600 hover:to-yellow-500 hover:scale-105"
              >
                <FaSignOutAlt className="text-xl" />
              </button>
            ) : (
              <button
                onClick={() => {
                  router.push("/login");
                  setMenuOpen(false);
                }}
                className="text-white bg-gradient-to-r from-indigo-500 to-blue-500 rounded-full p-3 transition-all hover:bg-gradient-to-r hover:from-green-500 hover:to-teal-400 hover:scale-105"
              >
                <FaSignInAlt className="text-xl" />
              </button>
            )}
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
