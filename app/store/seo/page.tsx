"use client";

import React, { useState, useEffect, ChangeEvent } from "react";
import { Backdrop, CircularProgress } from "@mui/material";
import { FiUpload, FiArrowLeft, FiRefreshCw, FiSave } from "react-icons/fi";
import { useNotification } from "@/contexts/NotificationContext";
import { companyService } from "@/services/AdminService";
import { useSearchParams, useRouter } from "next/navigation";
import { IAService } from "@/services/IAService";
import FloatingMenuSEO from "@/components/main/FloatingMenuSEO";

interface SEOForm {
  siteTitle: string;
  metaDescription: string;
  companyLogo: string;
  siteKeywords: string;
}

interface Company {
  id: string;
  name: string;
  themeId: string;
  description?: string;
  logoUrl?: string;
}

function extractJSON(responseText: string): any {
  let cleaned = responseText.replace(/```/g, "").trim();
  const jsonStart = cleaned.indexOf("{");
  if (jsonStart === -1) {
    throw new Error("JSON não encontrado na resposta");
  }
  cleaned = cleaned.substring(jsonStart);
  const jsonMatch = cleaned.match(/\{[\s\S]*\}/);
  if (!jsonMatch) {
    throw new Error("Não foi possível extrair o JSON");
  }
  return JSON.parse(jsonMatch[0]);
}

const SEOSettingsPage: React.FC = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const selectedCompanyId = searchParams.get("company");
  const { showNotification } = useNotification();

  const [form, setForm] = useState<SEOForm>({
    siteTitle: "",
    metaDescription: "",
    companyLogo: "",
    siteKeywords: "",
  });
  const [loading, setLoading] = useState<boolean>(true);
  const [generating, setGenerating] = useState<boolean>(false);
  const [initialized, setInitialized] = useState<boolean>(false);

  useEffect(() => {
    const fetchCompany = async () => {
      if (!selectedCompanyId) {
        setLoading(false);
        return;
      }
      try {
        setLoading(true);
        const company: Company = await companyService.getCompanyById(selectedCompanyId);
        if (!initialized) {
          setForm({
            siteTitle: company.name || "",
            metaDescription: company.description || "",
            companyLogo: company.logoUrl || "",
            siteKeywords: "",
          });
          setInitialized(true);
        }
      } catch (error: any) {
        showNotification(error.message || "Erro ao carregar dados.", "error");
      } finally {
        setLoading(false);
      }
    };
    fetchCompany();
  }, [selectedCompanyId, showNotification, initialized]);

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

  const handleGenerateWithAI = async () => {
    if (!form.siteTitle) {
      showNotification("O título do site (nome da loja) é obrigatório para gerar configurações.", "error");
      return;
    }
    setGenerating(true);
    try {
      const prompt = `Você é um especialista em SEO. Com base no nome da loja "${form.siteTitle}" e na descrição "${form.metaDescription}", gere um objeto JSON com as seguintes chaves obrigatórias:
{
  "siteTitle": "<Título SEO gerado automaticamente>",
  "metaDescription": "<Meta descrição gerada automaticamente>",
  "siteKeywords": "<Palavras-chave geradas automaticamente>"
}
Retorne SOMENTE o objeto JSON, sem nenhum texto ou formatação extra.`;
      const aiResponse = await IAService.getSEOData(prompt);
      console.log({ aiResponse });
      const data = extractJSON(aiResponse);
      console.log({ data });
      const newSiteTitle = data.siteTitle || data.site_title || form.siteTitle;
      const newMetaDescription = data.metaDescription || data.meta_description || form.metaDescription;
      const newSiteKeywords = data.siteKeywords || data.site_keywords || form.siteKeywords;
      setForm((prev) => ({
        ...prev,
        siteTitle: newSiteTitle,
        metaDescription: newMetaDescription,
        siteKeywords: newSiteKeywords,
      }));
      showNotification("Dados gerados com sucesso pela IA.", "success");
    } catch (error: unknown) {
      console.error("Erro ao gerar configurações com IA", error);
      showNotification("Erro ao gerar configurações com IA.", "error");
    } finally {
      setGenerating(false);
    }
  };

  const handleSave = async () => {
    try {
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

  // Definindo as opções do menu flutuante com tooltips que aparecem ao hover (na lateral oposta)
  const menuOptions = [
    {
      description: "Voltar",
      icon: <FiArrowLeft size={20} className="text-white" />,
      action: () => router.back(),
      bgClass: "bg-gray-800",
    },
    {
      description: "Gere com IA (somente Evolution).",
      icon: <FiRefreshCw size={20} className="text-white" />,
      action: handleGenerateWithAI,
      bgClass: "bg-gradient-to-r from-blue-700 via-purple-500 to-purple-600",
    },
    {
      description: "Salvar",
      icon: <FiSave size={20} className="text-white" />,
      action: handleSave,
      bgClass: "bg-green-500",
    },
  ];

  return (
    <>
      {generating && (
        <Backdrop
          open
          sx={{
            zIndex: 9999,
            color: "#fff",
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
          }}
        >
          <CircularProgress color="inherit" />
        </Backdrop>
      )}
      <main className="min-h-screen px-4 sm:px-8 py-16 relative z-20">
        <div className="max-w-4xl mx-auto bg-gray-800/80 backdrop-blur-lg rounded-lg shadow-lg p-6 sm:p-8 text-white">
          <header className="mb-8 text-center">
            <h1 className="text-3xl sm:text-4xl font-bold">Configurações de SEO</h1>
            <p className="text-gray-300 mt-2">Gerencie as informações de SEO da sua empresa.</p>
          </header>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-gray-700 p-6 rounded-lg shadow-sm">
              <h2 className="text-xl font-semibold mb-4">Logo da Empresa</h2>
              <div className="flex flex-col sm:flex-row items-center gap-6">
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
                    <FiUpload size={18} />
                    Alterar Logo
                  </label>
                </div>
              </div>
            </div>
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
        </div>
      </main>
      <FloatingMenuSEO options={menuOptions} />
    </>
  );
};

export default SEOSettingsPage;
