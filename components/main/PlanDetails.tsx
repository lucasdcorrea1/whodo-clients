"use client";

import React, { useState } from "react";
import Lottie from "lottie-react";
import animationDetails from "@/animations/Animation04.json";
import rocketAnimation from "@/animations/Animation05.json"; // Animação do foguete
import { useAuth } from "@/contexts/AuthProvider";
import { useRouter } from "next/navigation";
import LoginFormModal from "../modals/LoginFormModal"; // Import do LoginModal

const PlanDetails = ({ plan, onBack }: { plan: any; onBack: () => void }) => {
  const [step, setStep] = useState<"animation1" | "animation2">("animation1");
  const [rocketVisible, setRocketVisible] = useState(false); // Controle do foguete subindo
  const { isAuthenticated } = useAuth();
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false); // Controle do modal de login
  const router = useRouter();

  const handleSubscribe = async () => {
    if (!isAuthenticated) {
      setIsLoginModalOpen(true); // Abre o modal de login
      return;
    }

    // Ativa o foguete subindo
    setStep("animation2");
    setRocketVisible(true);

    // Redireciona após a animação do foguete
    setTimeout(() => {
      router.push("/plan/checkout");
    }, 1200); // Atraso de 1.2 segundos para completar a animação
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      {/* Gradiente ao redor do card */}
      <div
        className={`p-[6px] rounded-[20px] transition-all duration-300 ${
          step === "animation2" ? "opacity-0 translate-y-6" : "opacity-100 translate-y-0"
        }`}
        style={{
          background: `linear-gradient(${plan.gradient})`,
        }}
      >
        {/* Card principal */}
        <div className="p-6 bg-gray-800 rounded-[20px] shadow-lg backdrop-blur-lg max-w-lg w-full box-border">
          <h2 className="text-4xl font-bold text-center mb-4 text-white">
            {plan.name}
          </h2>
          <p className="text-gray-300 text-center mb-6">{plan.description}</p>
          <div className="flex justify-center">
            <Lottie
              animationData={animationDetails}
              className="w-40 h-40 mx-auto mb-6"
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
              className="bg-blue-600 text-white px-4 py-2 rounded-lg shadow-md hover:bg-blue-700 transition transform hover:scale-105 text-sm font-medium"
            >
              Assinar Agora
            </button>
            <button
              onClick={onBack}
              className="bg-gray-600 text-white px-4 py-2 rounded-lg shadow-md hover:bg-gray-700 transition transform hover:scale-105 text-sm font-medium"
            >
              Voltar
            </button>
          </div>
        </div>
      </div>

      {/* Animação do foguete */}
      {rocketVisible && (
        <div
          className="absolute inset-0 flex items-center justify-center"
          style={{
            animation: "rocketUp 1.2s ease-in-out forwards", // Foguete subindo
          }}
        >
          <Lottie
            animationData={rocketAnimation}
            className="w-48 h-48"
            style={{ background: "transparent" }}
          />
        </div>
      )}

      {/* Modal de Login */}
      {isLoginModalOpen && (
        <LoginFormModal
          onClose={() => setIsLoginModalOpen(false)} // Fecha o modal
          onLoginSuccess={() => {
            setIsLoginModalOpen(false); // Fecha o modal após sucesso no login
            handleSubscribe(); // Continua o processo de assinatura
          }}
        />
      )}

      {/* Estilo para a animação do foguete */}
      <style jsx>{`
        @keyframes rocketUp {
          0% {
            transform: translateY(0);
          }
          100% {
            transform: translateY(-300px);
          }
        }
      `}</style>
    </div>
  );
};

export default PlanDetails;
