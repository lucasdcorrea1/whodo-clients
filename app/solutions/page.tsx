"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useNotification } from "@/contexts/NotificationContext";
import PlanCard from "@/components/main/PlanCard";
import PlanDetails from "@/components/main/PlanDetails";


// Dados dos planos (importados ou declarados localmente)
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
    images: ["/product05.png", "/product05.png", "/product05.png"],
    benefits: "Frete grátis e suporte técnico padrão.",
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
    images: ["/product03.png", "/product03.png", "/product03.png"],
    benefits: "Suporte prioritário e consultoria personalizada.",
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
    images: ["/product03.png", "/product03.png", "/product03.png"],
    benefits: "Automação avançada e relatórios preditivos.",
    discount: 35,
    gradient: "from-teal-300 to-teal-500",
    buttonGradient: "from-teal-600 to-teal-800",
  },
];

const SolutionsPage = () => {
  const [selectedPlanId, setSelectedPlanId] = useState<string | null>(null);
  const notify = useNotification();
  const router = useRouter();

  const selectedPlan = plans.find((plan) => plan.id === selectedPlanId);

  const handleSelectPlan = (id: string) => {
    setSelectedPlanId(id);
  };

  const handleBack = () => {
    setSelectedPlanId(null);
  };

  const handleSubscribe = (name: string) => {
    notify(`Você selecionou o plano: ${name}`);
    router.push(`/subscription?id=${name}`);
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
