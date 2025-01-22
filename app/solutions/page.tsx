"use client";

import React, { useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import PlanDetails from "@/components/main/PlanDetails";
import { motion } from "framer-motion";
import LoginFormModal from "../../components/modals/LoginFormModal";
import { useAuth } from "@/contexts/AuthProvider";
import { fetchPlans } from "@/services/AdminService";
import { Plan } from "@/types/Consultancy";


const SolutionsPage = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { isAuthenticated } = useAuth();

  const [plans, setPlans] = useState < Plan[] > ([
    {
      id: "free",
      name: "Free",
      oldPrice: 0,
      newPrice: 0,
      description: "Ideal para quem deseja experimentar nossa plataforma sem custos.",
      details: [
        "Inclui até 100 produtos",
        "Templates limitados",
        "Suporte comunitário"
      ],
      images: ["/product01.png"],
      gradient: "from-green-300 via-green-400 to-green-500",
      buttonGradient: "bg-gradient-to-r from-green-400 to-green-500 hover:opacity-90",
      border: "border-green-300 shadow-green-400/50",
    },
    {
      id: "basic",
      name: "Ignite",
      oldPrice: 199.9,
      newPrice: 99.9,
      description:
        "Plano essencial para iniciantes no e-commerce com mais recursos para crescer.",
      details: [
        "Inclui até 500 produtos",
        "Templates básicos",
        "Suporte técnico padrão"
      ],
      images: ["/product05.png"],
      gradient: "from-cyan-400 via-blue-500 to-indigo-600",
      buttonGradient: "bg-gradient-to-r from-cyan-500 to-indigo-500 hover:opacity-90",
      border: "border-cyan-300 shadow-cyan-500/50",
    },
    {
      id: "advanced",
      name: "Advanced",
      oldPrice: 399.9,
      newPrice: 300.0,
      description:
        "Para quem busca mais funcionalidades e personalização para sua loja.",
      details: [
        "SEO avançado com IA",
        "Produtos ilimitados",
        "Suporte especializado"
      ],
      images: ["/product03.png"],
      gradient: "from-purple-500 via-fuchsia-600 to-purple-800",
      buttonGradient: "bg-purple-600/80 backdrop-blur-md",
      border: "border-purple-400 shadow-purple-600/50",
    },
    {
      id: "pro",
      name: "Infinity",
      oldPrice: 699.9,
      newPrice: 500.0,
      description:
        "Plano completo para grandes empresas que precisam de escalabilidade.",
      details: [
        "Marketing avançado",
        "Relatórios preditivos",
        "Consultoria estratégica"
      ],
      images: ["/product06.png"],
      gradient: "from-gray-800 via-gray-700 to-black",
      buttonGradient: "bg-gray-800/80 backdrop-blur-md",
      border: "border-gray-600 shadow-gray-800/70",
    },
  ]); // Estado para os planos
  const [selectedPlan, setSelectedPlan] = useState < Plan | null > (null);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

  // Buscar os planos do backend ao carregar a página
  useEffect(() => {
    const loadPlans = async () => {
      try {
        const plans = await fetchPlans();
        setPlans(plans);
      } catch (error) {
        console.error(error);
      }
    };
    loadPlans();
  }, []);

  // Atualiza o plano selecionado com base no ID nos parâmetros da URL
  useEffect(() => {
    const planId = searchParams.get("id");
    if (planId) {
      const plan = plans.find((p) => p.id === planId);
      setSelectedPlan(plan || null);
    }
  }, [searchParams, plans]);

  const handleBack = () => {
    setSelectedPlan(null);
    router.push("/solutions");
  };

  const handleSelectPlan = (planId: string) => {
    if (!isAuthenticated) {
      setIsLoginModalOpen(true); // Abre o modal de login
      return;
    }
    const plan = plans.find((p) => p.id === planId);
    setSelectedPlan(plan || null);
    router.push(`/solutions?id=${planId}`);
  };

  const handleLoginSuccess = () => {
    setIsLoginModalOpen(false); // Fecha o modal após o login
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
                onClick={() => handleSelectPlan(plan.id)}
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
        <LoginFormModal onClose={() => setIsLoginModalOpen(false)} onLoginSuccess={handleLoginSuccess} />
      )}
    </>
  );
};

export default SolutionsPage;
