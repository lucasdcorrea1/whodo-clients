"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { FiBox, FiLayers, FiSettings, FiExternalLink } from "react-icons/fi";
import { companyService } from "@/services/AdminService";
import { useGlobalContext } from "@/contexts/GlobalContext";
import FloatingActionButtons from "@/components/sub/FloatingActionButtons";

interface Company {
  id: string;
  name: string;
  logoUrl?: string;
  storePath?: string;
  themeName: string;
  themeId: string; // Adiciona o ID do tema
  status: "on" | "off";
}

const planStyles: Record<
  string,
  { gradient: string; ringColor: string; badgeColor: string }
> = {
  "Loja Grátis": {
    gradient: "from-green-300 via-green-400 to-green-500",
    ringColor: "ring-green-400",
    badgeColor: "bg-green-400",
  },
  "Loja Premium": {
    gradient: "from-purple-500 via-fuchsia-600 to-purple-800",
    ringColor: "ring-purple-400",
    badgeColor: "bg-purple-600",
  },
  "Loja Básica": {
    gradient: "from-cyan-400 via-blue-500 to-indigo-600",
    ringColor: "ring-blue-400",
    badgeColor: "bg-blue-500",
  },
  "Loja Intermediária": {
    gradient: "from-orange-300 via-orange-400 to-orange-500",
    ringColor: "ring-orange-400",
    badgeColor: "bg-orange-400",
  },
  Infinity: {
    gradient: "from-gray-800 via-gray-700 to-black",
    ringColor: "ring-gray-500",
    badgeColor: "bg-gray-700",
  },
};

const StorePage: React.FC = () => {
  const { showLoading, hideLoading } = useGlobalContext();
  const [companies, setCompanies] = useState<Company[]>([]);
  const [selectedCompany, setSelectedCompany] = useState<Company | null>(null);
  const router = useRouter();

  const fetchCompanies = async () => {
    showLoading();
    try {
      const res = await companyService.getUserCompanies();

      const companiesWithStatus: Company[] = res.map((company: any) => ({
        id: company.id,
        name: company.name,
        logoUrl: company.logoUrl || "",
        storePath: company.storePath || "",
        themeName: company.themeName || "Loja Grátis",
        themeId: company.themeId || "0", // Usa o ID do tema
        status: company.status || "on",
      }));

      setCompanies(companiesWithStatus);

      if (!selectedCompany && companiesWithStatus.length > 0) {
        setSelectedCompany((prev) => prev || companiesWithStatus[0]);
      }
    } catch (error) {
      console.error("Erro ao carregar empresas:", error);
    } finally {
      hideLoading();
    }
  };

  useEffect(() => {
    fetchCompanies();
  }, []);

  const handleSave = () => {
    if (selectedCompany) {
      console.log(`Salvar alterações da loja ${selectedCompany.name}`);
    } else {
      console.error("Nenhuma loja selecionada para salvar.");
    }
  };

  const handleEditColors = () => {
    if (selectedCompany) {
      console.log(`Editar cores da loja ${selectedCompany.name}`);
    } else {
      console.error("Nenhuma loja selecionada para editar cores.");
    }
  };

  const handleEditComponents = () => {
    if (selectedCompany) {
      router.push(
        `/store/layout?company=${selectedCompany.id}&theme=${selectedCompany.themeId}`
      );
    } else {
      console.error("Nenhuma loja selecionada para editar componentes.");
    }
  };

  return (
    <main className="min-h-screen px-6 md:px-12 py-6 pt-16 relative z-20">
      <header className="text-center mb-8">
        {selectedCompany ? (
          <div className="flex flex-col items-center justify-center">
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
              Gerencie a loja{" "}
              <span className="text-blue-400">{selectedCompany.name}</span>
            </h1>
            <div
              className={`px-4 py-2 text-sm font-semibold text-white rounded-full shadow-md ${
                planStyles[selectedCompany.themeName]?.badgeColor ||
                "bg-gray-700"
              }`}
            >
              {selectedCompany.themeName}
            </div>
          </div>
        ) : (
          <h1 className="text-3xl md:text-4xl font-bold text-white">
            Gerenciamento de Lojas
          </h1>
        )}
      </header>

      <div className="mt-4 flex justify-center gap-8 flex-wrap z-20">
        {companies.map((company) => {
          const style =
            planStyles[company.themeName] || planStyles["Loja Grátis"];
          return (
            <motion.div
              key={company.id}
              onClick={() => setSelectedCompany(company)}
              className={`relative w-28 h-28 md:w-36 md:h-36 rounded-full shadow-lg cursor-pointer border-4 ${
                selectedCompany?.id === company.id
                  ? `${style.ringColor} ring-4`
                  : "border-gray-500"
              } hover:border-indigo-400 transition-all`}
              style={{
                backgroundImage: `linear-gradient(${style.gradient})`,
              }}
              whileHover={{ scale: 1.1 }}
            >
              {company.logoUrl ? (
                <img
                  src={company.logoUrl}
                  alt={company.name}
                  className="w-full h-full object-cover rounded-full"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-gray-800 rounded-full">
                  <span className="text-white font-bold text-xl">
                    {company.name.charAt(0).toUpperCase()}
                  </span>
                </div>
              )}
              <p className="absolute bottom-0 w-full text-center bg-black/50 text-white text-xs py-1 rounded-b-full">
                {company.name}
              </p>
              <p className="absolute -bottom-6 w-full text-center text-xs font-medium">
                <span
                  className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full shadow ${
                    company.status === "on"
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-700"
                  }`}
                >
                  <span
                    className={`w-2.5 h-2.5 rounded-full ${
                      company.status === "on"
                        ? "bg-green-500"
                        : "bg-red-500"
                    }`}
                  ></span>
                  {company.status === "on" ? "Online" : "Offline"}
                </span>
              </p>
            </motion.div>
          );
        })}
      </div>

      {selectedCompany && (
        <FloatingActionButtons
          onSave={handleSave}
          companyId={selectedCompany.id}
          themeId={selectedCompany.themeId}
        />
      )}
    </main>
  );
};

export default StorePage;
