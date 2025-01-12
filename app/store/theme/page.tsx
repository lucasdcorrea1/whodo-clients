"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { useNotification } from "@/contexts/NotificationContext"; // Substitua pelo seu contexto de notificação

const themes = [
  {
    id: 1,
    name: "Tema Claro",
    description: "Um design leve e moderno com cores claras.",
    preview: "/edit2.png",
  },
  {
    id: 2,
    name: "Tema Escuro",
    description: "Elegância e modernidade com tons escuros.",
    preview: "/CardImage.png",
  },
  {
    id: 3,
    name: "Tema Neon",
    description: "Cores vibrantes e energia com estilo futurista.",
    preview: "/SpaceWebsite.png",
  },
];

const ThemePage = () => {
  const [selectedTheme, setSelectedTheme] = useState(themes[0].id);
  const router = useRouter();
  const { showNotification } = useNotification(); // Hook para disparar notificações

  const handleThemeSelection = (id: number) => {
    setSelectedTheme(id);
  };

  const handleSaveTheme = () => {
    const selected = themes.find((theme) => theme.id === selectedTheme);
    if (selected) {
        showNotification("Você selecionou o tema selected.name com sucesso!", "success");
      router.push("/store"); // Redirecionar após salvar
    }
  };

  return (
    <main className="min-h-screen px-8 py-8 relative">
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 -z-10"></div>
      <header className="text-center relative z-20">
        <h1 className="text-4xl font-bold text-white drop-shadow-lg">
          Selecione um Tema
        </h1>
        <p className="text-gray-300 mt-2 text-lg">
          Personalize o estilo visual da sua loja.
        </p>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-10 relative z-20">
        {themes.map((theme) => (
          <motion.div
            key={theme.id}
            onClick={() => handleThemeSelection(theme.id)}
            className={`relative bg-gray-800 rounded-xl shadow-md cursor-pointer overflow-hidden transition-all ${
              selectedTheme === theme.id
                ? "ring-4 ring-indigo-500 scale-105"
                : "hover:scale-105 hover:ring-2 hover:ring-indigo-300"
            }`}
            whileHover={{ scale: 1.05 }}
          >
            <img
              src={theme.preview}
              alt={theme.name}
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h2 className="text-xl font-semibold text-white">{theme.name}</h2>
              <p className="text-gray-400 text-sm">{theme.description}</p>
            </div>
            {selectedTheme === theme.id && (
              <div className="absolute top-2 right-2 bg-indigo-500 text-white px-3 py-1 text-xs rounded-full shadow-md">
                Selecionado
              </div>
            )}
          </motion.div>
        ))}
      </div>

      <div className="mt-10 flex justify-center relative z-20">
        <button
          onClick={handleSaveTheme}
          className="bg-indigo-500 hover:bg-indigo-600 text-white px-8 py-3 rounded-full shadow-lg transition-all transform hover:scale-105"
        >
          Salvar Tema
        </button>
      </div>
    </main>
  );
};

export default ThemePage;
