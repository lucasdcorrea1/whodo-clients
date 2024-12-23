"use client";

import { useAuth } from "@/contexts/AuthProvider";
import { useRouter, usePathname } from "next/navigation";
import Image from "next/image";
import { AiOutlineHome } from "react-icons/ai"; // Import the home icon

const Navbar = () => {
  const { user, logout } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  const isLoginPage = pathname === "/login";

  return (
    <div
      className={`w-full h-[70px] fixed top-0 shadow-lg backdrop-blur-lg z-50 px-8 flex items-center ${
        isLoginPage ? "bg-transparent justify-between" : "bg-gradient-to-r from-[#0d0d25] to-[#1a1a2c]/80"
      } rounded-b-lg`}
    >
      {/* Logo */}
      <div
        onClick={() => router.push("/")}
        className="flex items-center cursor-pointer"
      >
        <Image
          src="/NavLogo.svg"
          alt="logo"
          width={50}
          height={50}
          className="hover:animate-spin-slow transition-transform duration-500"
        />
        <span className="font-bold ml-3 text-2xl text-white hidden md:block">
          CodeCrafterrs
        </span>
      </div>

      {/* Links de Navegação */}
      {isLoginPage ? (
        <div className="flex justify-end w-full">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              router.push("/");
            }}
            className="text-white hover:text-purple-500 font-medium text-lg transition duration-300 flex items-center gap-2"
          >
            <AiOutlineHome size={24} /> {/* Home icon */}
          </a>
        </div>
      ) : (
        <div className="flex-1 flex justify-center">
          <div className="bg-[#1a1a2c]/80 rounded-full px-12 py-3 shadow-lg flex items-center gap-10">
            <a
              href="#hero"
              className="text-gray-300 hover:text-purple-500 font-semibold text-lg transition duration-300"
            >
              Home
            </a>
            <a
              href="#skills"
              className="text-gray-300 hover:text-purple-500 font-semibold text-lg transition duration-300"
            >
              Produtos
            </a>
            <a
              href="#projects"
              className="text-gray-300 hover:text-purple-500 font-semibold text-lg transition duration-300"
            >
              Projetos
            </a>
          </div>
        </div>
      )}

      {/* Ações de Usuário */}
      {!isLoginPage && (
        <div className="flex items-center gap-6">
          {user ? (
            <>
              <span className="text-gray-300 hidden md:block font-medium text-lg">Olá, {user.name}</span>
              <button
                onClick={logout}
                className="px-4 py-2 bg-gradient-to-r from-red-500 to-red-700 text-white rounded-lg hover:opacity-90 shadow-md transition duration-300"
              >
                Sair
              </button>
            </>
          ) : (
            <button
              onClick={() => router.push("/login")}
              className="px-4 py-2 bg-gradient-to-r from-blue-500 to-blue-700 text-white rounded-lg hover:opacity-90 shadow-md transition duration-300"
            >
              Entrar
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default Navbar;
