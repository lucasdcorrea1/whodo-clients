"use client";

import { useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthProvider"; // Supondo que você tenha um contexto de autenticação
import { useGlobalContext } from "@/contexts/GlobalContext";

interface SubscriptionData {
  id: string;
  description: string;
  date: string;
  amount: string;
  status: string;
  payments?: { date: string; amount: string; method: string }[];
}

const fetchSubscriptionById = async (id: string): Promise<SubscriptionData | null> => {
  const mockData: SubscriptionData[] = [
    {
      id: "basic",
      description: "Renovação Plano Básico",
      date: "01/12/2024",
      amount: "R$ 29,90",
      status: "Concluído",
      payments: [
        { date: "01/11/2024", amount: "R$ 29,90", method: "Cartão de Crédito" },
        { date: "01/10/2024", amount: "R$ 29,90", method: "Cartão de Débito" },
      ],
    },
    {
      id: "advanced",
      description: "Assinatura Plano Advanced",
      date: "15/01/2025",
      amount: "R$ 199,90",
      status: "Pendente",
      payments: [
        { date: "15/12/2024", amount: "R$ 199,90", method: "Cartão de Crédito" },
      ],
    },
    {
      id: "pro",
      description: "Assinatura Plano PRO",
      date: "15/01/2025",
      amount: "R$ 199,90",
      status: "Pendente",
      payments: [
        { date: "15/12/2024", amount: "R$ 199,90", method: "Cartão de Crédito" },
      ],
    },
  ];

  return mockData.find((subscription) => subscription.id === id) || null;
};

const SubscriptionPage = () => {
  const [subscription, setSubscription] = useState<SubscriptionData | null>(null);
  const searchParams = useSearchParams();
  const { showLoading, hideLoading } = useGlobalContext();
  const router = useRouter();
  const id = searchParams.get("id");
  const { isAuthenticated } = useAuth(); // Verifica se o usuário está autenticado

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/login"); // Redireciona para login se não autenticado
      return;
    }

    if (id) {
      const fetchData = async () => {
        showLoading();
        const subscriptionData = await fetchSubscriptionById(id).finally(() => hideLoading());
        if (!subscriptionData) {
          router.push("/subscriptions"); // Redireciona para a lista se não encontrar a assinatura
          return;
        }
        setSubscription(subscriptionData);
      };
      fetchData();
    }
  }, [id, isAuthenticated, router]);

  if (!isAuthenticated) {
    return <div className="text-center mt-20 text-white">Verificando autenticação...</div>;
  }

  if (!id) {
    return <div className="text-center mt-20 text-white">Erro: Nenhum ID fornecido.</div>;
  }

  if (!subscription) {
    return <div className="text-center mt-20 text-white">Carregando dados da assinatura...</div>;
  }

  const handleViewMoreClick = (transactionId: string) => {
    console.log("Visualizar mais detalhes para o ID:", transactionId);
  };

  return (
    <div className="flex flex-col items-center justify-center p-6 lg:px-36 min-h-screen bg-gradient-to-b from-[#0d0d25] to-[#1a1a2c] text-white">
      {/* Botão Voltar */}
      <div className="w-full max-w-3xl mb-6 relative z-50">
        <button
          onClick={() => router.push("/subscriptions")}
          className="bg-gray-600 hover:bg-gray-700 text-white py-2 px-6 rounded-md shadow-md transition duration-150 ease-in-out focus:outline-none flex items-center"
        >
          ← Voltar para Assinaturas
        </button>
      </div>

      {/* Detalhes da Assinatura */}
      <div className="w-full max-w-3xl bg-gradient-to-br from-blue-600 to-blue-800 text-white shadow-xl rounded-xl p-8 z-10">
        <h2 className="text-2xl font-semibold mb-4">{subscription.description}</h2>
        <div className="text-lg space-y-2">
          <p>
            <strong>Data de Renovação:</strong> {subscription.date}
          </p>
          <p>
            <strong>Valor:</strong> {subscription.amount}
          </p>
          <p>
            <strong>Status:</strong>{" "}
            <span
              className={`font-bold ${
                subscription.status === "Concluído" ? "text-green-300" : "text-yellow-300"
              }`}
            >
              {subscription.status}
            </span>
          </p>
        </div>
      </div>

      {/* Histórico de Pagamentos */}
      <div className="w-full max-w-3xl bg-white shadow-lg rounded-xl p-8 mt-6 text-gray-800">
        <h2 className="text-xl font-bold mb-4">Histórico de Pagamentos</h2>
        {subscription.payments && subscription.payments.length > 0 ? (
          <table className="w-full border-separate border-spacing-y-3">
            <thead>
              <tr className="text-gray-500 border-b">
                <th className="text-left px-4 py-2">Data</th>
                <th className="text-left px-4 py-2">Valor</th>
                <th className="text-left px-4 py-2">Método</th>
                <th className="text-left px-4 py-2">Ação</th>
              </tr>
            </thead>
            <tbody>
              {subscription.payments.map((payment, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="px-4 py-2">{payment.date}</td>
                  <td className="px-4 py-2">{payment.amount}</td>
                  <td className="px-4 py-2">{payment.method}</td>
                  <td className="px-4 py-2">
                    <button
                      onClick={() => handleViewMoreClick(subscription.id)}
                      className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 transition"
                    >
                      Ver Mais
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p className="text-gray-500">Nenhum pagamento realizado ainda.</p>
        )}
      </div>
    </div>
  );
};

export default SubscriptionPage;
