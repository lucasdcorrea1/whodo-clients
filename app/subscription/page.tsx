"use client";

import { useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";

interface SubscriptionData {
  id: string; // Mantido como string para compatibilidade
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
  const router = useRouter();
  const id = searchParams.get("id");

  useEffect(() => {
    if (id) {
      const fetchData = async () => {
        const subscriptionData = await fetchSubscriptionById(id);
        setSubscription(subscriptionData);
      };
      fetchData();
    }
  }, [id]);

  if (!id) {
    return <div className="text-center mt-20">Erro: Nenhum ID fornecido.</div>;
  }

  if (!subscription) {
    return <div className="text-center mt-20">Carregando dados da assinatura...</div>;
  }

  const handleViewMoreClick = (transactionId: string) => {
    console.log("Visualizar mais detalhes para o ID:", transactionId);
    // Lógica adicional aqui
  };

  return (
    <div className="p-6 lg:pl-36 relative" style={{ marginTop: "70px" }}>
      {/* Botão Voltar */}
      <div className="mb-6 relative" style={{ zIndex: 20 }}>
        <button
          onClick={() => router.push("/subscriptions")}
          className="bg-gray-600 hover:bg-gray-700 text-white py-2 px-6 rounded-md shadow-md transition duration-150 ease-in-out focus:outline-none flex items-center"
          style={{ zIndex: 50 }}
        >
          ← Voltar para Assinaturas
        </button>
      </div>

      <div className="relative bg-gradient-to-br from-blue-600 to-blue-800 text-white shadow-xl rounded-xl p-8">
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
      <div className="bg-white shadow-lg rounded-xl p-8 mt-6">
        <h2 className="text-xl font-bold text-gray-700 mb-4">Histórico de Pagamentos</h2>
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
                  <td className="px-4 py-2 text-gray-700">{payment.date}</td>
                  <td className="px-4 py-2 text-gray-700">{payment.amount}</td>
                  <td className="px-4 py-2 text-gray-700">{payment.method}</td>
                  <td className="px-4 py-2 text-gray-700">
                    <button
                      onClick={() => handleViewMoreClick(subscription.id)}
                      className="bg-blue-500 text-white px-4 py-2 rounded-md"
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
