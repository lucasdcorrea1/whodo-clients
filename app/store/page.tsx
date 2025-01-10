"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { FiBox, FiPlusSquare, FiSettings, FiImage, FiLayers } from "react-icons/fi";

const menuItems = [
  {
    label: "Editar Produtos",
    description: "Gerencie e edite os produtos cadastrados.",
    path: "/store/edit-products",
    icon: <FiBox className="text-indigo-500 w-8 h-8" />,
  },
  {
    label: "Cadastrar Produto",
    description: "Adicione novos produtos ao catálogo.",
    path: "/store/add-product",
    icon: <FiPlusSquare className="text-green-500 w-8 h-8" />,
  },
  {
    label: "Cadastrar Loja",
    description: "Configure os detalhes da sua loja.",
    path: "/store/add-store",
    icon: <FiSettings className="text-yellow-500 w-8 h-8" />,
  },
  {
    label: "Alterar Logo",
    description: "Atualize a logo da sua loja.",
    path: "/store/update-logo",
    icon: <FiImage className="text-blue-500 w-8 h-8" />,
  },
  {
    label: "Escolher Tema",
    description: "Personalize o tema da loja.",
    path: "/store/themes",
    icon: <FiLayers className="text-purple-500 w-8 h-8" />,
  },
];

const StorePage = () => {
  const router = useRouter();

  const handleNavigation = (path: string) => {
    router.push(path);
  };

  return (
    <main className="min-h-screen bg-gradient-to-br p-8 text-white">
      <header className="mb-8 text-center">
        <h1 className="text-3xl font-bold">Gerenciamento da Loja</h1>
        <p className="text-gray-300 mt-2">
          Acesse as ferramentas para gerenciar sua loja de maneira eficiente.
        </p>
      </header>

      <div className="grid grid-cols-1 z-20 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {menuItems.map((item, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-gray-800 p-6 rounded-lg shadow-lg hover:shadow-xl transition cursor-pointer"
            onClick={() => handleNavigation(item.path)}
          >
            <div className="flex items-center gap-4">
              {item.icon}
              <div>
                <h2 className="text-xl font-semibold">{item.label}</h2>
                <p className="text-gray-400 text-sm">{item.description}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </main>
  );
};

export default StorePage;
