"use client";

import { useAuth } from "@/contexts/AuthProvider";
import { useRouter, usePathname } from "next/navigation";
import Image from "next/image";
import { useState, useEffect } from "react";
import { AiOutlineMenu, AiOutlineClose } from "react-icons/ai";
import { FaSignInAlt, FaSignOutAlt } from "react-icons/fa";
import Lottie from "react-lottie";
import loadingAnimation from "@/animations/Animation03.json";

const Navbar = () => {
  const { user, logout } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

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
      <nav className="fixed top-0 w-full h-16 flex items-center justify-between px-4 md:px-8 bg-gradient-to-r from-[#0d0d25] to-[#1a1a2c]/80 backdrop-blur-lg shadow-lg z-50">
        <div
          onClick={() => router.push("/")}
          className="flex items-center cursor-pointer"
        >
          <Image src="/NavLogo.svg" alt="Logo" width={30} height={30} />
          <span className="ml-2 text-white text-xl font-semibold hidden md:block">
            CodeCrafterrs
          </span>
        </div>
        <button
          className="menu-button text-white text-2xl md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle Menu"
        >
          {menuOpen ? <AiOutlineClose /> : <AiOutlineMenu />}
        </button>
      </nav>
    </>
  );
};

export default Navbar;
