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
    images: ["/product05.png", "/product05_alt1.png", "/product05_alt2.png"],
    benefits: "Frete grátis e suporte técnico padrão.",
    discount: 25,
    gradient: "from-indigo-300 to-indigo-500",
    buttonGradient: "from-indigo-600 to-indigo-800",
    specifications: [
      { label: "Compatibilidade", value: "Windows, Mac, Linux" },
      { label: "Suporte", value: "Padrão (9h às 18h)" },
      { label: "Garantia", value: "30 dias de devolução" },
    ],
    reviews: [
      { user: "Ana Clara", rating: 5, comment: "Ótimo para começar no e-commerce!" },
      { user: "João Pedro", rating: 4, comment: "Funcionalidades úteis, mas poderia ter mais templates." },
    ],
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
    images: ["/product03.png", "/product03_alt1.png", "/product03_alt2.png"],
    benefits: "Suporte prioritário e consultoria personalizada.",
    discount: 30,
    gradient: "from-purple-400 to-purple-600",
    buttonGradient: "from-purple-700 to-purple-900",
    specifications: [
      { label: "SEO", value: "Avançado" },
      { label: "Suporte", value: "Prioritário" },
      { label: "Marketplace", value: "Integração completa" },
    ],
    reviews: [
      { user: "Carlos Silva", rating: 5, comment: "Muito completo para escalar o negócio!" },
      { user: "Mariana Costa", rating: 4, comment: "Vale o preço, mas poderia ser mais acessível." },
    ],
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
    images: ["/product03.png", "/product03_alt1.png", "/product03_alt2.png"],
    benefits: "Automação avançada e relatórios preditivos.",
    discount: 35,
    gradient: "from-teal-300 to-teal-500",
    buttonGradient: "from-teal-600 to-teal-800",
    specifications: [
      { label: "Automação", value: "Marketing avançado" },
      { label: "Consultoria", value: "Personalizada" },
      { label: "Relatórios", value: "Analíticos preditivos" },
    ],
    reviews: [
      { user: "Paulo Henrique", rating: 5, comment: "A melhor escolha para grandes empresas!" },
      { user: "Fernanda Lima", rating: 5, comment: "Automação incrível, vale cada centavo." },
    ],
  },
];

const SolutionsPage = () => {
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const [planData, setPlanData] = useState<any>(null);
  const { showNotification } = useNotification();
  const router = useRouter();
  const searchParams = useSearchParams();

  useEffect(() => {
    const planId = searchParams.get("plan");
    if (planId) {
      setSelectedPlan(planId);
      const foundPlan = plans.find((plan) => plan.id === planId);
      if (foundPlan) {
        setPlanData(foundPlan);
      } else {
        setPlanData(null);
      }
    } else {
      setSelectedPlan(null);
      setPlanData(null);
    }
  }, [searchParams]);

  const handleSubscribe = (planName: string) => {
    showNotification(`Parabéns! Você assinou o plano: ${planName}`, "success");
  };

  const handleBack = () => {
    setSelectedPlan(null);
    router.push("/solutions");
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
        <>
          <motion.div
            className="relative z-[20] text-center mb-12"
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
            style={{ marginTop: "1rem" }}
          >
            <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-200">
              Escolha o Seu Plano Perfeito
            </h1>
            <p className="text-gray-400 text-base sm:text-lg mt-4">
              Transforme sua ideia em um e-commerce de sucesso com um dos nossos planos.
            </p>
          </motion.div>
          <motion.div
            className="grid w-full max-w-6xl grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-8 z-[20]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
          >
            {plans.map((plan) => (
              <motion.div
                key={plan.id}
                className={`p-4 sm:p-6 rounded-lg shadow-lg bg-gradient-to-br ${plan.gradient} hover:scale-105 transition-all`}
                whileHover={{ scale: 1.05 }}
              >
                <img
                  src={plan.images[0]}
                  alt={plan.name}
                  className="w-full h-32 sm:h-40 object-contain mb-4 rounded-md"
                />
                <h3 className="text-lg sm:text-xl font-bold mb-2 text-white">
                  {plan.name}
                </h3>
                <div className="text-center">
                  <span className="block text-sm line-through text-gray-300">
                    R$ {plan.oldPrice.toFixed(2)}
                  </span>
                  <span className="block text-2xl sm:text-3xl font-extrabold text-white">
                    R$ {plan.newPrice.toFixed(2)}
                  </span>
                  <span className="text-xs sm:text-sm text-gray-300 mt-1">
                    /mês
                  </span>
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
      ) : planData ? (
        <motion.div
          className="relative flex flex-col items-center py-12 px-4 sm:px-8 z-[20] text-gray-800 w-full max-w-4xl"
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
          <div className="w-full bg-gradient-to-b from-gray-100 via-gray-200 to-gray-300 rounded-lg shadow-xl p-6 sm:p-8">
            <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-800 mb-4">
              {planData.name}
            </h1>
            <div className="h-1 bg-gradient-to-r from-blue-500 to-purple-500 w-32 sm:w-48 mb-6"></div>
            <p className="text-sm sm:text-lg text-gray-600 mb-6">
              {planData.description}
            </p>
            <p className="text-xs sm:text-md text-gray-500 mb-6">
              {planData.advancedDescription}
            </p>
            <div className="bg-gray-200 rounded-lg p-4 shadow-lg mb-6">
              <img
                src={planData.images[0]}
                alt={planData.name}
                className="w-full h-48 sm:h-64 object-contain rounded-lg"
              />
            </div>
            <div
              className={`bg-gradient-to-r ${planData.gradient} p-4 sm:p-6 rounded-lg shadow-md mb-6`}
            >
              <div className="flex flex-col sm:flex-row items-center sm:justify-between">
                <div className="text-center sm:text-left mb-4 sm:mb-0">
                  <span className="block text-gray-500 line-through">
                    R$ {planData.oldPrice.toFixed(2)}
                  </span>
                  <span className="text-2xl sm:text-3xl font-bold text-white">
                    R$ {planData.newPrice.toFixed(2)}
                  </span>
                  <p className="text-sm text-gray-300 mt-1">
                    {planData.discount}% OFF
                  </p>
                </div>
                <button
                  className={`px-6 py-3 bg-gradient-to-r ${planData.buttonGradient} text-white rounded-full font-semibold shadow-lg transition`}
                  onClick={() => handleSubscribe(planData.name)}
                >
                  Assinar Agora
                </button>
              </div>
            </div>
            <h3 className="text-2xl font-semibold text-gray-800 mb-4">
              Especificações
            </h3>
            <ul className="list-disc list-inside text-gray-600 mb-6">
              {planData.specifications.map((spec, index) => (
                <li key={index}>
                  <strong>{spec.label}: </strong>
                  {spec.value}
                </li>
              ))}
            </ul>
            <h3 className="text-2xl font-semibold text-gray-800 mb-4">
              Avaliações
            </h3>
            <ul className="space-y-4">
              {planData.reviews.map((review, index) => (
                <li
                  key={index}
                  className="bg-gray-100 rounded-lg p-4 shadow-sm"
                >
                  <p className="text-sm font-bold">{review.user}</p>
                  <p className="text-gray-600 text-sm">
                    {review.comment}{" "}
                    <span className="text-yellow-500">
                      {"⭐".repeat(review.rating)}
                    </span>
                  </p>
                </li>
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
      ) : (
        <div className="text-center text-white">
          Plano não encontrado. <br /> Por favor, selecione um plano válido.
        </div>
      )}
    </section>
  );
};

export default SolutionsPage;
