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

const DashboardPage = () => {
  const [data, setData] = useState(null);
  const [isMobile, setIsMobile] = useState(false);
  const { isAuthenticated } = useAuth();
  const router = useRouter();

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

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
    <div
      className={`flex flex-col gap-8 p-8 h-full w-full overflow-auto ${
        isMobile ? "items-center justify-center text-center" : "pl-24 pr-8"
      }`}
    >
      <section className={`grid gap-8 ${isMobile ? "grid-cols-1 w-full" : "grid-cols-4"} mt-12`}>
        {cardComponents}
      </section>

      <section className={`grid gap-8 ${isMobile ? "grid-cols-1 w-full" : "grid-cols-3"} mt-12`}>
        {/* Gráficos */}
        <div className="bg-white shadow-lg rounded-lg p-6 h-80 w-full">
          <Bar data={data.charts.sales} />
        </div>
        <div className="bg-white shadow-lg rounded-lg p-6 h-80 w-full">
          <Line data={data.charts.users} />
        </div>
        <div className="bg-white shadow-lg rounded-lg p-6 h-80 w-full flex items-center justify-center">
          <Pie data={data.charts.pie} />
        </div>
      </section>
    </div>
  );
};

export default DashboardPage;
