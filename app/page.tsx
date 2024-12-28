"use client";

import React, { useState, useEffect } from "react";
import Encryption from "../components/main/Encryption";
import Hero from "../components/main/Hero";
import Projects from "../components/main/Projects";
import Products from "../components/main/Products";
import Subscriptions from "../components/main/Subscriptions";

export default function Home() {
  const [isClient, setIsClient] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isSupported, setIsSupported] = useState(true);

  useEffect(() => {
    setIsClient(true); // Define que o cliente assumiu o controle.

    // Adiciona o listener para o evento `beforeinstallprompt`
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault(); // Previne o comportamento padrão do navegador
      setDeferredPrompt(e as BeforeInstallPromptEvent); // Armazena o evento para uso posterior
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);

    // Verifica se o navegador suporta o evento
    if (!window.matchMedia("(display-mode: standalone)").matches && !window.BeforeInstallPromptEvent) {
      setIsSupported(false);
    }

    return () => {
      window.removeEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
    };
  }, []);

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      try {
        deferredPrompt.prompt(); // Mostra o prompt de instalação
        const result = await deferredPrompt.userChoice; // Aguarda a escolha do usuário
        console.log("User choice:", result);
        setDeferredPrompt(null); // Reseta o prompt após o uso
      } catch (error) {
        console.error("Erro ao tentar instalar o aplicativo:", error);
      }
    } else {
      alert(
        "O navegador não suporta a instalação direta via botão. Para instalar, use as opções do navegador, como 'Adicionar à Tela Inicial'."
      );
    }
  };

  // Renderiza um fallback vazio até que o cliente assuma o controle.
  if (!isClient) {
    return <div suppressHydrationWarning />;
  }

  return (
    <main id="home" className="h-full w-full">
      <div className="flex flex-col">
        <Hero />
        <Subscriptions />
        <Products />
        {/* <Projects /> */}
        <Encryption />
        <button
          onClick={handleInstallClick}
          className={`p-2 text-white rounded-md ${
            isSupported ? "bg-blue-500" : "bg-gray-500 cursor-not-allowed"
          }`}
          style={{
            zIndex: 9999,
            position: "fixed",
            bottom: "20px",
            right: "20px",
          }}
          disabled={!isSupported}
        >
          {isSupported ? "Instalar o Aplicativo" : "Instalação não suportada"}
        </button>
      </div>
    </main>
  );
}

// Define o tipo específico para o evento de instalação do PWA
interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}
