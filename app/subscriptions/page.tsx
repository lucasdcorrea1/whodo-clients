"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import {
  FiDollarSign,
  FiPackage,
  FiCalendar,
  FiTrendingUp,
} from "react-icons/fi";

// Importação dinâmica para evitar problemas no SSR
const Bar = dynamic(() => import("react-chartjs-2").then((mod) => mod.Bar), {
  ssr: false,
});
const Pie = dynamic(() => import("react-chartjs-2").then((mod) => mod.Pie), {
  ssr: false,
});

interface Summary {
  totalSpent: string;
  activeSubscriptions: number;
  nextRenewal: string;
}

interface Notification {
  id: number;
  message: string;
  type: "alert" | "warning";
}

interface Transaction {
  id: number;
  description: string;
  date: string;
  amount: string;
  status: string;
}

interface Data {
  summary: Summary;
  subscriptions: any[];
  expenses: any;
  planBreakdown: any;
  transactions: Transaction[];
  notifications: Notification[];
}

const fetchClientData = async (): Promise<Data> => {
  return await Promise.resolve({
    // Mock dos dados omitido para brevidade
  });
};

// Componente para cartões de resumo
const SummaryCard = ({
  icon: Icon,
  title,
  value,
  colorFrom,
  colorTo,
}: {
  icon: React.ComponentType;
  title: string;
  value: string | number;
  colorFrom: string;
  colorTo: string;
}) => (
  <div
    className={`bg-gradient-to-br ${colorFrom} ${colorTo} text-white shadow-lg rounded-lg p-6 flex flex-col items-center`}
  >
    <Icon className="text-4xl mb-4" />
    <h2 className="text-lg font-semibold">{title}</h2>
    <p className="text-3xl font-bold mt-2">{value}</p>
  </div>
);

// Componente para lista de notificações
const NotificationList = ({
  notifications,
}: {
  notifications: Notification[];
}) => (
  <section className="bg-white shadow-lg rounded-lg p-6 mx-28 mt-6">
    <h2 className="text-lg font-medium text-gray-800 mb-4">Avisos Importantes</h2>
    <ul className="list-disc ml-5">
      {notifications.map((notification) => (
        <li
          key={notification.id}
          className={`text-sm font-medium mb-2 ${
            notification.type === "alert" ? "text-red-600" : "text-yellow-600"
          }`}
        >
          {notification.message}
        </li>
      ))}
    </ul>
  </section>
);

const ClientDashboard = () => {
  const [data, setData] = useState<Data | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        const response = await fetchClientData();
        setData(response);
      } catch (err) {
        setError("Falha ao carregar os dados.");
      }
    };
    loadData();
  }, []);

  if (error) {
    return <div className="text-center mt-20 text-red-500">{error}</div>;
  }

  if (!data) {
    return <div className="text-center mt-20">Carregando...</div>;
  }

  return (
    <div className="flex flex-col gap-8 p-8 bg-gradient-to-b h-full w-full overflow-auto">
      <h1 className="text-2xl font-bold text-gray-800 mt-16 ml-28">
        Painel do Cliente
      </h1>

      {/* Summary Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-4 gap-8 mt-8 ml-28 mr-28">
        <SummaryCard
          icon={FiDollarSign}
          title="Total Gasto"
          value={data.summary.totalSpent}
          colorFrom="from-blue-500"
          colorTo="to-blue-700"
        />
        <SummaryCard
          icon={FiPackage}
          title="Assinaturas Ativas"
          value={data.summary.activeSubscriptions}
          colorFrom="from-green-500"
          colorTo="to-green-700"
        />
        <SummaryCard
          icon={FiCalendar}
          title="Próxima Renovação"
          value={data.summary.nextRenewal}
          colorFrom="from-purple-500"
          colorTo="to-purple-700"
        />
        <SummaryCard
          icon={FiTrendingUp}
          title="Crescimento"
          value="+15%"
          colorFrom="from-yellow-500"
          colorTo="to-yellow-700"
        />
      </section>

      {/* Notifications */}
      <NotificationList notifications={data.notifications} />

      {/* Expense Charts */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 mx-28 mt-6">
        <div className="bg-white shadow-lg rounded-lg p-6">
          <h2 className="text-lg font-medium text-gray-800 mb-4">
            Gastos Mensais
          </h2>
          <Bar data={data.expenses} />
        </div>
        <div className="bg-white shadow-lg rounded-lg p-6">
          <h2 className="text-lg font-medium text-gray-800 mb-4">
            Gastos por Plano
          </h2>
          <Pie data={data.planBreakdown} />
        </div>
      </section>

      {/* Transactions */}
      {/* Omitido por brevidade */}
    </div>
  );
};

export default ClientDashboard;
