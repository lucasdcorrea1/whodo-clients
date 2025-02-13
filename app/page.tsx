"use client";

import React, { useState, useEffect } from "react";
import HomeInfo from "../components/main/HomeInfo";
import BackgroundCanvas from "../components/main/StarBackground"; // Importa o background estilizado
import ChatBot from "@/components/sub/ChatBot";


interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>;
}

export default function Home() {
  const [isClient, setIsClient] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);

  useEffect(() => {
    setIsClient(true);

    const handleBeforeInstallPrompt = (e: Event) => {
      if ("prompt" in e && typeof (e as BeforeInstallPromptEvent).prompt === "function") {
        e.preventDefault();
        setDeferredPrompt(e as BeforeInstallPromptEvent);
      }
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
    return () => {
      window.removeEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
    };
  }, []);

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      await deferredPrompt.prompt();
      const result = await deferredPrompt.userChoice;
      console.log("User choice:", result);
      setDeferredPrompt(null);
    }
  };

  if (!isClient) {
    return <div suppressHydrationWarning>Carregando...</div>;
  }

  return (
    <main id="home" className="relative h-full w-full overflow-hidden">
      {/* Background Canvas */}

      <BackgroundCanvas />
      <ChatBot />

      {/* Conteúdo da Página */}
      <div className="flex flex-col relative z-20">

        <HomeInfo />
      </div>
    </main>
  );
}
