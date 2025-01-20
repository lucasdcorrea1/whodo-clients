"use client";

import React, { useEffect, useState } from "react";
import { consultancyService, getUser } from "@/services/AdminService";
import { useNotification } from "@/contexts/NotificationContext";
import { useRouter } from "next/navigation";

interface Consultancy {
  id: number;
  type: string;
  message: string;
  viewed: boolean;
  createdAt: string;
  name: string; // Adicionado
  email: string; // Adicionado
}

const ConsultancyListPage = () => {
  const [consultancies, setConsultancies] = useState<Consultancy[]>([]);
  const [loading, setLoading] = useState(true);
  const { showNotification } = useNotification();
  const router = useRouter();

  useEffect(() => {
    const fetchConsultancies = async () => {
      try {
        const user = getUser();
        if (!user) {
          showNotification("Usuário não autenticado. Faça login novamente.", "error");
          router.push("/login");
          return;
        }

        const roles = user.userRoles?.map((role: { roleName: string }) => role.roleName) || [];
        const isModerator = roles.includes("Moderator");

        const data = isModerator
          ? await consultancyService.getAllConsultancies()
          : await consultancyService.getClientConsultancies();

        if (data.length === 0 && !isModerator) {
          router.push("/consultoria");
          return;
        }

        setConsultancies(data);
      } catch (error: any) {
        showNotification(error.message || "Erro ao carregar as consultorias.", "error");
        router.push("/consultoria");
      } finally {
        setLoading(false);
      }
    };

    fetchConsultancies();
  }, [showNotification, router]);

  const handleMarkAsViewed = async (id: number) => {
    try {
      await consultancyService.updateViewedStatus(id, true);
      setConsultancies((prev) =>
        prev.map((consultancy) =>
          consultancy.id === id ? { ...consultancy, viewed: true } : consultancy
        )
      );
      showNotification("Consultoria marcada como visualizada!", "success");
    } catch (error: any) {
      showNotification(error.message || "Erro ao atualizar o status.", "error");
    }
  };

  const parseMessage = (message: string) => {
    const lines = message.split("\n").map((line) => line.trim());
    const extracted = {
      consultancyType: lines[0]?.replace("Tipo de Consultoria:", "").trim() || "Não informado",
      userMessage: lines[1]?.replace("Mensagem:", "").trim() || "Não informado",
      budget: lines[2]?.replace("Orçamento:", "").trim() || "Não informado",
      timeline: lines[3]?.replace("Prazo Esperado:", "").trim() || "Não informado",
    };
    return extracted;
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-white">
        <p>Carregando consultorias...</p>
      </div>
    );
  }

  return (
    <section className="relative z-20 flex flex-col items-center justify-center gap-6 pt-12 pb-16 px-4 sm:px-6 lg:px-12 text-white min-h-screen">
      <div className="text-center mt-4">
        <h1 className="text-3xl sm:text-4xl font-bold mb-4">
          {getUser()?.userRoles?.some((role: { roleName: string }) => role.roleName === "Moderator")
            ? "Todas as Consultorias"
            : "Suas Consultorias"}
        </h1>
        <p className="text-sm sm:text-base text-gray-300 max-w-2xl mx-auto">
          Abaixo estão as solicitações de consultoria.
        </p>
      </div>

      <div className="w-full max-w-6xl mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {consultancies.map((consultancy) => {
          const { consultancyType, userMessage, budget, timeline } = parseMessage(
            consultancy.message
          );

          return (
            <div
              key={consultancy.id}
              className="flex flex-col bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 p-6 rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-700"
            >
              <h3 className="text-lg font-bold text-purple-400 mb-3">{consultancyType}</h3>
              <div className="text-sm text-gray-300 space-y-2 mb-4">
                <p>
                  <span className="font-semibold text-gray-400">Mensagem:</span> {userMessage}
                </p>
                <p>
                  <span className="font-semibold text-gray-400">Orçamento:</span> {budget}
                </p>
                <p>
                  <span className="font-semibold text-gray-400">Prazo:</span> {timeline}
                </p>
              </div>

              {/* Mostrar nome e email do cliente para moderador */}
              {getUser()?.userRoles?.some((role: { roleName: string }) => role.roleName === "Moderator") && (
                <div className="text-sm text-gray-400 mb-4">
                  <p>
                    <strong>Cliente:</strong> {consultancy.name || "Não informado"}
                  </p>
                  <p>
                    <strong>Email:</strong> {consultancy.email || "Não informado"}
                  </p>
                </div>
              )}

              <div className="text-sm text-gray-400 mb-4">
                <p>
                  <strong>Enviado em:</strong>{" "}
                  <span className="text-gray-300">
                    {new Date(consultancy.createdAt).toLocaleDateString()}
                  </span>
                </p>
                <p>
                  <strong>Visualizado:</strong>{" "}
                  <span
                    className={`font-bold ${
                      consultancy.viewed ? "text-green-500" : "text-red-500"
                    }`}
                  >
                    {consultancy.viewed ? "Sim" : "Não"}
                  </span>
                </p>
              </div>

              {/* Botão para marcar como visualizado */}
              {getUser()?.userRoles?.some((role: { roleName: string }) => role.roleName === "Moderator") && (
                <button
                  onClick={() => handleMarkAsViewed(consultancy.id)}
                  disabled={consultancy.viewed}
                  className={`px-4 py-2 font-semibold rounded-md shadow-md transition duration-200 ${
                    consultancy.viewed
                      ? "bg-gray-600 text-gray-400 cursor-not-allowed"
                      : "bg-purple-600 hover:bg-purple-700 text-white"
                  }`}
                >
                  {consultancy.viewed ? "Já Visualizado" : "Marcar como Visualizado"}
                </button>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default ConsultancyListPage;
