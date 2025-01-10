"use client";

import React, { useState, useEffect } from "react";
import { getUserSubscriptions } from "@/services/subscriptionService";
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
  const router = useRouter(); // Hook para navegação

  useEffect(() => {
    const checkLogin = async () => {
      const token = localStorage.getItem("token");

      if (!token) {
        router.push("/solutions"); // Redireciona se não estiver autenticado
        return;
      }

      try {
        const response = await getUserSubscriptions(token);
        const userSubscriptions = response.data || [];

        if (userSubscriptions.length === 0) {
          router.push("/solutions"); // Redireciona se não houver assinaturas
        } else {
          setSubscriptions(userSubscriptions);
        }
      } catch (error) {
        console.error("Erro ao buscar assinaturas:", error);
        router.push("/solutions"); // Redireciona em caso de erro
      } finally {
        setLoading(false);
      }
    };

    checkLogin();
    setIsClient(true);
  }, [router]);

  if (!isClient || loading) {
    return null; // Não renderiza nada enquanto verifica o login ou carrega
  }

  return (
    <main
      id="subscriptions"
      className="h-full w-full p-8 mt-20" // Adiciona margem superior para espaçamento
    >
      <motion.div
        variants={slideInFromTop}
        className="flex items-center py-2 px-3 border border-[#7042f88b] opacity-90 rounded-lg bg-black/50 mb-8"
      >
        <SparklesIcon className="text-[#b49bff] mr-2 h-5 w-5" />
        <h1 className="text-lg font-semibold text-white">Minhas Assinaturas</h1>
      </motion.div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-6">
        {subscriptions.map((subscription) => (
          <div
            key={subscription.subscriptionId}
            className="p-6 bg-gray-700 rounded-lg shadow-lg space-y-4 hover:shadow-xl transition-shadow text-gray-200"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-medium">
                Assinatura #{subscription.subscriptionId}
              </h2>
              <span
                className={`w-3 h-3 rounded-full ${
                  subscription.status === "ACTIVE"
                    ? "bg-green-500"
                    : "bg-red-500"
                }`}
                title={subscription.status}
              ></span>
            </div>
            <p>
              <strong>Valor:</strong> R$ {subscription.value.toFixed(2)}
            </p>
            <p>
              <strong>Próximo vencimento:</strong>{" "}
              {new Date(subscription.nextDueDate).toLocaleDateString("pt-BR")}
            </p>
            <h3 className="text-sm font-semibold mt-4">Pagamentos:</h3>
            {subscription.payments.length === 0 ? (
              <p className="text-sm text-gray-400">
                Nenhum pagamento registrado.
              </p>
            ) : (
              <ul className="space-y-2">
                {subscription.payments.map((payment) => (
                  <li
                    key={payment.paymentId}
                    className="p-4 bg-gray-600 rounded-md text-gray-300"
                  >
                    <div className="flex items-center justify-between">
                      <p className="text-sm">
                        <strong>ID:</strong> {payment.paymentId}
                      </p>
                      <span
                        className={`w-2.5 h-2.5 rounded-full ${
                          payment.status === "ACTIVE"
                            ? "bg-green-500"
                            : "bg-red-500"
                        }`}
                        title={payment.status}
                      ></span>
                    </div>
                    <p className="text-sm">
                      <strong>Valor:</strong> R$ {payment.value.toFixed(2)}
                    </p>
                    <p className="text-sm">
                      <strong>Vencimento:</strong>{" "}
                      {new Date(payment.dueDate).toLocaleDateString("pt-BR")}
                    </p>
                    {payment.invoiceUrl && (
                      <a
                        href={payment.invoiceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-400 hover:underline text-sm"
                      >
                        Ver Fatura
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    </main>
  );
}
