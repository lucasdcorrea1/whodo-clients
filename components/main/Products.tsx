"use client";

import React from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import Lottie from "lottie-react";
import astronautAnimation from "@/animations/astronaut.json"; // Adicione sua animação JSON aqui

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

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      duration: 0.8,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const PricingPlans = () => {
  const router = useRouter();

  const handlePlanSelect = (planId: string) => {
    router.push(`/solutions?plan=${planId}`);
  };

  return (
    <section
      id="products"
      className="relative flex flex-col items-center justify-center py-16 px-8 min-h-screen z-[20]"
      style={{
        backgroundImage: "url('/background.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <motion.div
        className="absolute z-[20] top-6 right-4 w-24 h-24 sm:w-32 sm:h-32 lg:w-40 lg:h-40 pointer-events-none"
        initial={{ x: 100, y: -50, opacity: 0 }}
        animate={{ x: 0, y: 0, opacity: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
      >
        <Lottie animationData={astronautAnimation} loop />
      </motion.div>

      <motion.div
        className="relative z-[20] text-center mb-12"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="text-3xl sm:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">
          Escolha o Melhor Plano para sua Loja Virtual
        </h1>
        <p className="text-gray-300 text-md mt-4">
          Planos desenhados para transformar sua ideia em um e-commerce de sucesso, sem complicações!
        </p>
      </motion.div>

      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-6xl z-[20]"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {plans.map((plan) => (
          <motion.div
            key={plan.id}
            className={`relative p-6 rounded-3xl shadow-xl text-center transition-transform duration-500 hover:scale-105 z-[20] ${
              plan.isPopular
                ? "bg-gradient-to-br from-purple-700 via-indigo-800 to-cyan-900 text-white border border-cyan-400"
                : "bg-gradient-to-br from-[#141414] via-[#202020] to-[#1b1b1b] text-gray-300 hover:bg-gradient-to-br hover:from-cyan-800 hover:to-purple-800 hover:text-white"
            }`}
            variants={cardVariants}
          >
            {plan.isPopular && (
              <span className="absolute -top-4 left-1/2 transform -translate-x-1/2 px-4 py-1 bg-cyan-500 text-xs font-semibold text-black rounded-full shadow-md z-[20]">
                MAIS POPULAR
              </span>
            )}

            <div className="relative mb-4 z-[20]">
              <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
              <span className="text-xs bg-red-500 text-white px-2 py-1 rounded-full absolute top-0 -right-6">
                {plan.discount}% OFF
              </span>
            </div>

            <div className="flex flex-col items-center mb-6 z-[20]">
              <span className="text-sm text-gray-400 line-through">
                R$ {plan.oldPrice.toFixed(2)}
              </span>
              <span className="text-3xl font-extrabold">
                R$ {plan.newPrice.toFixed(2)}
              </span>
              <span className="text-xs mt-1 text-gray-400">/mês</span>
            </div>

            <ul className="text-left text-sm mb-6 space-y-3 z-[20]">
              {plan.benefits.map((benefit, idx) => (
                <li key={idx} className="flex items-center gap-2 text-cyan-300">
                  <span>✔</span>
                  {benefit}
                </li>
              ))}
            </ul>

            <motion.button
              className={`w-full px-6 py-3 rounded-full font-semibold tracking-wide shadow-md transition-transform duration-300 z-[20] ${
                plan.isPopular
                  ? "bg-cyan-400 text-black hover:bg-cyan-500"
                  : "bg-purple-700 hover:bg-purple-800 text-white"
              }`}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handlePlanSelect(plan.id)}
            >
              {plan.isPopular ? "Contratar Agora" : "Assine Já"}
            </motion.button>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default PricingPlans;
