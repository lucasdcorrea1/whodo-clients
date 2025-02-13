"use client";

import React, { useState, useEffect } from "react";
import { getUserSubscriptions } from "@/services/AdminService";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { slideInFromTop } from "@/utils/motion";
import { SparklesIcon } from "@heroicons/react/24/solid";
import PaymentModal from "@/components/modals/PaymentModal";
import { useGlobalContext } from "@/contexts/GlobalContext";

interface Payment {
  paymentId: string;
  status: string;
  value: number;
  dueDate: string;
  invoiceUrl?: string;
}

interface Subscription {
  id: string;
  value: number;
  nextDueDate?: string;
}

interface UserSubscription {
  subscriptionId: string;
  status: string;
  value: number;
  nextDueDate: string;
  payments: Payment[];
}

const Subscriptions: React.FC = () => {
  const { showLoading, hideLoading } = useGlobalContext();
  const [subscriptions, setSubscriptions] = useState<UserSubscription[]>([]);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState<boolean>(false);
  const [isHistoryModalOpen, setIsHistoryModalOpen] = useState<boolean>(false);
  const [selectedPayment, setSelectedPayment] = useState<Payment | null>(null);
  const [selectedSubscription, setSelectedSubscription] = useState<UserSubscription | null>(null);
  const router = useRouter();

  useEffect(() => {
    const fetchSubscriptions = async () => {
      showLoading();
      const token = localStorage.getItem("token");

      if (!token) {
        router.push("/solutions");
        return;
      }

      try {
        const userSubscriptions: Subscription[] = await getUserSubscriptions();

        // Mapear os dados do backend para o formato esperado de `UserSubscription`
        const mappedSubscriptions: UserSubscription[] = userSubscriptions.map(
          (sub) => ({
            subscriptionId: sub.id,
            status: "ACTIVE", // Substitua por lógica real se o status vier do backend
            value: sub.value,
            nextDueDate: sub.nextDueDate || "Indefinido",
            payments: [], // Preencha os pagamentos conforme necessário
          })
        );

        if (mappedSubscriptions.length === 0) {
          router.push("/solutions");
        } else {
          setSubscriptions(mappedSubscriptions);
        }
      } catch (error) {
        console.error("Erro ao buscar assinaturas:", error);
        router.push("/solutions");
      } finally {
        hideLoading();

      }
    };

    fetchSubscriptions();
  }, [router]);

  const handlePaymentClick = (payment: Payment) => {
    setSelectedPayment(payment);
    setIsPaymentModalOpen(true);
  };

  const handleViewHistory = (subscription: UserSubscription) => {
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
    setIsPaymentModalOpen(false);
  };

  return (
    <main className="subscriptions-container p-8">
      <motion.div
        variants={slideInFromTop}
        className="bg-indigo-500 p-4 rounded-lg shadow-md text-white mb-6"
      >
        <h1 className="text-lg font-semibold flex items-center">
          <SparklesIcon className="w-6 h-6 mr-2" /> Minhas Assinaturas
        </h1>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {subscriptions.map((subscription) => (
          <div
            key={subscription.subscriptionId}
            className="p-4 bg-gray-800 rounded-lg shadow-lg text-white"
          >
            <h2 className="text-lg font-bold">
              Assinatura #{subscription.subscriptionId}
            </h2>
            <p>
              <strong>Status:</strong>{" "}
              <span
                className={`font-semibold ${
                  subscription.status === "ACTIVE"
                    ? "text-green-500"
                    : "text-red-500"
                }`}
              >
                {subscription.status === "ACTIVE" ? "Ativo" : "Inativo"}
              </span>
            </p>
            <p>
              <strong>Próximo vencimento:</strong>{" "}
              {new Date(subscription.nextDueDate).toLocaleDateString("pt-BR")}
            </p>
            <p>
              <strong>Valor:</strong> R$ {subscription.value.toFixed(2)}
            </p>
            <button
              onClick={() => handleViewHistory(subscription)}
              className="mt-4 w-full bg-indigo-500 hover:bg-indigo-600 text-white py-2 rounded-lg"
            >
              Ver Histórico
            </button>
          </div>
        ))}
      </div>

      {isPaymentModalOpen && selectedPayment && (
        <PaymentModal
          isOpen={isPaymentModalOpen}
          onClose={closePaymentModal}
          payment={selectedPayment}
          onConfirm={handlePaymentConfirm}
        />
      )}

      {isHistoryModalOpen && selectedSubscription && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-lg">
            <button
              onClick={closeHistoryModal}
              className="absolute top-4 right-4 text-gray-500"
            >
              ✖
            </button>
            <h2 className="text-lg font-semibold mb-4">
              Histórico de Pagamentos - Assinatura #
              {selectedSubscription.subscriptionId}
            </h2>
            <ul className="space-y-4">
              {selectedSubscription.payments.map((payment) => (
                <li
                  key={payment.paymentId}
                  className="p-3 bg-gray-100 rounded-lg shadow-sm"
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
                      className="text-blue-500 hover:underline"
                    >
                      Ver Fatura
                    </a>
                  )}
                  <button
                    onClick={() => handlePaymentClick(payment)}
                    className="mt-2 w-full bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-lg"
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
};

export default Subscriptions;
