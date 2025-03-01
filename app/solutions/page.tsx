"use client";

import React, { useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import PlanDetails from "@/components/main/PlanDetails";
import { motion } from "framer-motion";
import { useAuth } from "@/contexts/AuthProvider";

// Função para formatar valores em BRL (ex.: R$ 3.057,20)
const formatBRL = (value: number): string => {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value);
};


// Planos estáticos ajustados conforme as regras de desconto
const staticPlans = [
  {
    id: "growth",
    name: "Growth",
    // 40 horas:
    // Preço novo (com 15% de desconto): 40 × 75 = R$ 3.057,00
    // Preço antigo: 3.057 ÷ 0.85 ≈ R$ 3.596,47
    oldPrice: 3596.47,
    newPrice: 3057.0,
    description:
      "Solução completa e inovadora para empresas que buscam resultados expressivos, com atendimento premium e foco em performance.",
    details: [
      "40 horas de desenvolvimento mensal",
      "Acompanhamento semanal com relatórios detalhados",
      "Suporte técnico premium via e-mail e chat",
    ],
    images: ["/CodeCraf2.svg"],
    gradient: "from-blue-600 via-sky-600 to-indigo-600",
    buttonGradient:
      "bg-gradient-to-r from-sky-600 to-blue-700 hover:opacity-90",
    border: "border-blue-500 shadow-blue-500/50",
  },
  {
    id: "premium",
    name: "Premium",
    // 100 horas:
    // Preço novo (com 20% de desconto): 100 × 75 = R$ 6.000,00
    // Preço antigo: 6.000 ÷ 0.8 = R$ 7.500,00
    oldPrice: 7500.0,
    newPrice: 6000.0,
    description:
      "Solução avançada com suporte prioritário e customizações exclusivas para potencializar seu negócio, com foco na entrega de resultados.",
    details: [
      "100 horas de desenvolvimento mensal",
      "Relatórios detalhados e acompanhamento semanal",
      "Suporte prioritário via e-mail, chat e chamadas",
      "Equipe especializada para customizações avançadas",
    ],
    images: ["/CodeCraf.svg"],
    gradient: "from-purple-700 via-purple-800 to-fuchsia-900",
    buttonGradient:
      "bg-gradient-to-r from-purple-800 to-fuchsia-700 hover:opacity-90",
    border: "border-purple-600 shadow-purple-800/50",
  },
  {
    id: "enterprise",
    name: "Enterprise",
    // 200 horas:
    // Preço novo (com 30% de desconto): 200 × 75 = R$ 10.500,00
    // Preço antigo: 10.500 ÷ 0.7 = R$ 15.000,00
    oldPrice: 15000.0,
    newPrice: 10500.0,
    description:
      "Solução corporativa completa com consultoria estratégica e atendimento 24/7 para demandas complexas, oferecendo máxima performance e personalização.",
    details: [
      "200 horas de desenvolvimento mensal",
      "Gerente de projeto dedicado",
      "Consultoria estratégica e arquitetural personalizada",
      "Suporte 24/7 via múltiplos canais",
    ],
    images: ["/CodeCraf3.svg"],
    gradient: "from-gray-800 via-gray-900 to-black",
    buttonGradient:
      "bg-gradient-to-r from-gray-900 to-black hover:opacity-90",
    border: "border-gray-800 shadow-gray-900/70",
  },
];
interface Plan {
  id: string;
  name: string;
  oldPrice: number;
  newPrice: number;
  description: string;
  details: string[];
  images: string[];
  gradient: string;
  buttonGradient: string;
  border: string;
}

const SolutionsPage = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { isAuthenticated } = useAuth();



  
  const [plans] = useState<Plan[]>(staticPlans);
  const [selectedPlan, setSelectedPlan] = useState<Plan | null>(null);
  
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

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
            {plans.map((plan) => {
              // Calcula o desconto em %
              const discountPercentage = Math.round(
                ((plan.oldPrice - plan.newPrice) / plan.oldPrice) * 100
              );
              return (
                <motion.div
                  key={plan.id}
                  className={`relative p-6 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 ease-in-out bg-gradient-to-br ${plan.gradient} ${plan.border}`}
                  whileHover={{ scale: 1.05 }}
                  onClick={() => handlePlanSelect(plan.id)}
                >
                  {/* Badge de desconto (canto superior esquerdo) */}
                  <div className="absolute top-4 left-4">
                    <span className="bg-red-600 text-white px-3 py-1 text-sm font-bold rounded-full shadow-lg">
                      {discountPercentage}% OFF
                    </span>
                  </div>
                  <img
                    src={plan.images[0]}
                    alt={plan.name}
                    className="w-full h-40 object-contain mb-4 rounded-md"
                  />
                  <h3 className="text-2xl font-bold text-white">{plan.name}</h3>
                  {/* Badge de horas posicionado abaixo do título */}
                  <div className="flex justify-start mt-2 mb-2">
                    <span className="bg-white px-3 py-1 text-sm font-semibold rounded-full shadow-md text-gray-800">
                      {plan.details[0]}
                    </span>
                  </div>
                  <p className="text-gray-200 text-sm mt-2">{plan.description}</p>
                  <div className="mt-4">
                    <span className="line-through text-gray-300 text-sm">
                      {formatBRL(plan.oldPrice)}
                    </span>
                    <span className="text-white font-bold text-lg ml-2">
                      {formatBRL(plan.newPrice)}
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
              );
            })}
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
    </>
  );
};

export default SolutionsPage;
