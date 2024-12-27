"use client";

import React, { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { useNotification } from "@/contexts/NotificationContext";

const plans = [
  {
    id: "basic",
    name: "Ignite",
    oldPrice: 199.9,
    newPrice: 150.0,
    description:
      "Ideal para iniciantes no mercado de e-commerce, oferecendo recursos básicos para começar.",
    advancedDescription:
      "Este plano inclui suporte técnico padrão e ferramentas básicas para você iniciar sua loja virtual sem complicações.",
    details: [
      "Inclui até 50 produtos",
      "Templates básicos de personalização",
      "Suporte técnico padrão",
      "Relatórios básicos de desempenho",
    ],
    images: ["/product05.png"],
    benefits: "Frete grátis e suporte técnico padrão.",
    warranty: "30 dias de devolução garantida.",
    discount: 25,
    gradient: "from-indigo-300 to-indigo-500",
    buttonGradient: "from-indigo-600 to-indigo-800",
  },
  {
    id: "advanced",
    name: "Advanced",
    oldPrice: 399.9,
    newPrice: 300.0,
    description:
      "Para quem busca mais funcionalidades e personalização para sua loja.",
    advancedDescription:
      "Este plano oferece integração com marketplaces, SEO avançado, e suporte técnico especializado, ideal para escalar suas vendas.",
    details: [
      "Produtos ilimitados",
      "SEO avançado",
      "Integração com marketplaces",
      "Relatórios detalhados de vendas",
      "Suporte técnico especializado",
    ],
    images: ["/product03.png"],
    benefits: "Suporte prioritário e consultoria personalizada.",
    warranty: "30 dias de devolução garantida.",
    discount: 30,
    gradient: "from-purple-400 to-purple-600",
    buttonGradient: "from-purple-700 to-purple-900",
  },
  {
    id: "pro",
    name: "Infinity",
    oldPrice: 699.9,
    newPrice: 500.0,
    description:
      "Plano completo para grandes empresas que precisam de escalabilidade e automação avançada.",
    advancedDescription:
      "Este plano inclui automação de marketing avançada, relatórios preditivos, e consultoria estratégica personalizada para grandes negócios.",
    details: [
      "Automação de marketing avançada",
      "Consultoria estratégica personalizada",
      "Relatórios analíticos preditivos",
      "Customização white-label completa",
    ],
    images: ["/product03.png"],
    benefits: "Automação avançada e relatórios preditivos.",
    warranty: "30 dias de devolução garantida.",
    discount: 35,
    gradient: "from-teal-300 to-teal-500",
    buttonGradient: "from-teal-600 to-teal-800",
  },
];

const SolutionsPage = () => {
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const { showNotification } = useNotification();
  const router = useRouter();
  const searchParams = useSearchParams();

  useEffect(() => {
    const planId = searchParams.get("plan");
    if (planId) {
      setSelectedPlan(planId);
    }
  }, [searchParams]);

  const selectedPlanData = selectedPlan
    ? plans.find((plan) => plan.id === selectedPlan)
    : null;

  const handleSubscribe = (planName: string) => {
    showNotification(`Parabéns! Você assinou o plano: ${planName}`, "success");
  };

  const handleBack = () => {
    setSelectedPlan(null);
    router.push("/solutions");
  };

  return (
    <section
      className="relative flex flex-col items-center justify-center py-16 px-8 min-h-screen z-[20]"
      style={{
        backgroundImage: "url('/background.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {!selectedPlanData ? (
        <>
          <motion.div
            className="relative z-[20] text-center mb-12"
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <h1 className="text-5xl sm:text-6xl font-extrabold text-gray-200">
              Escolha o Seu Plano Perfeito
            </h1>
            <p className="text-gray-400 text-lg mt-4">
              Transforme sua ideia em um e-commerce de sucesso com um dos nossos
              planos.
            </p>
          </motion.div>
          <motion.div className="grid w-full max-w-6xl grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 z-[20]">
            {plans.map((plan) => (
              <motion.div
                key={plan.id}
                className={`p-6 rounded-lg shadow-lg bg-gradient-to-br ${plan.gradient} hover:scale-105 transition-all`}
                whileHover={{ scale: 1.05 }}
              >
                <img
                  src={plan.images[0]}
                  alt={plan.name}
                  className="w-full h-40 object-contain mb-4 rounded-md"
                />
                <h3 className="text-xl font-bold mb-2 text-white">{plan.name}</h3>
                <div className="text-center">
                  <span className="block text-sm line-through text-gray-300">
                    R$ {plan.oldPrice.toFixed(2)}
                  </span>
                  <span className="block text-3xl font-extrabold text-white">
                    R$ {plan.newPrice.toFixed(2)}
                  </span>
                  <span className="text-sm text-gray-300 mt-1">/mês</span>
                </div>
                <motion.button
                  className={`mt-4 px-4 py-2 rounded-full bg-gradient-to-r ${plan.buttonGradient} text-white font-semibold text-sm shadow-lg transition`}
                  onClick={() => router.push(`/solutions?plan=${plan.id}`)}
                  whileHover={{ scale: 1.1 }}
                >
                  Ver Mais
                </motion.button>
              </motion.div>
            ))}
          </motion.div>
        </>
      ) : (
        <motion.div
          className="relative min-h-screen flex flex-col items-center py-12 px-4 z-[20] text-gray-800"
          style={{
            backgroundImage: "url('/background.png')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="w-full max-w-5xl bg-gradient-to-b from-gray-100 via-gray-200 to-gray-300 rounded-lg shadow-xl p-8">
            <h1 className="text-4xl font-extrabold text-gray-800 mb-4">
              {selectedPlanData.name}
            </h1>
            <div className="h-1 bg-gradient-to-r from-blue-500 to-purple-500 w-48 mb-8"></div>
            <p className="text-lg text-gray-600 mb-8">
              {selectedPlanData.description}
            </p>
            <p className="text-md text-gray-500 mb-8">
              {selectedPlanData.advancedDescription}
            </p>
            <div className="bg-gray-200 rounded-lg p-4 shadow-lg mb-8">
              <img
                src={selectedPlanData.images[0]}
                alt={selectedPlanData.name}
                className="w-full h-64 object-contain rounded-lg"
              />
            </div>
            <div
              className={`bg-gradient-to-r ${selectedPlanData.gradient} p-6 rounded-lg shadow-md mb-8`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <span className="block text-gray-500 line-through">
                    R$ {selectedPlanData.oldPrice.toFixed(2)}
                  </span>
                  <span className="text-3xl font-bold text-white">
                    R$ {selectedPlanData.newPrice.toFixed(2)}
                  </span>
                  <p className="text-sm text-gray-300 mt-1">
                    {selectedPlanData.discount}% OFF
                  </p>
                </div>
                <button
                  className={`px-8 py-3 bg-gradient-to-r ${selectedPlanData.buttonGradient} text-white rounded-full font-semibold shadow-lg transition`}
                  onClick={() => handleSubscribe(selectedPlanData.name)}
                >
                  Assinar Agora
                </button>
              </div>
            </div>
            <h3 className="text-2xl font-semibold text-gray-800 mb-4">Benefícios</h3>
            <p className="text-gray-600 mb-6">{selectedPlanData.benefits}</p>
            <h3 className="text-2xl font-semibold text-gray-800 mb-4">Detalhes do Plano</h3>
            <ul className="list-disc list-inside text-gray-600 mb-8">
              {selectedPlanData.details.map((detail, index) => (
                <li key={index}>{detail}</li>
              ))}
            </ul>
            <button
              className="mt-4 px-6 py-3 bg-gray-500 hover:bg-gray-600 text-white rounded-full font-semibold shadow-md transition"
              onClick={handleBack}
            >
              Voltar
            </button>
          </div>
        </motion.div>
      )}
    </section>
  );
};

export default SolutionsPage;
