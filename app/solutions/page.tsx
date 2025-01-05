"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import Lottie from "react-lottie";
import { useRouter } from "next/navigation";
import { useNotification } from "@/contexts/NotificationContext";
import animation1 from "@/animations/Animation04.json"; // Animação inicial
import animation2 from "@/animations/Animation05.json"; // Animação do foguete subindo

type Plan = {
  id: string;
  name: string;
  oldPrice: number;
  newPrice: number;
  description: string;
  advancedDescription: string;
  details: string[];
  images: string[];
  benefits: string;
  discount: number;
  gradient: string;
  buttonGradient: string;
};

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
    images: ["/product03.png", "/product03.png", "/product03.png"],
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
    images: ["/product03.png", "/product03.png", "/product03.png"],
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

const PlanDetails: React.FC<{
  plan: Plan;
  onBack: () => void;
  onSubscribe: (name: string) => void;
}> = ({ plan, onBack, onSubscribe }) => {
  const [currentAnimation, setCurrentAnimation] = useState(animation1); // Inicia com animação 1
  const [isRocketLaunching, setIsRocketLaunching] = useState(false); // Controla a subida do foguete
  const router = useRouter();
  const notify = useNotification();

  const handleSubscribeClick = () => {
    setCurrentAnimation(animation2); // Troca para a animação do foguete subindo
    setIsRocketLaunching(true); // Inicia a subida do foguete
  
    setTimeout(() => {
      setIsRocketLaunching(false); // Finaliza a subida
      try {
        // notify(`Você está sendo redirecionado para a assinatura do plano: ${plan.name}`);
        router.push(`/subscription?id=${plan.id}`); // Redireciona para a rota com o ID
      } catch (error) {
        console.error("Erro ao redirecionar:", error);
      }
    }, 3000); // Tempo para o foguete subir
  };
  

  const defaultOptions = {
    loop: true,
    autoplay: true,
    animationData: currentAnimation, // Controla a animação atual
    rendererSettings: {
      preserveAspectRatio: "xMidYMid slice",
    },
  };

  return (
    <motion.div
      className="relative flex flex-col items-center py-12 px-4 sm:px-8 z-[20] text-gray-800 w-full max-w-4xl"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      <div className="w-full bg-gradient-to-b from-gray-100 via-gray-200 to-gray-300 rounded-lg shadow-xl p-6 sm:p-8">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-800 mb-4">
          {plan.name}
        </h1>
        <p className="text-sm sm:text-lg text-gray-600 mb-6">
          {plan.description}
        </p>
        <p className="text-xs sm:text-md text-gray-500 mb-6">
          {plan.advancedDescription}
        </p>

        {/* Detalhes */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
          {plan.details.map((detail, index) => (
            <div
              key={index}
              className="p-4 bg-white rounded-lg shadow-md flex flex-col items-center"
            >
              <h3 className="text-lg font-bold text-gray-800">{detail}</h3>
            </div>
          ))}
        </div>

        {/* Imagens */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          {plan.images.map((image, index) => (
            <img
              key={index}
              src={image}
              alt={`Image ${index + 1} of ${plan.name}`}
              className="w-full h-32 sm:h-40 object-contain rounded-md"
            />
          ))}
        </div>

        {/* Animação */}
        <div className="relative bg-transparent rounded-lg p-4 shadow-lg mb-6">
          <motion.div
            className="absolute inset-0 flex items-center justify-center"
            initial={isRocketLaunching ? { y: 0, scale: 1 } : {}}
            animate={
              isRocketLaunching
                ? { y: -1200, opacity: 0, scale: 1.5 }
                : { opacity: 1 }
            }
            transition={{ duration: 3, ease: "easeInOut" }}
          >
            <Lottie options={defaultOptions} height={200} width={200} />
          </motion.div>
        </div>

        {/* Botões */}
        {!isRocketLaunching && (
          <div
            className={`bg-gradient-to-r ${plan.gradient} p-4 rounded-lg shadow-md mb-6`}
          >
            <div className="flex flex-col sm:flex-row items-center sm:justify-between">
              <div className="text-center sm:text-left mb-4 sm:mb-0">
                <span className="block text-gray-500 line-through">
                  R$ {plan.oldPrice.toFixed(2)}
                </span>
                <span className="text-2xl sm:text-3xl font-bold text-white">
                  R$ {plan.newPrice.toFixed(2)}
                </span>
                <p className="text-sm text-gray-300 mt-1">
                  {plan.discount}% OFF
                </p>
              </div>
              <button
                className={`px-6 py-3 bg-gradient-to-r ${plan.buttonGradient} text-white rounded-full font-semibold shadow-lg transition`}
                onClick={handleSubscribeClick}
              >
                Assinar Agora
              </button>
            </div>
          </div>
        )}
        {!isRocketLaunching && (
          <button
            className="mt-4 px-6 py-3 bg-gray-500 hover:bg-gray-600 text-white rounded-full font-semibold shadow-md transition"
            onClick={onBack}
          >
            Voltar
          </button>
        )}
      </div>
    </motion.div>
  );
};

const SolutionsPage = () => {
  const [selectedPlanId, setSelectedPlanId] = useState<string | null>(null);

  const selectedPlan = plans.find((plan) => plan.id === selectedPlanId);

  const handleSelectPlan = (id: string) => {
    setSelectedPlanId(id);
  };

  const handleBack = () => {
    setSelectedPlanId(null);
  };

  const handleSubscribe = (name: string) => {
    const notify = useNotification();
    const router = useRouter();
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

const PlanCard: React.FC<{ plan: Plan; onSelect: (id: string) => void }> = ({
  plan,
  onSelect,
}) => (
  <motion.div
    className={`p-4 sm:p-6 rounded-lg shadow-lg bg-gradient-to-br ${plan.gradient} hover:scale-105 transition-all`}
    whileHover={{ scale: 1.05 }}
  >
    <img
      src={plan.images[0]}
      alt={plan.name}
      className="w-full h-32 sm:h-40 object-contain mb-4 rounded-md"
    />
    <h3 className="text-lg sm:text-xl font-bold mb-2 text-white">{plan.name}</h3>
    <div className="text-center">
      <span className="block text-sm line-through text-gray-300">
        R$ {plan.oldPrice.toFixed(2)}
      </span>
      <span className="block text-2xl sm:text-3xl font-extrabold text-white">
        R$ {plan.newPrice.toFixed(2)}
      </span>
      <span className="text-xs sm:text-sm text-gray-300 mt-1">/mês</span>
    </div>
    <motion.button
      className={`mt-4 px-4 py-2 rounded-full bg-gradient-to-r ${plan.buttonGradient} text-white font-semibold text-sm shadow-lg transition`}
      onClick={() => onSelect(plan.id)}
      whileHover={{ scale: 1.1 }}
    >
      Ver Mais
    </motion.button>
  </motion.div>
);

export default SolutionsPage;
