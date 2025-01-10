"use client";

import React, { useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import PlanDetails from "@/components/main/PlanDetails";
import { motion } from "framer-motion";

const plans = [
  {
    id: "basic",
    name: "Ignite",
    oldPrice: 199.9,
    newPrice: 150.0,
    description:
      "Ideal para iniciantes no mercado de e-commerce, oferecendo recursos básicos para começar.",
    advancedDescription:
      "Inclui suporte técnico padrão e ferramentas básicas para iniciar sua loja virtual.",
    details: ["Inclui até 1000 produtos", "Templates básicos", "Suporte técnico padrão"],
    images: ["/product05.png"],
    discount: 25,
    gradient: "from-blue-500 via-blue-600 to-blue-700",
    buttonGradient: "bg-blue-600/80 backdrop-blur-md",
    border: "border-blue-400 shadow-blue-600/50",
    discountStyle: "bg-blue-600 text-white px-3 py-1 rounded-full font-semibold text-xs shadow-md",
  },
  {
    id: "advanced",
    name: "Advanced",
    oldPrice: 399.9,
    newPrice: 300.0,
    description:
      "Para quem busca mais funcionalidades e personalização para sua loja.",
    advancedDescription:
      "Oferece integração com marketplaces, SEO avançado com IA, e suporte técnico especializado.",
    details: ["SEO avançado com IA", "Produtos ilimitados", "Suporte especializado"],
    images: ["/product03.png"],
    discount: 30,
    gradient: "from-purple-500 via-fuchsia-600 to-purple-800",
    buttonGradient: "bg-purple-600/80 backdrop-blur-md",
    border: "border-purple-400 shadow-purple-600/50",
    discountStyle: "bg-purple-600 text-white px-3 py-1 rounded-full font-semibold text-xs shadow-md",
  },
  {
    id: "pro",
    name: "Infinity",
    oldPrice: 699.9,
    newPrice: 500.0,
    description:
      "Plano completo para grandes empresas que precisam de escalabilidade.",
    advancedDescription:
      "Inclui automação de marketing avançada, relatórios preditivos e consultoria estratégica.",
    details: ["Marketing avançado", "Relatórios preditivos", "Consultoria estratégica"],
    images: ["/product06.png"],
    discount: 35,
    gradient: "from-gray-800 via-gray-700 to-black",
    buttonGradient: "bg-gray-800/80 backdrop-blur-md",
    border: "border-gray-600 shadow-gray-800/70",
    discountStyle: "bg-gray-700 text-white px-3 py-1 rounded-full font-semibold text-xs shadow-md",
  },
];

const SolutionsPage = () => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [selectedPlan, setSelectedPlan] = useState(null);

  useEffect(() => {
    const planId = searchParams.get("id");
    if (planId) {
      const plan = plans.find((p) => p.id === planId);
      setSelectedPlan(plan);
    }
  }, [searchParams]);

  const handleBack = () => {
    setSelectedPlan(null);
    router.push("/solutions"); // Limpa a query string e volta à listagem
  };

  const handleSelectPlan = (planId) => {
    const plan = plans.find((p) => p.id === planId);
    setSelectedPlan(plan);
    router.push(`/solutions?id=${planId}`);
  };

  return (
    <section
      className="relative flex flex-col items-center justify-center px-4 sm:px-8 py-24 min-h-screen"
      style={{
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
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
              className={`relative p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 ease-in-out bg-gradient-to-br ${plan.gradient} ${plan.border}`}
              whileHover={{ scale: 1.05 }}
              onClick={() => handleSelectPlan(plan.id)}
            >
              {/* Desconto */}
              <div className="absolute top-4 right-4">
                <span className={plan.discountStyle}>{plan.discount}% OFF</span>
              </div>
              {/* Conteúdo do Card */}
              <div>
                <img
                  src={plan.images[0]}
                  alt={plan.name}
                  className="w-full h-32 object-contain mb-4"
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
            className={`w-full max-w-4xl p-8 rounded-lg shadow-xl z-[60] bg-gradient-to-br ${selectedPlan.gradient} ${selectedPlan.border}`}
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.3 }}
          >
            <PlanDetails plan={selectedPlan} onBack={handleBack} />
          </motion.div>
        </motion.div>
      )}
    </section>
  );
};

export default SolutionsPage;
