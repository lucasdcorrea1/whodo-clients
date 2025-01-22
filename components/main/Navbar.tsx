"use client";

import { useAuth } from "@/contexts/AuthProvider";
import { useRouter, usePathname } from "next/navigation";
import Image from "next/image";
import { useState, useEffect } from "react";
import Lottie from "react-lottie";
import loadingAnimation from "@/animations/Animation03.json";

const Navbar = () => {
  const { user, logout } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [notificationCount, setNotificationCount] = useState(3); // Exemplo inicial com 3 notificações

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
    setMenuOpen(false); // Fecha o menu após logout
    setTimeout(() => setIsLoading(false), 1000);
  };

  const handlePageNavigation = async (path: string) => {
    setIsLoading(true);
    setMenuOpen(false); // Fecha o menu após a navegação
    router.push(path);
    setTimeout(() => setIsLoading(false), 1000);
  };

  const defaultOptions = {
    loop: true,
    autoplay: true,
    animationData: loadingAnimation,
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
      <nav className="fixed top-0 w-full h-16 flex items-center justify-between px-6 sm:px-8 bg-gradient-to-r from-[#0d0d25] to-[#1a1a2c]/80 backdrop-blur-lg shadow-lg z-50">
        {/* Logo */}
        <div
          onClick={() => {
            router.push("/");
            setMenuOpen(false); // Fecha o menu ao clicar no logo
          }}
          className="flex items-center cursor-pointer"
        >
          <Image src="/NavLogo.svg" alt="Logo" width={30} height={30} />
          <span className="ml-2 text-white text-xl font-semibold hidden md:block">
            Brillify
          </span>
        </div>

        {/* Links (apenas desktop) */}
        <div className="hidden md:flex items-center gap-6">
          <button
            onClick={() => handlePageNavigation("/#home")}
            className="text-gray-300 hover:text-purple-500 transition text-lg"
          >
            Home
          </button>
          <button
            onClick={() => handlePageNavigation("/#news")}
            className="text-gray-300 hover:text-purple-500 transition text-lg"
          >
            News
          </button>
          <button
            onClick={() => handlePageNavigation("/solutions")}
            className="text-gray-300 hover:text-purple-500 transition text-lg"
          >
            Planos
          </button>
          <button
            onClick={() => handlePageNavigation("/consultoria")}
            className="text-gray-300 hover:text-purple-500 transition text-lg"
          >
            Consultoria
          </button>
        </div>

        {/* Avatar do Usuário ou Botão de Login */}
        <div className="flex items-center gap-4">
          {user ? (
            <div className="relative">
              {/* Avatar do Usuário */}
              <div
                onMouseEnter={() => setMenuOpen(true)} // Abre o menu ao passar o mouse
                className="cursor-pointer"
              >
                <Image
                  src={user.profile?.imageProfile || "/default-avatar.png"} // Uso do operador de acesso condicional
                  alt="Perfil do Usuário"
                  width={40}
                  height={40}
                  className="w-10 h-10 rounded-full border-2 border-blue-500 shadow-lg object-cover"
                />
                {/* Notificações */}
                {notificationCount > 0 && (
                  <span className="absolute top-0 right-0 text-xs text-white bg-red-500 rounded-full px-1.5 py-0.5 shadow-md">
                    {notificationCount}
                  </span>
                )}
              </div>
              {/* Menu do Avatar */}
              {menuOpen && (
                <div
                  onMouseLeave={() => setMenuOpen(false)} // Fecha o menu apenas se o mouse sair completamente
                  className="absolute right-0 mt-2 w-48 bg-gray-800 rounded-lg shadow-lg z-50"
                >
                  {/* Links do menu (visíveis no mobile) */}
                  <button
                    onClick={() => handlePageNavigation("/#home")}
                    className="block w-full text-left px-4 py-2 text-gray-300 hover:bg-gray-700 hover:text-white rounded-lg md:hidden"
                  >
                    Home
                  </button>
                  <button
                    onClick={() => handlePageNavigation("/#news")}
                    className="block w-full text-left px-4 py-2 text-gray-300 hover:bg-gray-700 hover:text-white rounded-lg md:hidden"
                  >
                    News
                  </button>
                  <button
                    onClick={() => handlePageNavigation("/solutions")}
                    className="block w-full text-left px-4 py-2 text-gray-300 hover:bg-gray-700 hover:text-white rounded-lg md:hidden"
                  >
                    Planos
                  </button>
                  <button
                    onClick={() => handlePageNavigation("/consultoria")}
                    className="block w-full text-left px-4 py-2 text-gray-300 hover:bg-gray-700 hover:text-white rounded-lg md:hidden"
                  >
                    Consultoria
                  </button>
                  <button
                    onClick={() => handlePageNavigation("/profile")}
                    className="block w-full text-left px-4 py-2 text-gray-300 hover:bg-gray-700 hover:text-white rounded-lg"
                  >
                    Meu Perfil
                  </button>
                  <button
                    onClick={handleLogout}
                    className="block w-full text-left px-4 py-2 text-gray-300 hover:bg-gray-700 hover:text-white rounded-lg"
                  >
                    Sair
                  </button>
                </div>
              )}
            </div>
          ) : (
            <button
              onClick={() => {
                router.push("/login");
                setMenuOpen(false); // Fecha o menu após o clique em login
              }}
              className="text-white bg-gradient-to-r from-indigo-500 to-blue-500 rounded-full py-2 px-4 transition-all hover:bg-gradient-to-r hover:from-green-500 hover:to-teal-400 hover:scale-105"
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
