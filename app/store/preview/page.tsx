"use client";

import React, { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { FiArrowLeft, FiExternalLink, FiMenu, FiX } from "react-icons/fi";

const AlphaPreview = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [hideButtons, setHideButtons] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [companyName, setCompanyName] = useState<string | null>(null);

  useEffect(() => {
    // Obter o parâmetro `company` da query string
    const company = searchParams.get("company");
    if (company) {
      setCompanyName(company);
    } else {
      // Redireciona para a seleção de lojas caso o parâmetro esteja ausente
      router.push("/store");
    }
  }, [searchParams, router]);

  const handleBack = () => {
    router.push("/store"); // Voltar para a seleção de temas
  };

  const handleVisitStore = () => {
    if (companyName) {
      window.open(`https://e.brillify.com.br/`, "_blank"); // Abrir a loja específica
    }
  };

  // Monitorar a posição do footer e esconder os botões
  useEffect(() => {
    const handleScroll = () => {
      const footer = document.getElementById("footer");
      if (footer) {
        const footerTop = footer.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;

        // Esconder os botões quando o footer está visível na viewport
        setHideButtons(footerTop < windowHeight);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <main className="min-h-screen px-8 py-8 relative bg-gradient-to-br z-20">
      {/* Header */}

      {/* Iframe para exibição do site */}
      <div className="relative mx-auto h-[80vh] -mb-20 w-[80vw] rounded-[25px] overflow-hidden shadow-2xl bg-gray-800 z-30">
        <iframe
          id="preview-iframe"
          src={`https://clownfish-app-ox85b.ondigitalocean.app/`}
          title={`Prévia da Loja - ${companyName}`}
          className="w-full h-full border-none"
        ></iframe>
      </div>

      {/* Menu Flutuante com Botões */}
      <div
        className={`fixed bottom-20 right-5 flex flex-col items-end z-40 transition-all duration-300 ${
          hideButtons ? "opacity-0 pointer-events-none" : "opacity-100"
        }`}
      >
        {/* Botão de Expandir/Recolher Menu */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="bg-indigo-500 text-white p-4 rounded-full shadow-lg transition-all hover:bg-indigo-600 hover:scale-105"
        >
          {menuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>

        {/* Botões do Menu */}
        {menuOpen && (
          <div className="flex flex-col items-end gap-4 mt-4">
            <button
              onClick={handleBack}
              className="bg-indigo-500 text-white px-4 py-2 rounded-full shadow-lg transition-all hover:bg-indigo-600 hover:scale-105"
            >
              <FiArrowLeft className="inline mr-2" />
              Voltar
            </button>
            <button
              onClick={handleVisitStore}
              className="bg-green-500 text-white px-4 py-2 rounded-full shadow-lg transition-all hover:bg-green-600 hover:scale-105"
            >
              <FiExternalLink className="inline mr-2" />
              Acessar Loja
            </button>
          </div>
        )}
      </div>

      <footer id="footer" className="relative z-10">
        {/* Footer que você já possui */}
      </footer>
    </main>
  );
};

export default AlphaPreview;
