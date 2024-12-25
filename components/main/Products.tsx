"use client";

import React from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";

const plans = [
  {
    id: "basic",
    name: "Plano Básico",
    oldPrice: 199.9,
    newPrice: 150.0,
    discount: 25,
    benefits: [
      "Loja virtual funcional em minutos",
      "Suporte técnico padrão",
      "Integração inicial com formas de pagamento",
    ],
    isPopular: false,
  },
  {
    id: "advanced",
    name: "Plano Avançado",
    oldPrice: 399.9,
    newPrice: 300.0,
    discount: 25,
    benefits: [
      "Customização avançada da loja",
      "Gestão de produtos ilimitados",
      "Relatórios detalhados de vendas",
      "Integração com marketplaces e APIs",
    ],
    isPopular: true,
  },
  {
    id: "pro",
    name: "Plano Pro",
    oldPrice: 699.9,
    newPrice: 500.0,
    discount: 28,
    benefits: [
      "Consultoria personalizada para negócios",
      "Automação de marketing e CRM",
      "Suporte técnico prioritário 24/7",
      "Soluções avançadas white label",
    ],
    isPopular: false,
  },
];

const PricingPlans = () => {
  const router = useRouter();

  const handlePlanSelect = (planId: string) => {
    router.push(`/solutions?plan=${planId}`);
  };

  return (
    <section
      id="products"
      className="relative flex flex-col items-center justify-center py-12 px-6 min-h-screen z-[20]"
      style={{
        background: "var(--body-background)",
        color: "var(--text-color)",
      }}
    >
      {/* Título */}


      {/* Planos */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-6xl z-[20]">
        {plans.map((plan) => (
          <motion.div
            key={plan.id}
            className={`relative p-8 rounded-2xl shadow-lg text-center transition-transform duration-300 hover:shadow-xl ${
              plan.isPopular
                ? "bg-gradient-to-br from-indigo-600 via-purple-500 to-indigo-700 text-white border-2 border-indigo-300"
                : "bg-gray-800 text-gray-300 hover:bg-gradient-to-br hover:from-gray-700 hover:via-gray-800 hover:to-gray-900"
            }`}
            whileHover={{ scale: 1.05 }}
          >
            {/* Destaque */}
            {plan.isPopular && (
              <span className="absolute -top-5 left-1/2 transform -translate-x-1/2 px-4 py-2 bg-indigo-500 text-sm font-semibold text-white rounded-full shadow-md">
                MAIS POPULAR
              </span>
            )}

            {/* Nome e Preço */}
            <h3 className="text-2xl font-semibold">{plan.name}</h3>
            <div className="flex flex-col items-center my-6">
              <span className="text-sm text-gray-400 line-through">
                R$ {plan.oldPrice.toFixed(2)}
              </span>
              <span className="text-4xl font-extrabold text-indigo-200">
                R$ {plan.newPrice.toFixed(2)}
              </span>
              <span className="text-xs text-gray-400 mt-1">/mês</span>
            </div>

            {/* Benefícios */}
            <ul className="text-left text-sm space-y-3">
              {plan.benefits.map((benefit, idx) => (
                <li
                  key={idx}
                  className="flex items-center gap-2 text-gray-200 leading-relaxed"
                >
                  <span>✔</span>
                  {benefit}
                </li>
              ))}
            </ul>

            {/* Botão */}
            <button
              className={`mt-6 w-full py-3 rounded-lg font-semibold shadow-md transition-transform ${
                plan.isPopular
                  ? "bg-indigo-500 text-white hover:bg-indigo-400 hover:shadow-lg"
                  : "bg-purple-600 text-white hover:bg-purple-500 hover:shadow-lg"
              }`}
              onClick={() => handlePlanSelect(plan.id)}
            >
              {plan.isPopular ? "Contratar Agora" : "Assine Já"}
            </button>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default PricingPlans;
