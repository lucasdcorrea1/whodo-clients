"use client";

import React, { useState, useEffect } from "react";
import { getUserSubscriptions } from "@/services/AdminService";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { slideInFromTop } from "@/utils/motion";
import { SparklesIcon } from "@heroicons/react/24/solid";
import PaymentModal from "@/components/modals/PaymentModal";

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
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [isHistoryModalOpen, setIsHistoryModalOpen] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState<Payment | null>(null);
  const [selectedSubscription, setSelectedSubscription] =
    useState<Subscription | null>(null);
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
    setIsPaymentModalOpen(true);
  };

  const handleViewHistory = (subscription: Subscription) => {
    setSelectedSubscription(subscription);
    setIsHistoryModalOpen(true);
  };

  const closePaymentModal = () => {
    setSelectedPayment(null);
    setIsPaymentModalOpen(false);
  };

  const closeHistoryModal = () => {
    setSelectedSubscription(null);
    setIsHistoryModalOpen(false);
  };

  const handlePaymentConfirm = async (paymentDetails: {
    cardNumber: string;
    expiry: string;
    cvv: string;
  }) => {
    console.log("Pagamento confirmado:", paymentDetails);
    setIsPaymentModalOpen(false); // Fechar o modal após confirmação
  };

  if (!isClient || loading) {
    return null;
  }

  return (
    <main
      id="subscriptions"
      className={`h-full w-full p-8 mt-20 z-20 relative ${
        isPaymentModalOpen || isHistoryModalOpen ? "overflow-hidden" : ""
      } bg-gradient-to-br  text-gray-100`}
    >
      <motion.div
        variants={slideInFromTop}
        className="flex items-center py-3 px-4 border border-[#6c63ff] rounded-lg bg-gradient-to-r from-indigo-700 via-purple-600 to-indigo-600 shadow-lg"
      >
        <SparklesIcon className="text-indigo-300 mr-3 h-6 w-6" />
        <h1 className="text-lg font-semibold text-white">Minhas Assinaturas</h1>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-8">
        {subscriptions.map((subscription) => (
          <motion.div
            key={subscription.subscriptionId}
            className="p-5 bg-gradient-to-br from-gray-800 via-gray-700 to-gray-900 rounded-lg shadow-xl hover:shadow-2xl transition-shadow relative"
            whileHover={{ scale: 1.05 }}
          >
            <div className="flex justify-between items-center mb-3">
              <h2 className="text-lg font-bold">Assinatura #{subscription.subscriptionId}</h2>
              <span
                className={`w-4 h-4 rounded-full ${
                  subscription.status === "ACTIVE" ? "bg-green-500" : "bg-red-500"
                }`}
                title={subscription.status}
              ></span>
            </div>
            <p className="text-sm mb-1">
              <strong>Status:</strong>{" "}
              <span
                className={`font-semibold ${
                  subscription.status === "ACTIVE" ? "text-green-400" : "text-red-400"
                }`}
              >
                {subscription.status === "ACTIVE" ? "Ativo" : "Inativo"}
              </span>
            </p>
            <p className="text-sm mb-1">
              <strong>Próximo vencimento:</strong>{" "}
              {new Date(subscription.nextDueDate).toLocaleDateString("pt-BR")}
            </p>
            <p className="text-sm">
              <strong>Valor Total:</strong> R$ {subscription.value.toFixed(2)}
            </p>
            <button
              onClick={() => handleViewHistory(subscription)}
              className="bg-blue-500 text-white px-4 py-2 mt-4 rounded-md hover:bg-blue-600 transition text-sm w-full"
            >
              Ver Histórico de Pagamentos
            </button>
          </motion.div>
        ))}
      </div>

      {/* Modal de Pagamento */}
      {isPaymentModalOpen && selectedPayment && (
        <PaymentModal
          isOpen={isPaymentModalOpen}
          onClose={closePaymentModal}
          payment={selectedPayment}
          onConfirm={handlePaymentConfirm}
        />
      )}

      {/* Modal de Histórico de Pagamentos */}
      {isHistoryModalOpen && selectedSubscription && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/70 backdrop-blur-md z-50">
          <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-lg text-gray-800 relative">
            <button
              onClick={closeHistoryModal}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
            >
              ✖
            </button>
            <h2 className="text-lg font-bold mb-4">
              Histórico de Pagamentos - Assinatura #{selectedSubscription.subscriptionId}
            </h2>
            <ul className="space-y-3">
              {selectedSubscription.payments.map((payment) => (
                <li
                  key={payment.paymentId}
                  className="p-3 border border-gray-300 rounded-md text-gray-700"
                >
                  <p>
                    <strong>Data:</strong>{" "}
                    {new Date(payment.dueDate).toLocaleDateString("pt-BR")}
                  </p>
                  <p>
                    <strong>Valor:</strong> R$ {payment.value.toFixed(2)}
                  </p>
                  {payment.invoiceUrl && (
                    <a
                      href={payment.invoiceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-500 hover:underline text-sm"
                    >
                      Ver Fatura
                    </a>
                  )}
                  <button
                    onClick={() => handlePaymentClick(payment)}
                    className="bg-indigo-600 text-white px-4 py-2 mt-3 rounded-md hover:bg-indigo-700 transition text-sm w-full"
                  >
                    Pagar Agora
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </main>
  );
}
