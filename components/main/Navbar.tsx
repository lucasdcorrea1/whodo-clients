"use client";

import { useAuth } from "@/contexts/AuthProvider";
import { useRouter, usePathname } from "next/navigation";
import Image from "next/image";
import { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import Lottie from "react-lottie";
import loadingAnimation from "@/animations/Animation03.json";
import LoginFormModal from "@/components/modals/LoginFormModal"; // importe o modal

const Navbar = () => {
  const { user, logout } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [notificationCount, setNotificationCount] = useState(3);
  const [showLoginModal, setShowLoginModal] = useState(false); // estado para o modal

  useEffect(() => {
    if (pathname === "/login" && user) {
      router.push("/");
    }
  }, [pathname, user, router]);

  const handleLogout = async () => {
    setIsLoading(true);
    localStorage.clear();
    sessionStorage.clear();
    logout();
    router.replace("/");
    setMenuOpen(false);
    setTimeout(() => setIsLoading(false), 1000);
  };

  const handlePageNavigation = async (path: string) => {
    setIsLoading(true);
    setMenuOpen(false);
    if (path.startsWith("http")) {
      window.location.href = path;
    } else {
      router.push(path);
    }
    setTimeout(() => setIsLoading(false), 1000);
  };

  const defaultOptions = {
    loop: true,
    autoplay: true,
    animationData: loadingAnimation,
    rendererSettings: {
      preserveAspectRatio: "xMidYMid slice",
    },
    eventListeners: [],
  };

  return (
    <>
      {isLoading && (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-50 flex items-center justify-center">
          <Lottie options={defaultOptions} height={200} width={200} />
        </div>
      )}
      
      {/* Renderização condicional do modal de login */}
      {showLoginModal && (
        <LoginFormModal
          onClose={() => setShowLoginModal(false)}
          onLoginSuccess={() => setShowLoginModal(false)}
        />
      )}

      <nav className="fixed top-0 w-full  h-16 flex items-center justify-between px-6 sm:px-8 bg-gradient-to-r from-[#2c0a4e] to-[#3a1762] backdrop-blur-lg shadow-lg z-50">
        {/* Logo */}
        <div
          onClick={() => {
            router.push("/");
            setMenuOpen(false);
          }}
          className="flex ml-6 items-center cursor-pointer"
        >
          <Image src="/NavLogo.svg" alt="Logo" width={30} height={30} />
          <span className="ml-2 text-white text-xl font-semibold hidden md:block">
            Whodo 
          </span>
        </div>

        {/* Links (Desktop) */}
        <div className="hidden md:flex items-center gap-6">
          <button
            onClick={() => handlePageNavigation("/#home")}
            className="text-gray-200 hover:text-[#9d8ccf] transition text-lg"
          >
            Home
          </button>
          <button
            onClick={() => handlePageNavigation("/solutions")}
            className="text-gray-200 hover:text-[#9d8ccf] transition text-lg"
          >
            Planos
          </button>
          <button
            onClick={() =>
              handlePageNavigation("https://www.brillify.com.br")
            }
            className="text-gray-200 hover:text-[#9d8ccf] transition text-lg"
          >
            Brillify
          </button>
          <button
            onClick={() => handlePageNavigation("/consultoria")}
            className="text-gray-200 hover:text-[#9d8ccf] transition text-lg"
          >
            Consultoria
          </button>
        </div>

        {/* Avatar ou Botão de Login */}
        <div className="flex items-center gap-4">
          {user ? (
            <div className="relative">
              <div
                onMouseEnter={() => setMenuOpen(true)}
                className="cursor-pointer"
              >
                <Image
                  src={user.profile?.imageProfile || "/default-avatar.png"}
                  alt="Perfil do Usuário"
                  width={40}
                  height={40}
                  className="w-10 h-10 rounded-full border-2 border-[#4b2e7a] shadow-lg object-cover"
                />
                {notificationCount > 0 && (
                  <span className="absolute top-0 right-0 text-xs text-white bg-red-500 rounded-full px-1.5 py-0.5 shadow-md">
                    {notificationCount}
                  </span>
                )}
              </div>
              {menuOpen && (
                <div
                  onMouseLeave={() => setMenuOpen(false)}
                  className="absolute right-0 mt-2 w-48 bg-[#1f0e2d] rounded-lg shadow-lg z-50"
                >
                  <button
                    onClick={() => handlePageNavigation("/#home")}
                    className="block w-full text-left px-4 py-2 text-gray-300 hover:bg-[#341d5a] hover:text-white rounded-lg md:hidden"
                  >
                    Home
                  </button>
                  <button
                    onClick={() => handlePageNavigation("/#news")}
                    className="block w-full text-left px-4 py-2 text-gray-300 hover:bg-[#341d5a] hover:text-white rounded-lg md:hidden"
                  >
                    News
                  </button>
                  <button
                    onClick={() => handlePageNavigation("/solutions")}
                    className="block w-full text-left px-4 py-2 text-gray-300 hover:bg-[#341d5a] hover:text-white rounded-lg md:hidden"
                  >
                    Planos
                  </button>
                  <button
                    onClick={() => handlePageNavigation("/consultoria")}
                    className="block w-full text-left px-4 py-2 text-gray-300 hover:bg-[#341d5a] hover:text-white rounded-lg md:hidden"
                  >
                    Consultoria
                  </button>
                  <button
                    onClick={() =>
                      handlePageNavigation("https://www.brillify.com.br/")
                    }
                    className="block w-full text-left px-4 py-2 text-gray-300 hover:bg-[#341d5a] hover:text-white rounded-lg"
                  >
                    Brillify
                  </button>
                  <button
                    onClick={() => handlePageNavigation("/profile")}
                    className="block w-full text-left px-4 py-2 text-gray-300 hover:bg-[#341d5a] hover:text-white rounded-lg"
                  >
                    Meu Perfil
                  </button>
                  <button
                    onClick={handleLogout}
                    className="block w-full text-left px-4 py-2 text-gray-300 hover:bg-[#341d5a] hover:text-white rounded-lg"
                  >
                    Sair
                  </button>
                </div>
              )}
            </div>
          ) : (
            <button
              onClick={() => {
                // Em vez de redirecionar, abre o modal de login
                setShowLoginModal(true);
                setMenuOpen(false);
              }}
              className="text-white bg-gradient-to-r from-[#2c0a4e] to-[#3a1762] rounded-full py-2 px-4 transition-all hover:from-[#1f073a] hover:to-[#2b0f48] hover:scale-105"
            >
              Entrar
            </button>
          )}
        </div>
      </nav>
    </>
  );
};

export default Navbar;
