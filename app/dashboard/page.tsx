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
import { getUser } from "@/services/AdminService";
import { profileService } from "@/services/ProfileService";

ChartJS.register(CategoryScale, LinearScale, BarElement, LineElement, PointElement, ArcElement, Title, Tooltip, Legend);

// Tipagens e mockData (como no seu código)
type DashboardData = {
  cards: {
    label: string;
    value: string;
    change: string;
    color: string;
    icon: JSX.Element;
  }[];
  charts: {
    sales: any;
    users: any;
    pie: any;
  };
  table: { id: number; name: string; amount: string; status: string }[];
};

const mockData: DashboardData = {
  cards: [
    {
      label: "Total de Vendas",
      value: "R$ 0,00",
      change: "",
      color: "from-blue-500 to-blue-700",
      icon: <FiDollarSign />,
    },
    {
      label: "Novos Usuários",
      value: "0",
      change: "",
      color: "from-green-500 to-green-700",
      icon: <FiUserPlus />,
    },
    {
      label: "Taxa de Retenção",
      value: "0%",
      change: "",
      color: "from-yellow-500 to-yellow-700",
      icon: <FiTrendingUp />,
    },
    {
      label: "Feedbacks Recebidos",
      value: "0",
      change: "",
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
};

// Card individual
const Card = ({ label, value, change, color, icon }: DashboardData["cards"][0]) => (
  <div
    className={`bg-gradient-to-br ${color} text-white shadow-lg rounded-lg p-6 flex flex-col items-start transition-transform duration-300 hover:scale-105 hover:shadow-2xl`}
  >
    <div className="text-3xl bg-opacity-50 rounded-full mb-4 shadow-lg">{icon}</div>
    <h2 className="text-sm font-medium">{label}</h2>
    <p className="text-4xl font-bold mt-2">{value}</p>
    <span className="text-sm text-green-300 mt-1">{change}</span>
  </div>
);

const DashboardPage = () => {
  // Iniciamos data com mockData (pode iniciar com null se quiser)
  const [data, setData] = useState<DashboardData>(mockData);
  const [isMobile, setIsMobile] = useState(false);
  const { isAuthenticated } = useAuth();
  const user = getUser();

  useEffect(() => {
    const fetchUsers = async () => {
      const users = await profileService.getUsers();
      const userCount = users.length;

      // Exemplo: atualizamos o card "Novos Usuários" e
      // ajustamos a série de dados do "charts.users" para refletir userCount
      setData((prev) => {
        // Ajusta o card "Novos Usuários"
        const updatedCards = prev.cards.map((card) => {
          if (card.label === "Novos Usuários") {
            return {
              ...card,
              value: String(userCount),
            };
          }
          return card;
        });

        // Opcional: se quiser colocar userCount no final do array data de "Usuários Ativos"
        // ou substituir completamente.
        const updatedCharts = {
          ...prev.charts,
          users: {
            ...prev.charts.users,
            datasets: prev.charts.users.datasets.map((ds: any) => ({
              ...ds,
              data: ds.data.map(() => userCount),
            })),
          },
        };

        return {
          ...prev,
          cards: updatedCards,
          charts: updatedCharts,
        };
      });
    };

    fetchUsers();
  }, []);

  const router = useRouter();

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/login");
    } else {
      setData(mockData);
    }
  }, [isAuthenticated, router]);

  if (!isAuthenticated) return <div className="text-center mt-20">Verificando autenticação...</div>;
  if (!data) return <div className="text-center mt-20">Carregando...</div>;
  if (document.readyState !== "complete") {
    return <div className="text-center mt-20">Carregando...</div>;
  }

  return (
    <div
      className={`flex flex-col gap-8 p-8 h-full w-full overflow-auto ${
        isMobile ? "items-center justify-center text-center" : "pl-24 pr-8"
      }`}
    >
      <section className={`grid gap-8 ${isMobile ? "grid-cols-1 w-full" : "grid-cols-4"} mt-12`}>
        {data.cards.map((card, index) => (
          <Card key={index} {...card} />
        ))}
      </section>
      {/* <section className={`grid gap-8 ${isMobile ? "grid-cols-1 w-full" : "grid-cols-3"} mt-12`}>
        <div className="bg-white shadow-lg rounded-lg p-6 h-80 w-full">
          <Bar data={data.charts.sales} />
        </div>
        <div className="bg-white shadow-lg rounded-lg p-6 h-80 w-full">
          <Line data={data.charts.users} />
        </div>
        <div className="bg-white shadow-lg rounded-lg p-6 h-80 w-full flex items-center justify-center">
          <Pie data={data.charts.pie} />
        </div>
      </section> */}
    </div>
  );
};

export default DashboardPage;
