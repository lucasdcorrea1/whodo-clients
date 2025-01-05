import React, { useState } from "react";
import { motion } from "framer-motion";
import Lottie from "react-lottie";
import animation1 from "@/animations/Animation04.json"; // Animação inicial
import animation2 from "@/animations/Animation05.json"; // Animação do foguete subindo

type PlanDetailsProps = {
  plan: {
    id: string;
    name: string;
    oldPrice: number;
    newPrice: number;
    description: string;
    advancedDescription: string;
    details: string[];
    images: string[];
    discount: number;
    gradient: string;
    buttonGradient: string;
  };
  onBack: () => void;
  onSubscribe: (id: string) => void;
};

const PlanDetails: React.FC<PlanDetailsProps> = ({ plan, onBack, onSubscribe }) => {
  const [isRocketLaunching, setIsRocketLaunching] = useState(false);

  const handleSubscribeClick = () => {
    setIsRocketLaunching(true);

    setTimeout(() => {
      setIsRocketLaunching(false);
      onSubscribe(plan.id);
    }, 3000); // Simula a animação do foguete subindo
  };

  const defaultOptions = {
    loop: true,
    autoplay: true,
    animationData: isRocketLaunching ? animation2 : animation1,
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
        <p className="text-sm sm:text-lg text-gray-600 mb-6">{plan.description}</p>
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
          <Lottie options={defaultOptions} height={200} width={200} />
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
                <p className="text-sm text-gray-300 mt-1">{plan.discount}% OFF</p>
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

export default PlanDetails;
