"use client";

import React, { useState, useEffect } from "react";
import Encryption from "../components/main/Encryption";
import Hero from "../components/main/Hero";
import Projects from "../components/main/Projects";
import Products from "../components/main/Products";
import Subscriptions from "../components/main/Subscriptions";

// Tipagem para o evento `beforeinstallprompt`
interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>;
}

declare global {
  interface Window {
    BeforeInstallPromptEvent?: BeforeInstallPromptEvent;
  }
}

export default function Home() {
  const [isClient, setIsClient] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);

  useEffect(() => {
    setIsClient(true); // Define que o cliente assumiu o controle.

    // Adiciona o listener para o evento `beforeinstallprompt`
    const handleBeforeInstallPrompt = (e: Event) => {
      if (e instanceof BeforeInstallPromptEvent) {
        e.preventDefault(); // Previne o comportamento padrão do navegador
        setDeferredPrompt(e); // Armazena o evento para uso posterior
      }
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);

    return () => {
      window.removeEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
    };
  }, []);

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      await deferredPrompt.prompt(); // Mostra o prompt
      const result = await deferredPrompt.userChoice; // Aguarda a escolha do usuário
      console.log("User choice:", result);
      setDeferredPrompt(null); // Reseta o prompt
    }
  };

  // Renderiza um fallback até que o cliente assuma o controle.
  if (!isClient) {
    return <div suppressHydrationWarning>Carregando...</div>;
  }

  return (
    <main id="home" className="h-full w-full">
      <div className="flex flex-col">
        <Hero />
        <Subscriptions />
        <Products />
        {/* <Projects /> */}
        <Encryption />
        {deferredPrompt && (
          <button
            onClick={handleInstallClick}
            className="mt-4 p-2 bg-blue-500 text-white rounded-md self-center"
          >
            Instalar o Aplicativo
          </button>
        )}
      </div>
    </main>
  );
}
