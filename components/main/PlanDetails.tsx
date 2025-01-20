"use client";

import React, { useState, useEffect } from "react";
import PaymentModal from "@/components/modals/PaymentModal";
import LoginFormModal from "@/components/modals/LoginFormModal";
import Lottie from "lottie-react";
import animationDetails from "@/animations/Animation04.json";
import { useAuth } from "@/contexts/AuthProvider";
import { useNotification } from "@/contexts/NotificationContext";
import { createSubscription } from "@/services/AdminService";
import { useRouter } from "next/navigation";

const PlanDetails = ({ plan, onBack }: { plan: any; onBack: () => void }) => {
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const { isAuthenticated } = useAuth();
  const { showNotification } = useNotification();
  const router = useRouter();

  useEffect(() => {
    if (!isAuthenticated) {
      setIsLoginModalOpen(true); // Exibe o modal de login automaticamente
    }
  }, [isAuthenticated]);

  const handleOpenPaymentModal = () => {
    if (!isAuthenticated) {
      setIsLoginModalOpen(true); // Abre o modal de login
      return;
    }
    setIsPaymentModalOpen(true); // Abre o modal de pagamento se estiver logado
  };

  const handlePaymentConfirm = async (paymentDetails: {
    cardNumber: string;
    expiry: string;
    cvv: string;
  }) => {
    setLoading(true);

    try {
      // Chama o serviço para criar a assinatura
      const response = await createSubscription(plan.newPrice);

      // Exibe mensagem de sucesso
      showNotification(
        "Assinatura criada com sucesso!",
        "success"
      );

      // Fecha o modal de pagamento após sucesso
      setIsPaymentModalOpen(false);

      // Redireciona para a página de assinaturas
      router.push("/subscriptions");
    } catch (error: any) {
      // Exibe mensagem de erro, se houver
      showNotification(
        error.response?.data?.message || "Erro ao criar assinatura.",
        "error"
      );
    } finally {
      setLoading(false);
    }
  };

  const handleLoginSuccess = () => {
    setIsLoginModalOpen(false); // Fecha o modal de login
    setIsPaymentModalOpen(true); // Abre o modal de pagamento automaticamente
  };

  return (
    <div className="relative p-8 bg-white rounded-lg shadow-xl">
      <h2 className="text-3xl font-bold text-gray-800 mb-4">{plan.name}</h2>
      <p className="text-gray-600 mb-4">{plan.description}</p>
      <Lottie animationData={animationDetails} className="w-48 h-48 mx-auto mb-6" />
      <ul className="space-y-2 text-gray-700">
        {plan.details.map((detail: string, index: number) => (
          <li key={index} className="flex items-center">
            <span className="w-2 h-2 bg-blue-600 rounded-full mr-2"></span>
            {detail}
          </li>
        ))}
      </ul>
      <div className="mt-6 flex justify-center gap-4">
        <button
          onClick={handleOpenPaymentModal}
          className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Assinar Agora
        </button>
        <button
          onClick={onBack}
          className="bg-gray-300 text-gray-800 px-6 py-2 rounded-lg hover:bg-gray-400 transition"
        >
          Voltar
        </button>
      </div>

      {/* Modal de Pagamento */}
      <PaymentModal
        isOpen={isPaymentModalOpen}
        onClose={() => setIsPaymentModalOpen(false)}
        payment={plan}
        onConfirm={handlePaymentConfirm}
        loading={loading} // Adiciona o estado de carregamento ao modal
      />

      {/* Modal de Login */}
      {isLoginModalOpen && (
        <LoginFormModal
          onClose={() => setIsLoginModalOpen(false)}
          onLoginSuccess={handleLoginSuccess} // Callback de sucesso no login
        />
      )}
    </div>
  );
};

export default PlanDetails;
