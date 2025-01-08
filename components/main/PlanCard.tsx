import React from "react";
import { motion } from "framer-motion";

type PlanCardProps = {
  plan: {
    id: string;
    name: string;
    oldPrice: number;
    newPrice: number;
    description: string;
    gradient: string;
    buttonGradient: string;
    images: string[];
  };
  onSelect: (id: string) => void;
};

const PlanCard: React.FC<PlanCardProps> = ({ plan, onSelect }) => (
  <motion.div
    className={`p-3 sm:p-4 rounded-lg shadow-md bg-gradient-to-br ${plan.gradient} hover:scale-105 transition-all`}
    whileHover={{ scale: 1.05 }}
  >
    <img
      src={plan.images[0]}
      alt={plan.name}
      className="w-full h-24 sm:h-28 object-contain mb-2 rounded-md"
    />
    <h3 className="text-base sm:text-lg font-bold mb-1 text-white">
      {plan.name}
    </h3>
    <p className="text-xs sm:text-sm text-gray-200 mb-2 leading-tight">
      {plan.description}
    </p>
    <div className="text-center mb-2">
      <span className="block text-xs sm:text-sm line-through text-gray-400">
        R$ {plan.oldPrice.toFixed(2)}
      </span>
      <span className="block text-lg sm:text-xl font-bold text-white">
        R$ {plan.newPrice.toFixed(2)}
      </span>
    </div>
    <motion.button
      className={`mt-2 px-3 py-2 rounded-lg bg-gradient-to-r ${plan.buttonGradient} text-white font-medium text-sm shadow-md transition`}
      onClick={() => onSelect(plan.id)}
      whileHover={{ scale: 1.1 }}
    >
      Ver Mais
    </motion.button>
  </motion.div>
);

export default PlanCard;
