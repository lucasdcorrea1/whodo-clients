"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

interface ClientData {
  summary: {
    totalSpent: string;
    activeSubscriptions: number;
    nextRenewal: string;
    totalRevenue: string;
    totalTransactions: number;
  };
  transactions: {
    id: string;
    description: string;
    date: string;
    amount: string;
    status: string;
  }[];
}

const fetchClientData = async (): Promise<ClientData> => {
  return {
    summary: {
      totalSpent: "R$ 3.798,90",
      activeSubscriptions: 4,
      nextRenewal: "15/01/2025",
      totalRevenue: "R$ 15.890,20",
      totalTransactions: 24,
    },
    transactions: [
      {
        id: "basic",
        description: "Renovação Plano Básico",
        date: "01/12/2024",
        amount: "R$ 29,90",
        status: "Concluído",
      },      
      {
        id: "advanced",
        description: "Renovação Plano advanced",
        date: "01/12/2024",
        amount: "R$ 29,90",
        status: "Concluído",
      },
      {
        id: "pro",
        description: "Assinatura Plano Empresarial",
        date: "15/01/2025",
        amount: "R$ 199,90",
        status: "Pendente",
      },
    ],
  };
};

const SubscriptionsPage = () => {
  const [data, setData] = useState<ClientData | null>(null);
  const router = useRouter();

  useEffect(() => {
    const loadData = async () => {
      const response = await fetchClientData();
      setData(response);
    };
    loadData();
  }, []);

  const handleViewMoreClick = (id: number) => {
    router.push(`/subscription?id=${id}`);
  };

  if (!data) {
    return <div className="text-center mt-20 text-white">Carregando...</div>;
  }

  return (
    <div className="flex flex-col gap-6 p-4 sm:p-6 md:p-8 lg:pl-36 bg-gradient-to-b  h-full w-full overflow-auto relative">
      <h1 className="text-4xl font-bold text-white mt-8 text-center lg:text-left">
        Painel do Cliente
      </h1>

      {/* Resumo dos Dados */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 mt-6">
        {[
          { label: "Total Gasto", value: data.summary.totalSpent, gradient: "from-indigo-400 to-indigo-600" },
          { label: "Assinaturas Ativas", value: data.summary.activeSubscriptions, gradient: "from-blue-400 to-blue-600" },
          { label: "Próxima Renovação", value: data.summary.nextRenewal, gradient: "from-teal-400 to-teal-600" },
          { label: "Receita Total", value: data.summary.totalRevenue, gradient: "from-purple-400 to-purple-600" },
          { label: "Total de Transações", value: data.summary.totalTransactions, gradient: "from-pink-400 to-pink-600" },
        ].map((item, index) => (
          <div
            key={index}
            className={`bg-gradient-to-br ${item.gradient} text-white shadow-lg rounded-lg p-6 text-center hover:scale-105 transition-transform`}
          >
            <h2 className="text-lg font-medium">{item.label}</h2>
            <p className="text-3xl font-bold mt-2">{item.value}</p>
          </div>
        ))}
      </section>

      {/* Listagem de Assinaturas */}
      <section className="mt-8">
        <h2 className="text-2xl font-semibold text-white mb-6">Assinaturas</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 relative">
          {data.transactions.map((transaction) => (
            <div
              key={transaction.id}
              className={`p-6 rounded-lg shadow-xl ${
                transaction.status === "Concluído"
                  ? "bg-gradient-to-br from-green-400 to-green-600"
                  : "bg-gradient-to-br from-cyan-400 to-cyan-600"
              } text-white hover:scale-105 transition-transform`}
              style={{ zIndex: 20 }}
            >
              <h3 className="text-xl font-bold">{transaction.description}</h3>
              <p className="mt-2">
                <strong>Data:</strong> {transaction.date}
              </p>
              <p>
                <strong>Valor:</strong> {transaction.amount}
              </p>
              <p className="mt-2">
                <strong>Status:</strong>{" "}
                <span className="font-bold capitalize">{transaction.status}</span>
              </p>
              <button
                onClick={() => handleViewMoreClick(transaction.id)}
                className="mt-4 bg-gradient-to-r from-blue-500 to-blue-700 hover:opacity-90 text-white py-2 px-4 rounded-md shadow-lg transition duration-150 ease-in-out focus:outline-none"
                style={{ zIndex: 50 }}
              >
                Ver Mais
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default SubscriptionsPage;
