"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import Lottie from "lottie-react";
import { useNotification } from "@/contexts/NotificationContext";
import { useAuth } from "@/contexts/AuthProvider";
import { createSubscription } from "@/services/authService";
import LoginFormModal from "@/components/sub/LoginFormModal";
import loaderAnimation from "@/animations/loading.json";
import animation1 from "@/animations/Animation04.json";
import animation2 from "@/animations/Animation05.json";

type PlanType = {
  id: string;
  name: string;
  oldPrice: number;
  newPrice: number;
  description: string;
  details: string[];
  gradient: string;
};

const PlanDetails = ({ plan, onBack }: { plan: PlanType; onBack: () => void }) => {
  const router = typeof window !== "undefined" ? useRouter() : null; // Verificação do ambiente
  const { isAuthenticated } = useAuth();
  const { showNotification } = useNotification();
  const [isFormVisible, setIsFormVisible] = useState(false);
  const [isLoginModalVisible, setIsLoginModalVisible] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({ cnpj: "" });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const isValidCNPJ = (cnpj: string) => /^[0-9]{14}$/.test(cnpj);

  const handleSubscribeClick = () => {
    if (!isAuthenticated) {
      setIsLoginModalVisible(true);
      return;
    }
    setIsFormVisible(true);
  };

  const handleFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!formData.cnpj || !isValidCNPJ(formData.cnpj)) {
      showNotification("Por favor, preencha um CNPJ válido.", "warning");
      return;
    }

    setLoading(true);

    try {
      const response = await createSubscription(plan.newPrice);
      showNotification(response.message || "Assinatura criada com sucesso!", "success");

      if (router) {
        router.push("/subscriptions"); // Redireciona para a aba de assinaturas
      }
    } catch (error: any) {
      showNotification(
        error.response?.data?.message || "Erro inesperado. Tente novamente.",
        "error"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="flex justify-center items-center min-h-screen"
      style={{
        background: plan.gradient,
        padding: "1rem",
      }}
    >
      <div className="relative p-8 max-w-md mx-auto bg-white shadow-xl rounded-2xl border border-gray-200">
        {!isFormVisible ? (
          <>
            <h2 className="text-2xl font-semibold mb-4 text-center text-gray-800">
              {plan.name}
            </h2>
            <p className="text-center text-gray-600 mb-6">{plan.description}</p>
            <ul className="mb-6 space-y-2">
              {plan.details.map((detail, index) => (
                <li key={index} className="text-gray-700 flex items-center">
                  <span className="w-2 h-2 bg-gray-800 rounded-full mr-2"></span>
                  {detail}
                </li>
              ))}
            </ul>
            <div className="flex flex-col items-center">
              <div className="flex justify-center mb-6">
                <Lottie animationData={animation1} className="w-36 h-36" />
              </div>
              <button
                className="w-full px-6 py-3 text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-all duration-200 mb-4"
                onClick={handleSubscribeClick}
                aria-label="Assinar plano"
              >
                Assinar Agora
              </button>
              <button
                className="w-full px-6 py-3 text-blue-600 border border-blue-600 rounded-lg hover:bg-blue-600 hover:text-white transition-all duration-200"
                onClick={onBack}
                aria-label="Voltar para a página anterior"
              >
                Voltar
              </button>
            </div>
          </>
        ) : (
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
          >
            <Lottie animationData={animation2} className="w-36 h-36 mx-auto mb-6" />
            <motion.form
              onSubmit={handleFormSubmit}
              className="flex flex-col gap-6 bg-gray-50 p-8 rounded-lg border border-gray-300"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <h2 className="text-xl font-medium mb-4 text-center text-gray-800">
                Preencha os dados da empresa
              </h2>
              <input
                name="cnpj"
                type="text"
                placeholder="CNPJ"
                value={formData.cnpj}
                onChange={handleInputChange}
                className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-600"
                aria-label="Digite o CNPJ"
              />
              <div className="flex items-center justify-between">
                <button
                  type="submit"
                  className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium transition-all duration-200"
                  disabled={loading}
                  aria-label="Finalizar assinatura"
                >
                  {loading ? (
                    <div className="flex items-center justify-center">
                      <Lottie animationData={loaderAnimation} className="w-6 h-6" />
                    </div>
                  ) : (
                    "Finalizar Assinatura"
                  )}
                </button>
                <button
                  type="button"
                  className="px-6 py-3 text-blue-600 border border-blue-600 rounded-lg hover:bg-blue-600 hover:text-white font-medium transition-all duration-200"
                  onClick={() => setIsFormVisible(false)}
                  aria-label="Voltar para o plano"
                >
                  Voltar
                </button>
              </div>
            </motion.form>
          </motion.div>
        )}
        {isLoginModalVisible && (
          <LoginFormModal onClose={() => setIsLoginModalVisible(false)} />
        )}
      </div>
    </div>
  );
};

export default PlanDetails;
