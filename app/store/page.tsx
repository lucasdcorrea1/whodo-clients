"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { FiBox, FiLayers, FiSettings, FiExternalLink } from "react-icons/fi";
import { companyService } from "@/services/AdminService";

// Tipos para as empresas
interface Company {
  id: string;
  name: string;
  logoUrl?: string;
  storePath?: string;
}

// Itens do menu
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

const StorePage: React.FC = () => {
  const [companies, setCompanies] = useState<Company[]>([]); // Estado com tipo Company[]
  const [selectedCompany, setSelectedCompany] = useState<string | null>(null); // ID da empresa selecionada
  const router = useRouter();

  useEffect(() => {
    const fetchCompanies = async () => {
      try {
        const data = await companyService.getUserCompanies();
        setCompanies(data);
        setSelectedCompany(data[0]?.id || null);
      } catch (error) {
        console.error("Erro ao carregar empresas:", error);
      }
    };

    fetchCompanies();
  }, []);

  const handleNavigation = (path: string) => {
    if (selectedCompany) {
      router.push(`${path}?company=${selectedCompany}`);
    }
  };

  const handleRedirectToStore = () => {
    const company = companies.find((c) => c.id === selectedCompany);
    if (company) {
      router.push(company.storePath || `/store/${company.name}`);
    }
  };

  return (
    <main className="min-h-screen px-6 md:px-12 py-6 relative z-20">
      {/* Header */}
      <header className="text-center mb-8">
        <h1 className="text-4xl font-bold text-white mt-4">Gerenciamento de Lojas</h1>
        <p className="text-gray-300 mt-2">Selecione a empresa e acesse as ferramentas administrativas.</p>

        {/* Seleção de empresas */}
        <div className="mt-6 flex justify-center gap-6 flex-wrap z-20">
          {companies.length > 0 ? (
            companies.map((company) => (
              <motion.div
                key={company.id}
                onClick={() => setSelectedCompany(company.id)}
                className={`relative w-20 h-20 md:w-24 md:h-24 rounded-full shadow-md cursor-pointer border-4 ${
                  selectedCompany === company.id
                    ? "border-indigo-500 ring-2 ring-indigo-300"
                    : "border-gray-700"
                } bg-gray-800 hover:border-indigo-400 transition-all`}
                whileHover={{ scale: 1.1 }}
              >
                <img
                  src={company.logoUrl || "/default-logo.svg"}
                  alt={company.name}
                  className="w-full h-full object-cover rounded-full"
                />
                <p className="absolute bottom-0 w-full text-center bg-black/50 text-white text-xs py-1 rounded-b-full">
                  {company.name}
                </p>
              </motion.div>
            ))
          ) : (
            <p className="text-gray-400">Nenhuma empresa encontrada.</p>
          )}
        </div>
      </header>

      {/* Menu */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 z-20">
        {menuItems.map((item, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.05 }}
            className="bg-gray-800 p-6 rounded-lg shadow-lg hover:shadow-2xl transition-all cursor-pointer"
            onClick={() => handleNavigation(item.path)}
          >
            <div className="flex items-center gap-4">
              {item.icon}
              <div>
                <h2 className="text-lg font-semibold text-white">{item.label}</h2>
                <p className="text-gray-400 text-sm">{item.description}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Botão fixo "Acessar Loja" */}
      <button
        onClick={handleRedirectToStore}
        className="fixed bottom-8 right-8 bg-indigo-500 hover:bg-indigo-600 text-white px-6 py-3 rounded-full flex items-center gap-2 shadow-lg transform hover:scale-110 z-30"
      >
        <FiExternalLink className="w-5 h-5" />
        <span className="hidden md:block">Acessar Loja</span>
      </button>
    </main>
  );
};

export default StorePage;
