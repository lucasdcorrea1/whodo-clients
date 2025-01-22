"use client";

import React, { useState } from "react";
import Lottie from "lottie-react";
import animationDetails from "@/animations/Animation04.json";
import rocketAnimation from "@/animations/Animation05.json"; // Animação do foguete
import { useAuth } from "@/contexts/AuthProvider";
import { useNotification } from "@/contexts/NotificationContext";
import { useRouter } from "next/navigation";

const PlanDetails = ({ plan, onBack }: { plan: any; onBack: () => void }) => {
  const [step, setStep] = useState<"animation1" | "animation2">("animation1");
  const { isAuthenticated } = useAuth();
  const { showNotification } = useNotification();
  const router = useRouter();

  const handleSubscribe = async () => {
    if (!isAuthenticated) {
      showNotification("Por favor, faça login para continuar.", "warning");
      return;
    }

    // Troca para a animação do foguete imediatamente
    setStep("animation2");

    // Redireciona rapidamente para a página de checkout
    setTimeout(() => {
      router.push("/plan/checkout");
    }, 500); // Redireciona após 500ms
  };

  return (
    <div
      className="relative flex items-center justify-center w-full min-h-screen px-4 py-12"
      style={{
        background: `linear-gradient(${plan.gradient})`, // Gradiente do JSON no fundo
      }}
    >
      {/* Card principal */}
      <div
        className={`p-8 bg-gray-800/60 backdrop-blur-lg rounded-xl shadow-lg max-w-lg w-full transition-all duration-300 ${
          step === "animation2" ? "opacity-0" : "opacity-100"
        }`}
      >
        <h2 className="text-4xl font-bold text-center mb-4 text-white">
          {plan.name}
        </h2>
        <p className="text-gray-300 text-center mb-6">{plan.description}</p>
        <div className="flex justify-center">
          <Lottie
            animationData={animationDetails}
            className="w-48 h-48 mx-auto mb-6"
          />
        </div>
        <ul className="space-y-3 text-gray-300 mb-6">
          {plan.details.map((detail: string, index: number) => (
            <li key={index} className="flex items-center text-sm">
              <span className="w-3 h-3 bg-blue-600 rounded-full mr-3"></span>
              {detail}
            </li>
          ))}
        </ul>
        <div className="mt-6 flex justify-center gap-4">
          <button
            onClick={handleSubscribe}
            className="bg-blue-600 text-white px-6 py-3 rounded-full shadow-lg hover:bg-blue-700 transition transform hover:scale-105"
          >
            Assinar Agora
          </button>
          <button
            onClick={onBack}
            className="bg-gray-600 text-white px-6 py-3 rounded-full shadow-lg hover:bg-gray-700 transition transform hover:scale-105"
          >
            Voltar
          </button>
        </div>
      </div>

      {/* Animação do foguete */}
      {step === "animation2" && (
        <div className="absolute inset-0 flex items-center justify-center bg-transparent">
          <Lottie
            animationData={rocketAnimation}
            className="w-48 h-48 animate-rocket"
            style={{ background: "transparent" }}
          />
        </div>
      )}
    </div>
  );
};

export default PlanDetails;
