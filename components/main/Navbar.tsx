"use client";

import { useAuth } from "@/contexts/AuthProvider";
import { useRouter, usePathname } from "next/navigation";
import Image from "next/image";
import { useState } from "react";
import { AiOutlineHome, AiOutlineMenu, AiOutlineClose } from "react-icons/ai";

const Navbar = () => {
  const { user, logout } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const isLoginPage = pathname === "/login";

  return (
    <div
      className={`w-full h-[70px] fixed top-0 shadow-lg backdrop-blur-lg z-50 px-6 flex items-center justify-between ${
        isLoginPage
          ? "bg-transparent"
          : "bg-gradient-to-r from-[#0d0d25] to-[#1a1a2c]/80"
      }`}
    >
      {/* Logo */}
      <div
        onClick={() => router.push("/")}
        className="flex items-center cursor-pointer"
      >
        <Image
          src="/NavLogo.svg"
          alt="logo"
          width={40}
          height={40}
          className="hover:animate-spin-slow transition-transform duration-500"
        />
        <span className="font-bold ml-3 text-lg md:text-2xl text-white hidden sm:block">
          CodeCrafterrs
        </span>
      </div>

      {/* Mobile menu button */}
      <button
        className="sm:hidden text-white text-2xl"
        onClick={() => setMenuOpen((prev) => !prev)}
        aria-label="Toggle Menu"
      >
        {menuOpen ? <AiOutlineClose /> : <AiOutlineMenu />}
      </button>

      {/* Navigation links */}
      <div
        className={`${
          menuOpen ? "flex" : "hidden"
        } absolute sm:static top-[70px] left-0 sm:flex sm:flex-row w-full sm:w-auto bg-[#1a1a2c]/80 sm:bg-transparent flex-col sm:flex-row items-center justify-center sm:gap-10 p-5 sm:p-0 shadow-lg sm:shadow-none`}
      >
        {isLoginPage ? (
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              router.push("/");
            }}
            className="text-white hover:text-purple-500 font-medium text-lg transition duration-300 flex items-center gap-2"
          >
            <AiOutlineHome size={24} /> Home
          </a>
        ) : (
          <>
            <a
              href="#home"
              className="text-gray-300 hover:text-purple-500 font-semibold text-lg transition duration-300"
            >
              Home
            </a>
            <a
              href="#products"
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
          </>
        )}

        {/* User actions in mobile menu */}
        {!isLoginPage && (
          <div className="flex flex-col sm:hidden items-center gap-4 mt-4">
            {user ? (
              <>
                <span className="text-gray-300 font-medium text-lg">
                  Olá, {user.name}
                </span>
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

      {/* User actions for desktop */}
      {!isLoginPage && (
        <div className="hidden sm:flex items-center gap-4">
          {user ? (
            <>
              <span className="text-gray-300 hidden md:block font-medium text-lg">
                Olá, {user.name}
              </span>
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
