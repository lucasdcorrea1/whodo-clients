"use client";

import React, { useState, useEffect, ChangeEvent } from "react";
import { FiSave, FiUpload } from "react-icons/fi";
import { useNotification } from "@/contexts/NotificationContext";
import { companyService } from "@/services/AdminService";
import { useSearchParams } from "next/navigation";

// Interface para o formulário de SEO
interface SEOForm {
  siteTitle: string;
  metaDescription: string;
  companyLogo: string;
  siteKeywords: string;
}

// Interface para a empresa
interface Company {
  id: string;
  name: string;
  themeId: string;
  description?: string; // Campo opcional
  logoUrl?: string; // Campo opcional
}

const SEOSettingsPage: React.FC = () => {
  const searchParams = useSearchParams();
  const selectedCompanyId = searchParams.get("company");
  const [form, setForm] = useState<SEOForm>({
    siteTitle: "",
    metaDescription: "",
    companyLogo: "",
    siteKeywords: "",
  });
  const [loading, setLoading] = useState<boolean>(true);
  const { showNotification } = useNotification();

  useEffect(() => {
    const fetchCompany = async () => {
        if (!selectedCompanyId) {
            setLoading(false);
            return;
        }

        try {
            setLoading(true);
            const company: Company = await companyService.getCompanyById(selectedCompanyId);
            setForm({
                siteTitle: company.name || "",
                metaDescription: company.description || "",
                companyLogo: company.logoUrl || "",
                siteKeywords: "",
            });
        } catch (error: any) {
            showNotification(error.message || "Erro ao carregar dados.", "error");
        } finally {
            setLoading(false);
        }
    };

    fetchCompany();
}, [selectedCompanyId, showNotification]); // Incluído showNotification


  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((prevForm) => ({ ...prevForm, [name]: value }));
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const previewURL = URL.createObjectURL(file);
      setForm((prevForm) => ({ ...prevForm, companyLogo: previewURL }));
    }
  };

  const handleSave = async () => {
    try {
      // Lógica para salvar no backend pode ser implementada aqui
      showNotification("Configurações salvas com sucesso!", "success");
    } catch (error: any) {
      showNotification(error.message || "Erro ao salvar configurações.", "error");
    }
  };

  if (!selectedCompanyId) {
    return <p className="text-center text-red-500">Nenhuma empresa foi selecionada.</p>;
  }

  if (loading) {
    return <p className="text-center text-white">Carregando dados...</p>;
  }

  return (
    <main className="min-h-screen px-8 py-16 relative z-20">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br -z-10"></div>

      <div className="max-w-4xl mx-auto bg-gray-800/80 backdrop-blur-lg rounded-lg shadow-lg p-8 text-white">
        <header className="mb-8 text-center">
          <h1 className="text-3xl font-bold">Configurações de SEO</h1>
          <p className="text-gray-300 mt-2">Gerencie as informações de SEO da sua empresa.</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Logo Section */}
          <div className="bg-gray-700 p-6 rounded-lg shadow-sm">
            <h2 className="text-xl font-semibold mb-4">Logo da Empresa</h2>
            <div className="flex items-center gap-6">
              <img
                src={form.companyLogo || "/placeholder.png"}
                alt="Logo da Empresa"
                className="w-32 h-32 object-cover rounded-full border-2 border-gray-600"
              />
              <div>
                <input
                  type="file"
                  id="companyLogo"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="hidden"
                />
                <label
                  htmlFor="companyLogo"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-500 text-white rounded-lg shadow hover:bg-indigo-600 transition cursor-pointer"
                >
                  <FiUpload className="text-lg" />
                  Alterar Logo
                </label>
              </div>
            </div>
          </div>

          {/* Site Info Section */}
          <div className="bg-gray-700 p-6 rounded-lg shadow-sm">
            <h2 className="text-xl font-semibold mb-4">Informações do Site</h2>
            <div className="mb-4">
              <label className="block text-gray-300 font-medium mb-2">Título do Site</label>
              <input
                type="text"
                name="siteTitle"
                value={form.siteTitle}
                onChange={handleChange}
                className="w-full px-4 py-2 bg-gray-800 border border-gray-600 rounded-lg focus:ring focus:ring-indigo-500 text-white"
              />
            </div>
            <div className="mb-4">
              <label className="block text-gray-300 font-medium mb-2">Meta Descrição</label>
              <textarea
                name="metaDescription"
                value={form.metaDescription}
                onChange={handleChange}
                className="w-full px-4 py-2 bg-gray-800 border border-gray-600 rounded-lg focus:ring focus:ring-indigo-500 text-white"
                rows={3}
              />
            </div>
          </div>
        </div>

        {/* Keywords Section */}
        <div className="bg-gray-700 p-6 rounded-lg shadow-sm mt-8">
          <h2 className="text-xl font-semibold mb-4">Palavras-chave</h2>
          <input
            type="text"
            name="siteKeywords"
            value={form.siteKeywords}
            onChange={handleChange}
            className="w-full px-4 py-2 bg-gray-800 border border-gray-600 rounded-lg focus:ring focus:ring-indigo-500 text-white"
            placeholder="Exemplo: marketing, vendas, produto"
          />
        </div>

        {/* Save Button */}
        <div className="text-center mt-8">
          <button
            onClick={handleSave}
            className="inline-flex items-center gap-2 px-6 py-3 bg-green-500 text-white rounded-lg shadow hover:bg-green-600 transition"
          >
            <FiSave className="text-lg" />
            Salvar Configurações
          </button>
        </div>
      </div>
    </main>
  );
};

export default SEOSettingsPage;
