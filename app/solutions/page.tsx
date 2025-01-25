"use client";

import React, { useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import PlanDetails from "@/components/main/PlanDetails";
import { motion } from "framer-motion";
import LoginFormModal from "../../components/modals/LoginFormModal";
import { useAuth } from "@/contexts/AuthProvider";

const staticPlans = [
  {
    id: "growth",
    name: "Growth",
    oldPrice: 999.0,
    newPrice: 799.0,
    description: "Ideal para projetos em crescimento que precisam de suporte adicional.",
    details: [
      "50 horas de desenvolvimento mensal",
      "Acompanhamento semanal com relatórios",
      "Suporte técnico padrão via e-mail e chat",
    ],
    images: ["/CodeCraf2.svg"], // Imagem azul para plano Growth
    gradient: "from-blue-500 via-sky-500 to-indigo-500", // Gradiente azul suave
    buttonGradient: "bg-gradient-to-r from-sky-500 to-blue-600 hover:opacity-90",
    border: "border-blue-400 shadow-blue-600/50",
  },
  {
    id: "premium",
    name: "Premium",
    oldPrice: 1499.0,
    newPrice: 1299.0,
    description: "Soluções avançadas e suporte dedicado para empresas exigentes.",
    details: [
      "100 horas de desenvolvimento mensal",
      "Relatórios detalhados com acompanhamento semanal",
      "Suporte prioritário via e-mail, chat e chamadas",
      "Equipe dedicada para customizações avançadas",
    ],
    images: ["/CodeCraf.svg"], // Imagem roxa para plano Premium
    gradient: "from-purple-600 via-purple-700 to-fuchsia-800", // Gradiente roxo exclusivo
    buttonGradient: "bg-gradient-to-r from-purple-700 to-fuchsia-600 hover:opacity-90",
    border: "border-purple-500 shadow-purple-700/50",
  },
  {
    id: "enterprise",
    name: "Enterprise",
    oldPrice: 2999.0,
    newPrice: 2499.0,
    description: "Plano completo para empresas com alta demanda e projetos complexos.",
    details: [
      "200 horas de desenvolvimento mensal",
      "Gerente de projeto dedicado",
      "Consultoria estratégica e arquitetural",
      "Suporte 24/7 via múltiplos canais",
    ],
    images: ["/CodeCraf3.svg"], // Imagem cinza para plano Enterprise
    gradient: "from-gray-900 via-gray-800 to-black", // Gradiente cinza sofisticado
    buttonGradient: "bg-gradient-to-r from-gray-800 to-gray-900 hover:opacity-90",
    border: "border-gray-700 shadow-gray-900/70",
  },
];



const SolutionsPage = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { isAuthenticated } = useAuth();

  const [plans] = useState(staticPlans); // Usando JSON estático
  const [selectedPlan, setSelectedPlan] = useState<any | null>(null);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

  // Atualiza o plano selecionado com base no ID nos parâmetros da URL
  const handlePlanSelect = (planId: string) => {
    const plan = plans.find((p) => p.id === planId);
    setSelectedPlan(plan || null);
    router.push(`/solutions?id=${planId}`);
  };

  const handleBack = () => {
    setSelectedPlan(null);
    router.push("/solutions");
  };

  const handleLoginSuccess = () => {
    setIsLoginModalOpen(false);
  };

  return (
    <>
      <section className="relative flex flex-col items-center justify-center px-4 sm:px-8 py-24 min-h-screen">
        {!selectedPlan ? (
          <motion.div
            className="grid w-full max-w-6xl grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 z-[20]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            {plans.map((plan) => (
              <motion.div
                key={plan.id}
                className={`relative p-6 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 ease-in-out bg-gradient-to-br ${plan.gradient} ${plan.border}`}
                whileHover={{ scale: 1.05 }}
                onClick={() => handlePlanSelect(plan.id)}
              >
                <div className="absolute top-4 right-4">
                  <span className="bg-white px-3 py-1 text-sm font-semibold rounded-full shadow-md text-gray-800">
                    {plan.details[0]}
                  </span>
                </div>
                <img
                  src={plan.images[0]}
                  alt={plan.name}
                  className="w-full h-40 object-contain mb-4 rounded-md"
                />
                <h3 className="text-2xl font-bold text-white">{plan.name}</h3>
                <p className="text-gray-200 text-sm mt-2">{plan.description}</p>
                <div className="mt-4">
                  <span className="line-through text-gray-300 text-sm">
                    R$ {plan.oldPrice.toFixed(2)}
                  </span>
                  <span className="text-white font-bold text-lg ml-2">
                    R$ {plan.newPrice.toFixed(2)}
                  </span>
                </div>
                <div className="mt-6 flex justify-center">
                  <button
                    className={`px-4 py-2 ${plan.buttonGradient} text-white rounded-lg font-semibold hover:opacity-90 transition-all`}
                  >
                    Ver Mais
                  </button>
                </div>
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <motion.div
            className="fixed inset-0 flex items-center justify-center bg-black/70 z-[50] px-4 py-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            <motion.div
              className={`w-full max-w-4xl p-8 rounded-lg shadow-xl bg-gradient-to-br ${selectedPlan.gradient} ${selectedPlan.border}`}
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.3 }}
            >
              <PlanDetails plan={selectedPlan} onBack={handleBack} />
            </motion.div>
          </motion.div>
        )}
      </section>

      {/* Modal de Login */}
      {isLoginModalOpen && (
        <LoginFormModal
          onClose={() => setIsLoginModalOpen(false)}
          onLoginSuccess={handleLoginSuccess}
        />
      )}
    </>
  );
};

export default SolutionsPage;
