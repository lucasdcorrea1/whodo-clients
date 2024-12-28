"use client";

import { useEffect, useState } from "react";
import { Bar, Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import {
  FiDollarSign,
  FiPackage,
  FiCalendar,
  FiTrendingUp,
  FiBarChart,
} from "react-icons/fi";

ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, Title, Tooltip, Legend);

// Tipagem para os dados do cliente
interface ClientData {
  summary: {
    totalSpent: string;
    activeSubscriptions: number;
    nextRenewal: string;
    totalRevenue: string;
    totalTransactions: number;
  };
  expenses: {
    labels: string[];
    datasets: {
      label: string;
      data: number[];
      backgroundColor: string;
    }[];
  };
  revenueByCategory: {
    labels: string[];
    datasets: {
      label: string;
      data: number[];
      backgroundColor: string[];
    }[];
  };
  transactions: {
    id: number;
    description: string;
    date: string;
    amount: string;
    status: string;
  }[];
}

const fetchClientData = async (): Promise<ClientData> => {
  return await Promise.resolve({
    summary: {
      totalSpent: "R$ 3.798,90",
      activeSubscriptions: 4,
      nextRenewal: "15/01/2025",
      totalRevenue: "R$ 15.890,20",
      totalTransactions: 24,
    },
    expenses: {
      labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
      datasets: [
        {
          label: "Gastos Mensais",
          data: [300, 500, 700, 900, 1100, 1500],
          backgroundColor: "rgba(79, 70, 229, 0.8)",
        },
      ],
    },
    revenueByCategory: {
      labels: ["Assinaturas", "Produtos", "Serviços"],
      datasets: [
        {
          label: "Receita por Categoria",
          data: [9000, 3500, 4390],
          backgroundColor: ["#10b981", "#3b82f6", "#f59e0b"],
        },
      ],
    },
    transactions: [
      { id: 1, description: "Renovação Plano Básico", date: "01/12/2024", amount: "R$ 29,90", status: "Concluído" },
      { id: 2, description: "Assinatura Plano Empresarial", date: "15/01/2025", amount: "R$ 199,90", status: "Pendente" },
      { id: 3, description: "Cancelamento Plano Premium", date: "30/11/2024", amount: "-R$ 79,90", status: "Cancelado" },
      { id: 4, description: "Compra de Produto X", date: "10/10/2024", amount: "R$ 500,00", status: "Concluído" },
    ],
  });
};

const SubscriptionsPage = () => {
  const [data, setData] = useState<ClientData | null>(null);

  useEffect(() => {
    const loadData = async () => {
      const response = await fetchClientData();
      setData(response);
    };
    loadData();
  }, []);

  if (!data) {
    return <div className="text-center mt-20">Carregando...</div>;
  }

  return (
    <div className="flex flex-col gap-6 p-4 sm:p-6 md:p-8 lg:pl-28 lg:pr-8 bg-gradient-to-b h-full w-full overflow-auto">
      <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mt-8 sm:mt-12 lg:mt-16 text-center lg:text-left">
        Painel do Cliente
      </h1>

      {/* Resumo dos Dados */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mt-6">
        {[
          { label: "Total Gasto", value: data.summary.totalSpent, icon: FiDollarSign, color: "blue" },
          { label: "Assinaturas Ativas", value: data.summary.activeSubscriptions, icon: FiPackage, color: "green" },
          { label: "Próxima Renovação", value: data.summary.nextRenewal, icon: FiCalendar, color: "purple" },
          { label: "Receita Total", value: data.summary.totalRevenue, icon: FiTrendingUp, color: "yellow" },
          { label: "Total de Transações", value: data.summary.totalTransactions, icon: FiBarChart, color: "red" },
        ].map((item, index) => (
          <div
            key={index}
            className={`bg-gradient-to-br from-${item.color}-500 to-${item.color}-700 text-white shadow-lg rounded-lg p-4 flex flex-col items-center`}
          >
            <item.icon className="text-4xl mb-2" />
            <h2 className="text-lg font-semibold">{item.label}</h2>
            <p className="text-2xl font-bold mt-2">{item.value}</p>
          </div>
        ))}
      </section>

      {/* Gráficos */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
        <div className="bg-white shadow-lg rounded-lg p-6">
          <h2 className="text-lg font-medium text-gray-800 mb-4">Gastos Mensais</h2>
          <Bar data={data.expenses} />
        </div>
        <div className="bg-white shadow-lg rounded-lg p-6">
          <h2 className="text-lg font-medium text-gray-800 mb-4">Receita por Categoria</h2>
          <Pie data={data.revenueByCategory} />
        </div>
      </section>

      {/* Tabela de Transações */}
      <section className="bg-white shadow-lg rounded-lg p-6 mt-6">
        <h2 className="text-lg font-medium text-gray-800 mb-4">Transações Recentes</h2>
        <table className="w-full table-auto border-separate border-spacing-y-2">
          <thead>
            <tr className="bg-gray-100">
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-600">Descrição</th>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-600">Data</th>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-600">Valor</th>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-600">Status</th>
            </tr>
          </thead>
          <tbody>
            {data.transactions.map((transaction) => (
              <tr key={transaction.id} className="hover:bg-gray-50">
                <td className="px-4 py-2 text-sm">{transaction.description}</td>
                <td className="px-4 py-2 text-sm">{transaction.date}</td>
                <td className="px-4 py-2 text-sm">{transaction.amount}</td>
                <td
                  className={`px-4 py-2 text-sm font-medium ${
                    transaction.status === "Concluído"
                      ? "text-green-500"
                      : transaction.status === "Cancelado"
                      ? "text-red-500"
                      : "text-yellow-500"
                  }`}
                >
                  {transaction.status}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
};

export default SubscriptionsPage;
