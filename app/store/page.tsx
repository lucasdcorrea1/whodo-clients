"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { FiBox, FiLayers, FiSettings, FiExternalLink } from "react-icons/fi";

const menuItems = [
  {
    label: "Gerenciar Produtos",
    description: "Edite e adicione produtos ao catálogo.",
    path: "/store/products",
    icon: <FiBox className="text-indigo-500 w-8 h-8" />,
  },
  {
    label: "Configurar Tema",
    description: "Personalize o tema da loja.",
    path: "/store/theme",
    icon: <FiLayers className="text-purple-500 w-8 h-8" />,
  },
  {
    label: "Configurar SEO",
    description: "Ajuste as configurações de SEO da página.",
    path: "/store/seo",
    icon: <FiSettings className="text-green-500 w-8 h-8" />,
  },
];

const companies = [
  {
    id: 1,
    name: "Empresa Alpha",
    logo: "/CodeCraf2.svg",
    storePath: "/store/alpha",
  },
  {
    id: 2,
    name: "Empresa Beta",
    logo: "/CodeCraf.svg",
    storePath: "/store/beta",
  },
  {
    id: 3,
    name: "Empresa Gama",
    logo: "/CodeCraf3.svg",
    storePath: "/store/gama",
  },
];

const StorePage = () => {
  const [selectedCompany, setSelectedCompany] = useState(companies[0].id);
  const router = useRouter();

  const handleNavigation = (path) => {
    router.push(`${path}?company=${selectedCompany}`);
  };

  const handleRedirectToStore = () => {
    const company = companies.find((c) => c.id === selectedCompany);
    if (company) {
      router.push(company.storePath);
    }
  };

  return (
    <main className="min-h-screen px-4 md:px-8 py-8 relative">
      {/* Fundo do body temático */}
      <div className="absolute inset-0 -z-10"></div>

      {/* Header */}
      <header className="mb-8 text-center relative z-20">
        <h1 className="text-3xl md:text-4xl font-bold text-white drop-shadow-lg mt-4 md:mt-10">
          Gerenciamento de Lojas
        </h1>
        <p className="text-gray-300 mt-2 text-base md:text-lg">
          Selecione a empresa e acesse as ferramentas administrativas.
        </p>

        {/* Seletor de empresas */}
        <div className="mt-6 md:mt-10 flex justify-center flex-wrap gap-4 md:gap-8 z-20">
          {companies.map((company) => (
            <motion.div
              key={company.id}
              onClick={() => setSelectedCompany(company.id)}
              className={`relative w-28 h-28 md:w-36 md:h-36 rounded-full shadow-md cursor-pointer border-4 ${
                selectedCompany === company.id
                  ? "border-indigo-500 ring-2 ring-indigo-300 scale-105"
                  : "border-gray-700"
              } bg-gray-800 hover:border-indigo-400 transition-all z-20`}
              whileHover={{ scale: 1.1 }}
            >
              <img
                src={company.logo}
                alt={company.name}
                className="w-full h-full object-cover rounded-full"
              />
              <p className="absolute bottom-0 left-0 w-full text-center bg-black/50 text-white py-1 text-xs md:text-sm rounded-b-full z-20">
                {company.name}
              </p>
            </motion.div>
          ))}
        </div>
      </header>

      {/* Itens do menu */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8 relative z-20">
        {menuItems.map((item, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-gray-800 p-4 md:p-6 rounded-xl shadow-lg hover:shadow-2xl transition cursor-pointer"
            onClick={() => handleNavigation(item.path)}
          >
            <div className="flex items-center gap-3 md:gap-4">
              {item.icon}
              <div>
                <h2 className="text-lg md:text-xl font-semibold text-white">
                  {item.label}
                </h2>
                <p className="text-gray-400 text-sm md:text-base">
                  {item.description}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Botão fixo "Acessar Loja" */}
      <button
        onClick={handleRedirectToStore}
        className="fixed bottom-10 right-5 bg-indigo-500 hover:bg-indigo-600 text-white px-5 md:px-6 py-3 rounded-full flex items-center gap-2 shadow-xl z-20 transition-all transform hover:scale-110"
      >
        <FiExternalLink className="w-5 h-5" />
        <span className="hidden md:block">Acessar Loja</span>
      </button>
    </main>
  );
};

export default StorePage;
