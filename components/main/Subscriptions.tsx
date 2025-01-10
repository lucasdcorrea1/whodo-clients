"use client";

import React, { useState, useEffect } from "react";
import { getUserSubscriptions } from "@/services/AdminService";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { slideInFromTop } from "@/utils/motion";
import { SparklesIcon } from "@heroicons/react/24/solid";

interface Payment {
  paymentId: number;
  status: string;
  value: number;
  dueDate: string;
  invoiceUrl?: string | null;
}

interface Subscription {
  subscriptionId: number;
  status: string;
  value: number;
  nextDueDate: string;
  payments: Payment[];
}

export default function Subscriptions() {
  const [isClient, setIsClient] = useState(false);
  const [subscriptions, setSubscriptions] = useState<Subscription[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState<Payment | null>(null);
  const router = useRouter();

  useEffect(() => {
    const checkLogin = async () => {
      const token = localStorage.getItem("token");

      if (!token) {
        router.push("/solutions");
        return;
      }

      try {
        const response = await getUserSubscriptions(token);
        const userSubscriptions = response.data || [];

        if (userSubscriptions.length === 0) {
          router.push("/solutions");
        } else {
          setSubscriptions(userSubscriptions);
        }
      } catch (error) {
        console.error("Erro ao buscar assinaturas:", error);
        router.push("/solutions");
      } finally {
        setLoading(false);
      }
    };

    checkLogin();
    setIsClient(true);
  }, [router]);

  const handlePaymentClick = (payment: Payment) => {
    setSelectedPayment(payment);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setSelectedPayment(null);
    setIsModalOpen(false);
  };

  if (!isClient || loading) {
    return null;
  }

  return (
    <main
      id="subscriptions"
      className={`h-full w-full p-8 mt-20 relative ${isModalOpen ? "overflow-hidden" : ""}`}
    >
      <motion.div
        variants={slideInFromTop}
        className="flex items-center py-2 px-3 border border-[#9370db] opacity-90 rounded-lg bg-gradient-to-r from-purple-800 via-purple-600 to-purple-500 mb-8 shadow-md"
      >
        <SparklesIcon className="text-[#e0aaff] mr-2 h-5 w-5" />
        <h1 className="text-lg font-semibold text-white">Minhas Assinaturas</h1>
      </motion.div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-6 z-20">
        {subscriptions.map((subscription) => (
          <div
            key={subscription.subscriptionId}
            className="p-6 bg-gradient-to-r from-gray-900 via-gray-800 to-gray-700 rounded-xl shadow-lg hover:shadow-xl transition-shadow text-gray-100 relative z-20"
          >
            <div className="flex justify-between items-center">
              <h2 className="text-lg font-bold">Assinatura #{subscription.subscriptionId}</h2>
              <span
                className={`w-3 h-3 rounded-full ${
                  subscription.status === "ACTIVE" ? "bg-green-500" : "bg-red-500"
                }`}
                title={subscription.status}
              ></span>
            </div>
            <p className="text-sm mt-2">
              <strong>Status:</strong>{" "}
              <span
                className={`font-bold ${
                  subscription.status === "ACTIVE" ? "text-green-400" : "text-red-400"
                }`}
              >
                {subscription.status === "ACTIVE" ? "Ativo" : "Inativo"}
              </span>
            </p>
            <p className="text-sm mt-1">
              <strong>Próximo vencimento:</strong>{" "}
              {new Date(subscription.nextDueDate).toLocaleDateString("pt-BR")}
            </p>
            <p className="text-sm mt-1">
              <strong>Valor Total:</strong> R$ {subscription.value.toFixed(2)}
            </p>
            <h3 className="text-sm font-semibold mt-4">Pagamentos:</h3>
            {subscription.payments.length === 0 ? (
              <p className="text-sm text-gray-400">Nenhum pagamento registrado.</p>
            ) : (
              <ul className="space-y-2 mt-2">
                {subscription.payments.map((payment) => (
                  <li
                    key={payment.paymentId}
                    className="p-4 bg-gray-800 rounded-md text-gray-300 hover:bg-gray-700 transition"
                  >
                    <p className="text-sm">
                      <strong>Data:</strong>{" "}
                      {new Date(payment.dueDate).toLocaleDateString("pt-BR")}
                    </p>
                    <p className="text-sm mt-1">
                      <strong>Valor:</strong> R$ {payment.value.toFixed(2)}
                    </p>
                    {payment.invoiceUrl && (
                      <a
                        href={payment.invoiceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-400 hover:underline text-sm mt-1 block"
                      >
                        Ver Fatura
                      </a>
                    )}
                    <button
                      onClick={() => handlePaymentClick(payment)}
                      className="bg-blue-600 text-white px-4 py-2 mt-2 rounded-md hover:bg-blue-700 transition text-sm w-full"
                    >
                      Realizar Pagamento
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>

      {/* Modal de Pagamento */}
      {isModalOpen && selectedPayment && (
        <>
          <div className="fixed inset-0 bg-black/70 backdrop-blur-md z-30"></div>
          <div className="fixed inset-0 flex items-center justify-center z-40">
            <div className="bg-white rounded-lg shadow-xl p-8 w-full max-w-md text-gray-800 relative">
              <button
                onClick={closeModal}
                className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
              >
                ✖
              </button>
              <h2 className="text-xl font-bold mb-4">Realizar Pagamento</h2>
              <p className="mb-4">
                <strong>Valor:</strong> R$ {selectedPayment.value.toFixed(2)}
              </p>
              <form className="space-y-4">
                <div>
                  <label htmlFor="cardNumber" className="text-sm font-medium">
                    Número do Cartão
                  </label>
                  <input
                    id="cardNumber"
                    type="text"
                    className="w-full mt-1 p-2 border rounded-md"
                    placeholder="1234 5678 9012 3456"
                    required
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="expiry" className="text-sm font-medium">
                      Validade
                    </label>
                    <input
                      id="expiry"
                      type="text"
                      className="w-full mt-1 p-2 border rounded-md"
                      placeholder="MM/AA"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="cvv" className="text-sm font-medium">
                      CVV
                    </label>
                    <input
                      id="cvv"
                      type="text"
                      className="w-full mt-1 p-2 border rounded-md"
                      placeholder="123"
                      required
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 w-full transition"
                >
                  Pagar Agora
                </button>
              </form>
            </div>
          </div>
        </>
      )}
    </main>
  );
}
