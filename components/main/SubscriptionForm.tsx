"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { useNotification } from "@/contexts/NotificationContext";
import { useAuth } from "@/contexts/AuthProvider";
import { createSubscription } from "@/services/subscriptionService";

const SubscriptionForm = ({ plan, onClose }) => {
  const { userToken } = useAuth();
  const { showNotification } = useNotification();
  const [formData, setFormData] = useState({
    cnpj: "",
  });
  const [loading, setLoading] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const data = await createSubscription(userToken, plan.newPrice);

      showNotification(data.result || "Assinatura criada com sucesso!", "success");
      onClose(); // Fecha o modal
    } catch (error) {
      showNotification(
        `Erro: ${error.response?.data?.message || "Erro inesperado. Tente novamente."}`,
        "error"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      className="fixed inset-0 flex items-center justify-center bg-black/50 backdrop-blur-lg z-50"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        className="relative w-full max-w-md bg-gradient-to-b from-gray-100 to-gray-300 p-6 rounded-lg shadow-lg text-gray-800"
        initial={{ scale: 0.9 }}
        animate={{ scale: 1 }}
        exit={{ scale: 0.9 }}
      >
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-500 hover:text-gray-700 text-xl focus:outline-none"
          aria-label="Fechar"
        >
          ✖
        </button>

        <h2 className="text-lg font-semibold mb-4">Preencha os dados da empresa</h2>

        <form onSubmit={handleFormSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <label htmlFor="cnpj" className="text-sm font-medium text-gray-700">
              CNPJ
            </label>
            <input
              type="text"
              name="cnpj"
              id="cnpj"
              value={formData.cnpj}
              onChange={handleInputChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
              placeholder="Digite o CNPJ"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            disabled={loading}
          >
            {loading ? "Processando..." : "Finalizar assinatura"}
          </button>
        </form>
      </motion.div>
    </motion.div>
  );
};

export default SubscriptionForm;
