"use client";

import React, { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { FiArrowLeft, FiExternalLink, FiMenu, FiSave } from "react-icons/fi";

import { useGlobalContext } from "@/contexts/GlobalContext";
import { useNotification } from "@/contexts/NotificationContext";
import { themeService, companyService, templateService } from "@/services/AdminService";
import ThemeEditorModal from "../../../components/main/ThemeEditorModal";
import { IoClose, IoColorFillOutline } from "react-icons/io5";
import MyDndEditor from "@/components/main/myDndEditor/MyDndEditor";
import { FaEye } from "react-icons/fa";
import { Dialog, DialogTitle, useMediaQuery } from "@mui/material";

const ThemeLayoutPage: React.FC = () => {
  const searchParams = useSearchParams();
  const companyId = searchParams.get("company");
  const themeId = searchParams.get("theme");

  const router = useRouter();
  const [companyInfo, setCompanyInfo] = useState<any>(null);
  const [error, setError] = useState<string>("");

  const { showNotification } = useNotification();
  const { showLoading, hideLoading } = useGlobalContext();
  const [template, setTemplate] = useState<any>();
  const [isThemeEditorOpen, setIsThemeEditorOpen] = useState<boolean>(false);
  const [previewJson, setPreviewJson] = useState<any>("{}");
  const [availableBlocksDialogOpen, setAvailableBlocksDialogOpen] = useState(false);

  // Aqui armazenamos a função de salvamento do MyDndEditor
  const [saveLayoutFn, setSaveLayoutFn] = useState<(() => void) | null>(null);

  const handleCloseThemeEditor = () => {
    setIsThemeEditorOpen(false);
  };

  const handleEditColors = () => {
    setIsThemeEditorOpen(true);
  };

  // Chamado ao clicar no botão "Salvar"
  const handleSave = async () => {
    const jsonData = JSON.stringify(previewJson, null, 2);
    try {
      await templateService.updateTemplate(template.id, { jsonData });
      showNotification("Layout salvo com sucesso!", "success");
    } catch (err: any) {
      console.error(err);
      showNotification("Erro ao salvar o layout", "error");
    }
  };


  const handleThemeData = async () => {
    showLoading();
    try {
      if (!companyId) {
        throw new Error("ID da empresa não fornecido.");
      }

      if (!themeId) {
        throw new Error("ID do template não fornecido.");
      }

      const companyData = await companyService.getCompanyById(companyId);
      const templateData = await templateService.getTemplateById(themeId);

      if (!companyData || !companyData.themeId) {
        throw new Error("Empresa não encontrada ou tema não definido.");
      }

      setCompanyInfo(companyData);
      setTemplate(templateData);
    } catch (err: any) {
      setError(err.message || "Erro ao carregar dados.");
    } finally {
      hideLoading();
    }
  };

  const handleAvailableBlocksDialogOpen = () => setAvailableBlocksDialogOpen(true);

  const [previewModal, setPreviewModalOpen] = useState<boolean>(false);
  const handlePreview = () => setPreviewModalOpen(true);

  useEffect(() => {
    console.log({template});
    
  }, [template])
  useEffect(() => {
    handleThemeData();
  }, [companyId]);

  if (!companyId) {
    return (
      <div className="flex items-center justify-center h-screen">
        <p className="text-red-500 text-lg">
          ID da empresa não foi fornecido.
        </p>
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

  return (
    <main className="min-h-screen px-4 md:px-2 sm:px-2 py-8 relative">
      <Dialog
        className="overflow-hidden"
        fullWidth
        maxWidth="lg"
        open={previewModal}
        onClose={() => setPreviewModalOpen(false)}
        sx={{
          "& .MuiDialog-paperWidthLg": {
            overflow: "hidden", // remove scroll do container
          },
        }}
      >
        <DialogTitle className="bg-gray-800 text-white">
          <div className="flex items-center gap-2">
            <FaEye className="w-6 h-6" />
            <span>Prévia da Loja</span>
          </div>
          <button
            onClick={() => setPreviewModalOpen(false)}
            className="absolute top-2 right-2 text-white bg-gray-700 hover:bg-gray-600 rounded-full p-2"
          >
            <IoClose className="w-5 h-5" />
          </button>
        </DialogTitle>
        <div className="relative mx-auto h-[100vh] -mb-20 w-full overflow-hidden shadow-2xl bg-gray-800 z-30">
          <iframe
            id="preview-iframe"
            src={`https://e.brillify.com.br/store/preview?json=${encodeURIComponent(JSON.stringify(previewJson))}`}
            title={`Prévia da Loja`}
            className="w-full h-full border-none pointer-none"
          ></iframe>
        </div>

      </Dialog>
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 -z-10"></div>

      <motion.div
        className="absolute top-28 left-12 sm:left-16 md:left-28 z-30"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <button
          onClick={() => router.push(`/store`)}
          className="flex items-center gap-3 text-white bg-gray-800 px-5 py-3 rounded-lg shadow-md hover:bg-gray-700 transition-all"
        >
          <FiArrowLeft className="w-6 h-6" />
          <span className="text-lg font-medium">Voltar</span>
        </button>
      </motion.div>



      <header className="text-center mt-12 relative z-20">
        <div className="flex flex-col items-center justify-center gap-4 mb-6">
          {companyInfo?.logoUrl && (
            <img
              src={companyInfo.logoUrl}
              alt={companyInfo.name}
              className="w-20 h-20 md:w-24 md:h-24 object-cover rounded-full border-4 border-indigo-500"
            />
          )}
          <h1 className="text-3xl font-bold text-white">
            {companyInfo?.name || "Empresa"}
          </h1>
        </div>

        <p className="text-gray-300 mt-4 text-lg">
          Personalize sua página Home.
        </p>
      </header>

      {/* Passamos registerSaveFunc para que MyDndEditor envie a função de salvar */}
      <MyDndEditor
        template={template?.jsonData}
        setPreviewJson={setPreviewJson}
        templateId={themeId}
        registerSaveFunc={(fn: any) => setSaveLayoutFn(() => fn)}
      />

      {/* Botão fixo para ações */}
      <div
        className={`fixed bottom-20 right-5 flex flex-col items-end z-50 transition-all duration-300`}
      >
        <div className="flex flex-col items-end gap-4 mt-4">
          <button
            onClick={handleEditColors}
            className="bg-indigo-500 text-white px-4 py-2 rounded-full shadow-lg transition-all hover:bg-indigo-600 hover:scale-105"
          >
            <IoColorFillOutline className="inline mr-2" />
            Cores
          </button>
          <button
            onClick={handlePreview}
            className="bg-indigo-500 text-white px-4 py-2 rounded-full shadow-lg transition-all hover:bg-indigo-600 hover:scale-105"
          >
            <FaEye className="inline mr-2" />
            Preview
          </button>
          <button
            onClick={handleSave}
            className="bg-green-500 text-white px-4 py-2 rounded-full shadow-lg transition-all hover:bg-green-600 hover:scale-105"
          >
            <FiSave className="inline mr-2" />
            Salvar
          </button>
        </div>
      </div>

      {isThemeEditorOpen && companyInfo && (
        <ThemeEditorModal
          themeData={companyInfo}
          onClose={handleCloseThemeEditor}
          handleReloadTheme={handleThemeData}
        />
      )}
    </main>
  );
};

export default ThemeLayoutPage;
