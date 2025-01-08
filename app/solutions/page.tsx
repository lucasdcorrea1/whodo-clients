"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useNotification } from "@/contexts/NotificationContext";
import PlanCard from "@/components/main/PlanCard";
import PlanDetails from "@/components/main/PlanDetails";

// Dados dos planos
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
    details: ["Inclui até 50 produtos", "Templates básicos", "Suporte técnico padrão"],
    images: ["/plans/product05.png"],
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
      "Oferece integração com marketplaces, SEO avançado, e suporte técnico especializado.",
    details: ["SEO avançado", "Produtos ilimitados", "Suporte especializado"],
    images: ["/plans/product03.png"],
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
      "Plano completo para grandes empresas que precisam de escalabilidade.",
    advancedDescription:
      "Inclui automação de marketing avançada, relatórios preditivos e consultoria estratégica.",
    details: ["Marketing avançado", "Relatórios preditivos", "Consultoria estratégica"],
    images: ["/plans/product03.png"],
    discount: 35,
    gradient: "from-teal-300 to-teal-500",
    buttonGradient: "from-teal-600 to-teal-800",
  },
];

const SolutionsPage = () => {
  const [selectedPlanId, setSelectedPlanId] = useState<string | null>(null);
  const { showNotification } = useNotification(); // Usando a função corretamente
  const router = useRouter();

  const selectedPlan = plans.find((plan) => plan.id === selectedPlanId);

  const handleSelectPlan = (id: string) => {
    setSelectedPlanId(id);
  };

  const handleBack = () => {
    setSelectedPlanId(null);
  };

  const handleSubscribe = (id: string) => {
    showNotification(`Você selecionou o plano: ${id}`, "success");
    router.push(`/subscription?id=${id}`);
  };

  return (
    <section
      className="relative flex flex-col items-center justify-center py-16 px-4 sm:px-8 min-h-screen z-[20]"
      style={{
        backgroundImage: "url('/background.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {!selectedPlan ? (
        <motion.div
          className="grid w-full max-w-6xl grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-8 z-[20]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          {plans.map((plan) => (
            <PlanCard key={plan.id} plan={plan} onSelect={handleSelectPlan} />
          ))}
        </motion.div>
      ) : (
        <PlanDetails
          plan={selectedPlan}
          onBack={handleBack}
          onSubscribe={handleSubscribe}
        />
      )}
    </section>
  );
};

export default SolutionsPage;
