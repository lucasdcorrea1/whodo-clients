"use client";

import React, { useEffect, useState } from "react";
import { useNotification } from "@/contexts/NotificationContext";
import { useRouter } from "next/navigation";
import { Consultancy } from "@/types/Consultancy";
import {
  FaFileInvoiceDollar,
  FaFileContract,
  FaCreditCard,
  FaHistory,
  FaComments,
} from "react-icons/fa";

const subscriptionColors: Record<string, string> = {
  growth: "bg-gradient-to-br from-blue-500 to-blue-700",
  premium: "bg-gradient-to-br from-purple-500 to-purple-700",
  enterprise: "bg-gradient-to-br from-gray-600 to-gray-800",
};

const discountMapping: Record<string, number> = {
  growth: ((3057.2 - 3000.0) / 3057.2) * 100,
  premium: ((7643.0 - 7500.0) / 7643.0) * 100,
  enterprise: ((15286.0 - 15000.0) / 15286.0) * 100,
};

// Dados fictícios de assinaturas recorrentes
const fakeConsultancies: Consultancy[] = [
  {
    id: 2,
    message:
      "Tipo: Assinatura Recorrente\nMensagem: Renovação mensal de horas para suporte estratégico\nOrçamento: R$7500\nPrazo: Mensal",
    createdAt: "2023-07-02T12:00:00Z",
    viewed: true,
    name: "Empresa Beta",
    email: "contato@beta.com",
    subscription: {
      signedAt: "2023-07-02T12:05:00Z",
      hours: 40,
      planId: "growth",
    },
  },
  {
    id: 3,
    message:
      "Tipo: Assinatura Recorrente\nMensagem: Renovação mensal de horas para consultoria estratégica\nOrçamento: R$7500\nPrazo: Mensal",
    createdAt: "2023-07-03T09:30:00Z",
    viewed: false,
    name: "Empresa Gamma",
    email: "contato@gamma.com",
    subscription: {
      signedAt: "2023-07-03T10:00:00Z",
      hours: 100,
      planId: "premium",
    },
  },
  {
    id: 4,
    message:
      "Tipo: Assinatura Recorrente\nMensagem: Renovação mensal de horas para transformação digital\nOrçamento: R$15000\nPrazo: Mensal",
    createdAt: "2023-07-04T14:15:00Z",
    viewed: true,
    name: "Empresa Delta",
    email: "contato@delta.com",
    subscription: {
      signedAt: "2023-07-04T15:00:00Z",
      hours: 200,
      planId: "enterprise",
    },
  },
];

const truncate = (text: string, max: number) =>
  text.length > max ? text.substring(0, max) + "…" : text;

const ConsultancyListPage: React.FC = () => {
  const [consultancies, setConsultancies] = useState<Consultancy[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const { showNotification } = useNotification();
  const router = useRouter();

  useEffect(() => {
    setTimeout(() => {
      setConsultancies(fakeConsultancies);
      setLoading(false);
    }, 1000);
  }, []);

  const parseMessage = (message: string) => {
    const lines = message.split("\n").map((line) => line.trim());
    return {
      type: lines[0]?.replace("Tipo:", "").trim() || "Não informado",
      userMessage: lines[1]?.replace("Mensagem:", "").trim() || "Não informado",
      budget: lines[2]?.replace("Orçamento:", "").trim() || "Não informado",
      timeline: lines[3]?.replace("Prazo:", "").trim() || "Não informado",
    };
  };

  const formatMoney = (value: number) =>
    value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

  // Como é recorrente, consideramos o status "ativo"
  const getPaymentStatus = (): "ativo" => "ativo";

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-white">
        <p>Carregando assinaturas...</p>
      </div>
    );
  }

  return (
    <>
      <section className="relative z-20 pt-24 px-4 sm:px-6 lg:px-12 min-h-screen">
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white">
            Suas Assinaturas
          </h1>
          <p className="mt-4 text-lg text-gray-300 max-w-2xl mx-auto">
            Acompanhe sua assinatura mensal, veja o histórico e negocie condições.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {consultancies.map((consultancy) => {
            const { type, userMessage, budget, timeline } = parseMessage(
              consultancy.message
            );
            const cardBackground = consultancy.subscription.planId
              ? subscriptionColors[consultancy.subscription.planId]
              : "bg-gradient-to-br from-green-800 to-green-900";
            const paymentStatus = getPaymentStatus();
            const statusColor = "bg-green-500";

            return (
              <div
                key={consultancy.id}
                className={`flex flex-col ${cardBackground} p-6 rounded-3xl shadow-xl transition-all duration-300 border border-gray-700 hover:scale-105 hover:shadow-2xl`}
              >
                {/* Cabeçalho do Card */}
                <h3 className="text-2xl font-bold text-white text-center mb-4">
                  {type}
                </h3>

                {/* Resumo da Assinatura */}
                <div className="flex-1 bg-white bg-opacity-10 p-4 rounded-xl mb-4">
                  <p className="text-sm text-gray-200">
                    <strong>Condição:</strong> {truncate(userMessage, 50)}
                  </p>
                  <p className="text-sm text-gray-200">
                    <strong>Valor:</strong> {budget}
                  </p>
                  <p className="text-sm text-gray-200">
                    <strong>Renovação:</strong> {timeline}
                  </p>
                </div>

                {/* Dados da Assinatura Recorrente */}
                <div className="bg-white bg-opacity-10 p-4 rounded-xl mb-4">
                  <h4 className="text-sm font-semibold text-white mb-1">
                    Assinatura Recorrente
                  </h4>
                  <p className="text-xs text-gray-200">
                    <strong>Iniciada em:</strong>{" "}
                    {new Date(consultancy.subscription.signedAt).toLocaleDateString()}
                  </p>
                  <p className="text-xs text-gray-200">
                    <strong>Horas Mensais:</strong> {consultancy.subscription.hours}
                  </p>
                  {consultancy.subscription.planId && (
                    <>
                      <p className="text-xs text-gray-200">
                        <strong>Desconto:</strong>{" "}
                        {discountMapping[consultancy.subscription.planId].toFixed(2)}%
                      </p>
                      <p className="text-xs text-gray-200">
                        <strong>Valor/hora:</strong> {formatMoney(75)}
                      </p>
                    </>
                  )}
                </div>

                {/* Informações Gerais */}
                <div className="text-xs text-gray-200 mb-4">
                  <p>
                    <strong>Enviado:</strong>{" "}
                    {new Date(consultancy.createdAt).toLocaleDateString()}
                  </p>
                  <p className="flex items-center">
                    <strong className="mr-1">Status:</strong>
                    <span className="inline-block w-2 h-2 rounded-full mr-1 bg-green-500"></span>
                    <span className="capitalize">{paymentStatus}</span>
                  </p>
                </div>

                {/* Ações */}
                <div className="mt-auto flex items-center justify-between space-x-3">
                  <button
                    className="w-9 h-9 flex items-center justify-center bg-white bg-opacity-20 hover:bg-opacity-30 rounded-full text-white transition duration-300"
                    onClick={() => {
                      showNotification("Visualizando histórico...", "info");
                      router.push("/assinaturas/historico");
                    }}
                    title="Histórico"
                  >
                    <FaHistory className="text-base" />
                  </button>
                  <button
                    className="w-9 h-9 flex items-center justify-center bg-white bg-opacity-20 hover:bg-opacity-30 rounded-full text-white transition duration-300"
                    onClick={() => {
                      showNotification("Iniciando negociação...", "info");
                      router.push("/assinaturas/negociacao");
                    }}
                    title="Negociação"
                  >
                    <FaComments className="text-base" />
                  </button>
                  <button
                    className="flex-1 flex items-center justify-center gap-2 py-3 bg-gradient-to-r from-indigo-600 to-indigo-800 hover:from-indigo-700 hover:to-indigo-900 rounded-full text-white text-sm font-bold shadow-lg transform hover:scale-105 transition duration-300"
                    onClick={() => {
                      showNotification("Redirecionando para o pagamento...", "info");
                      router.push("/plan/checkout");
                    }}
                    title="Pagar Agora"
                  >
                    <FaCreditCard className="text-base" />
                    <span>Pagar Agora</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>
      {/* Footer */}
      <footer className="w-full">
        <div className="mx-auto my-8 w-1/3 h-1 rounded-full bg-gradient-to-r from-purple-600 to-blue-600"></div>
      </footer>
    </>
  );
};

export default ConsultancyListPage;
