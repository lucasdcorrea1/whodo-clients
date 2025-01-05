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
    className={`p-6 rounded-lg shadow-lg bg-gradient-to-br ${plan.gradient} hover:scale-105 transition-all`}
    whileHover={{ scale: 1.05 }}
  >
    <img
      src={plan.images[0]}
      alt={plan.name}
      className="w-full h-32 object-contain mb-4 rounded-md"
    />
    <h3 className="text-lg sm:text-xl font-bold mb-2 text-white">
      {plan.name}
    </h3>
    <p className="text-sm text-gray-200 mb-4">{plan.description}</p>
    <div className="text-center">
      <span className="block text-sm line-through text-gray-300">
        R$ {plan.oldPrice.toFixed(2)}
      </span>
      <span className="block text-2xl sm:text-3xl font-extrabold text-white">
        R$ {plan.newPrice.toFixed(2)}
      </span>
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

export default PlanCard;
