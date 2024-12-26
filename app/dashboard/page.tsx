"use client";

import { Bar, Line, Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { FiDollarSign, FiUserPlus, FiTrendingUp, FiMessageCircle } from "react-icons/fi";
import { useEffect, useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthProvider";

ChartJS.register(CategoryScale, LinearScale, BarElement, LineElement, PointElement, ArcElement, Title, Tooltip, Legend);

interface Card {
  label: string;
  value: string;
  change: string;
  color: string;
  icon: JSX.Element;
}

interface ChartData {
  labels: string[];
  datasets: {
    label: string;
    data: number[];
    backgroundColor: string | string[];
    borderColor: string | string[];
    borderWidth: number;
  }[];
}

interface TableData {
  id: number;
  name: string;
  amount: string;
  status: string;
}

interface DashboardData {
  cards: Card[];
  charts: {
    sales: ChartData;
    users: ChartData;
    pie: ChartData;
  };
  table: TableData[];
}

const DashboardContent = () => {
  const [data, setData] = useState<DashboardData | null>(null);
  const { isAuthenticated } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/login");
    }
  }, [isAuthenticated, router]);

  const fetchData = async () => {
    try {
      const response = await Promise.resolve({
        cards: [
          {
            label: "Total de Vendas",
            value: "$50,000",
            change: "+10%",
            color: "from-blue-500 to-blue-700",
            icon: <FiDollarSign />,
          },
          {
            label: "Novos Usuários",
            value: "1,200",
            change: "+5%",
            color: "from-green-500 to-green-700",
            icon: <FiUserPlus />,
          },
          {
            label: "Taxa de Retenção",
            value: "85%",
            change: "-2%",
            color: "from-yellow-500 to-yellow-700",
            icon: <FiTrendingUp />,
          },
          {
            label: "Feedbacks Recebidos",
            value: "320",
            change: "+20%",
            color: "from-purple-500 to-purple-700",
            icon: <FiMessageCircle />,
          },
        ],
        charts: {
          sales: {
            labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
            datasets: [
              {
                label: "Vendas",
                data: [5000, 10000, 7500, 12000, 9000, 15000],
                backgroundColor: "rgba(59, 130, 246, 0.5)",
                borderColor: "rgba(59, 130, 246, 1)",
                borderWidth: 1,
              },
            ],
          },
          users: {
            labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
            datasets: [
              {
                label: "Usuários Ativos",
                data: [200, 300, 400, 500, 600, 800],
                backgroundColor: "rgba(34, 197, 94, 0.5)",
                borderColor: "rgba(34, 197, 94, 1)",
                borderWidth: 1,
              },
            ],
          },
          pie: {
            labels: ["Produto A", "Produto B", "Produto C"],
            datasets: [
              {
                label: "Vendas por Produto",
                data: [30, 50, 20],
                backgroundColor: ["#3b82f6", "#10b981", "#f59e0b"],
                borderColor: ["#ffffff"],
                borderWidth: 2,
              },
            ],
          },
        },
        table: [
          { id: 1, name: "Transação 1", amount: "$200", status: "Concluído" },
          { id: 2, name: "Transação 2", amount: "$150", status: "Pendente" },
          { id: 3, name: "Transação 3", amount: "$400", status: "Concluído" },
          { id: 4, name: "Transação 4", amount: "$100", status: "Cancelado" },
        ],
      });
      setData(response);
    } catch (error) {
      console.error("Erro ao buscar dados:", error);
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      fetchData();
    }
  }, [isAuthenticated]);

  const cardComponents = useMemo(() => {
    return data?.cards.map((card, index) => (
      <div
        key={index}
        className={`bg-gradient-to-br ${card.color} text-white shadow-lg rounded-lg p-6 flex flex-col items-start transition-transform duration-300 hover:scale-105 hover:shadow-2xl`}
      >
        <div className="text-3xl p-4 bg-opacity-50 rounded-full mb-4 shadow-lg" role="img" aria-label={card.label}>
          {card.icon}
        </div>
        <h2 className="text-sm font-medium">{card.label}</h2>
        <p className="text-4xl font-bold mt-2">{card.value}</p>
        <span className="text-sm text-green-300 mt-1">{card.change}</span>
      </div>
    ));
  }, [data?.cards]);

  if (!isAuthenticated) {
    return <div className="text-center mt-20">Verificando autenticação...</div>;
  }

  if (!data) {
    return <div className="text-center mt-20">Carregando...</div>;
  }

  return (
    <div className="flex flex-col gap-8 p-8 bg-gradient-to-b h-full w-full overflow-auto">
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-20 ml-20">
        {cardComponents}
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-12 ml-20">
        <div className="bg-white shadow-lg rounded-lg p-6 h-80 transition-transform duration-300 hover:scale-105 hover:shadow-2xl">
          <h2 className="text-lg font-medium text-gray-800 mb-4 text-center">Gráfico de Vendas</h2>
          <div className="flex-grow">
            <Bar data={data.charts.sales} />
          </div>
        </div>
        <div className="bg-white shadow-lg rounded-lg p-6 h-80 transition-transform duration-300 hover:scale-105 hover:shadow-2xl">
          <h2 className="text-lg font-medium text-gray-800 mb-4 text-center">Gráfico de Usuários</h2>
          <div className="flex-grow">
            <Line data={data.charts.users} />
          </div>
        </div>
        <div className="bg-white shadow-lg rounded-lg p-6 h-80 transition-transform duration-300 hover:scale-105 hover:shadow-2xl">
          <h2 className="text-lg font-medium text-gray-800 mb-4 text-center">Vendas por Produto</h2>
          <div className="w-60 h-60 mx-auto">
            <Pie data={data.charts.pie} />
          </div>
        </div>
      </section>

      <section className="bg-white shadow-lg rounded-lg p-6 mt-12 ml-20">
        <h2 className="text-lg font-medium text-gray-800 mb-4">Transações Recentes</h2>
        <table className="w-full table-auto">
          <thead>
            <tr className="bg-gray-100">
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-600">ID</th>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-600">Nome</th>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-600">Valor</th>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-600">Status</th>
            </tr>
          </thead>
          <tbody>
            {data.table.map((row) => (
              <tr key={row.id} className="border-t">
                <td className="px-4 py-2 text-sm">{row.id}</td>
                <td className="px-4 py-2 text-sm">{row.name}</td>
                <td className="px-4 py-2 text-sm">{row.amount}</td>
                <td className="px-4 py-2 text-sm">{row.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
};

export default DashboardContent;
