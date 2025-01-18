"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { useNotification } from "@/contexts/NotificationContext";
import { themeService, companyService } from "@/services/AdminService";
import { useSearchParams } from "next/navigation";
import { FiArrowLeft } from "react-icons/fi";

interface Theme {
  id: string;
  name: string;
  description: string;
  previewUrl: string;
}

interface CompanyInfo {
  id: string;
  name: string;
  logoUrl?: string;
  themeId: string;
}

const ThemePage: React.FC = () => {
  const searchParams = useSearchParams();
  const companyId = searchParams.get("company");
  const [themes, setThemes] = useState<Theme[]>([]);
  const [companyInfo, setCompanyInfo] = useState<CompanyInfo | null>(null);
  const [currentThemeId, setCurrentThemeId] = useState<string | null>(null);
  const [selectedTheme, setSelectedTheme] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>("");
  const router = useRouter();
  const { showNotification } = useNotification();

  useEffect(() => {
    const fetchThemesAndCompany = async () => {
      try {
        if (!companyId) {
          throw new Error("ID da empresa não fornecido.");
        }

        setLoading(true);

        // Buscar todos os temas disponíveis
        const themesData = await themeService.getThemes();
        const mappedThemes: Theme[] = themesData.map((theme) => ({
          id: theme.id,
          name: theme.name,
          description: theme.description || `Descrição do tema ${theme.name}`,
          previewUrl: theme.previewUrl || '/images/default-theme-preview.jpg',
        }));

        setThemes(mappedThemes);

        // Buscar os dados da empresa e obter o tema atual
        const companyData = await companyService.getCompanyById(companyId);
        if (!companyData || !companyData.themeId) {
          throw new Error("Empresa não encontrada ou tema não definido.");
        }

        setCompanyInfo(companyData);
        setCurrentThemeId(companyData.themeId);
        setSelectedTheme(companyData.themeId);
      } catch (err: any) {
        setError(err.message || "Erro ao carregar dados.");
      } finally {
        setLoading(false);
      }
    };

    fetchThemesAndCompany();
  }, [companyId]);

  const handleThemeSelection = (id: string) => {
    setSelectedTheme(id);
  };

  const handleSaveTheme = async () => {
    try {
      if (!selectedTheme || selectedTheme === currentThemeId) {
        showNotification("Nenhuma alteração realizada no tema.", "info");
        return;
      }

      await companyService.updateCompanyTheme(companyId!, selectedTheme);
      showNotification("Tema atualizado com sucesso!", "success");
      setCurrentThemeId(selectedTheme);
    } catch (err: any) {
      showNotification(err.message || "Erro ao salvar tema.", "error");
    }
  };

  if (!companyId) {
    return (
      <div className="flex items-center justify-center h-screen">
        <p className="text-red-500 text-lg">ID da empresa não foi fornecido.</p>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <p className="text-white text-lg">Carregando dados...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-screen">
        <p className="text-red-500 text-lg">{error}</p>
      </div>
    );
  }

  const currentThemeName =
    themes.find((theme) => theme.id === currentThemeId)?.name || "Desconhecido";

  return (
    <main className="min-h-screen px-8 py-8 relative">
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 -z-10"></div>

      <div className="absolute top-40 left-4 z-30">
        <button
          onClick={() => router.push(`/store?company=${companyId}`)}
          className="flex items-center gap-2 text-white bg-gray-800 px-4 py-2 rounded-lg shadow-md hover:bg-gray-700 transition"
        >
          <FiArrowLeft className="w-5 h-5" />
          Voltar
        </button>
      </div>

      <header className="text-center mt-12 relative z-20">
        <div className="flex flex-col items-center justify-center gap-4 mb-6">
          {companyInfo?.logoUrl && (
            <img
              src={companyInfo.logoUrl}
              alt={companyInfo.name}
              className="w-20 h-20 md:w-24 md:h-24 object-cover rounded-full border-4 border-indigo-500"
            />
          )}
          <h1 className="text-3xl font-bold text-white">{companyInfo?.name || "Empresa"}</h1>
        </div>

        <div className="bg-indigo-600 p-4 rounded-lg shadow-md inline-block">
          <h2 className="text-lg font-semibold text-white">Tema Atual:</h2>
          <p className="text-white text-xl font-bold">{currentThemeName}</p>
        </div>

        <p className="text-gray-300 mt-4 text-lg">
          Personalize o estilo visual da sua loja selecionando um novo tema.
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
              src={theme.previewUrl}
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
