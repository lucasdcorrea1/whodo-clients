"use client";

import React from "react";
import { motion } from "framer-motion";
import { FiArrowLeft, FiRefreshCw, FiSave } from "react-icons/fi";

interface MenuOption {
  description: string;
  icon: React.ReactNode;
  action: () => void;
  bgClass: string;
}

interface FloatingMenuSEOProps {
  options: MenuOption[];
}

const FloatingMenuSEO: React.FC<FloatingMenuSEOProps> = ({ options }) => {
  return (
    <div className="fixed z-50 right-6 top-24 flex flex-col gap-4 items-end">
      {options.map((option, index) => (
        <div key={index} className="relative group">
          <button
            onClick={option.action}
            className={`w-12 h-12 ${option.bgClass} text-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition`}
          >
            {option.icon}
          </button>
          {/* Tooltip: aparece à esquerda do botão, pois o botão está fixado à direita */}
          <span className="absolute right-full top-1/2 transform -translate-y-1/2 mr-2 hidden group-hover:block bg-gray-800 text-white px-2 py-1 rounded-md text-sm whitespace-nowrap">
            {option.description}
          </span>
        </div>
      ))}
    </div>
  );
};

export default FloatingMenuSEO;
