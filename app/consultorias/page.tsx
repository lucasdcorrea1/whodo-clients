"use client";

import React, { useEffect, useState } from "react";
import { useNotification } from "@/contexts/NotificationContext";
import { useRouter } from "next/navigation";
import { Consultancy } from "@/types/Consultancy";
import {
  FaDraftingCompass,
  FaDatabase,
  FaCogs,
  FaBalanceScale,
  FaProjectDiagram,
  FaConnectdevelop,
  FaFileInvoiceDollar,
  FaFileContract,
  FaCreditCard,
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

const fakeConsultancies: Consultancy[] = [
  {
    id: 1,
    message:
      "Tipo de Consultoria: Inovação Digital\nMensagem: Gostaria de implementar um sistema de gestão\nOrçamento: R$5000\nPrazo Esperado: 60 dias",
    createdAt: "2023-07-01T10:00:00Z",
    viewed: false,
    name: "Empresa Alpha",
    email: "contato@alpha.com",
    subscription: {
      signedAt: "2023-07-01T11:00:00Z",
      hours: 40,
      planId: "growth",
    },
  },
  {
    id: 2,
    message:
      "Tipo de Consultoria: Automação de Processos\nMensagem: Interesse em automatizar processos internos\nOrçamento: R$8000\nPrazo Esperado: 90 dias",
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
      "Tipo de Consultoria: Consultoria Estratégica\nMensagem: Preciso de uma análise de mercado detalhada\nOrçamento: R$10000\nPrazo Esperado: 45 dias",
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
      "Tipo de Consultoria: Transformação Digital\nMensagem: Quero migrar para soluções cloud\nOrçamento: R$15000\nPrazo Esperado: 30 dias",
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
  {
    id: 5,
    message:
      "Tipo de Consultoria: Otimização de Sistemas\nMensagem: Busco melhorar a performance do meu ERP\nOrçamento: R$7000\nPrazo Esperado: 50 dias",
    createdAt: "2023-07-05T11:00:00Z",
    viewed: false,
    name: "Empresa Epsilon",
    email: "contato@epsilon.com",
    subscription: {
      signedAt: "2023-07-05T11:05:00Z",
      hours: 40,
      planId: "growth",
    },
  },
  {
    id: 6,
    message:
      "Tipo de Consultoria: Inovação Digital\nMensagem: Quero implementar novas tecnologias no meu negócio\nOrçamento: R$6000\nPrazo Esperado: 70 dias",
    createdAt: "2023-07-06T08:45:00Z",
    viewed: false,
    name: "Empresa Zeta",
    email: "contato@zeta.com",
    subscription: {
      signedAt: "2023-07-06T09:30:00Z",
      hours: 40,
      planId: "growth",
    },
  },
  {
    id: 7,
    message:
      "Tipo de Consultoria: Segurança da Informação\nMensagem: Preciso de uma auditoria de segurança\nOrçamento: R$9000\nPrazo Esperado: 40 dias",
    createdAt: "2023-07-07T13:00:00Z",
    viewed: true,
    name: "Empresa Eta",
    email: "contato@eta.com",
    subscription: {
      signedAt: "2023-07-07T13:30:00Z",
      hours: 100,
      planId: "premium",
    },
  },
  {
    id: 8,
    message:
      "Tipo de Consultoria: Business Intelligence\nMensagem: Quero implementar dashboards interativos\nOrçamento: R$11000\nPrazo Esperado: 55 dias",
    createdAt: "2023-07-08T16:20:00Z",
    viewed: false,
    name: "Empresa Theta",
    email: "contato@theta.com",
    subscription: {
      signedAt: "2023-07-08T16:25:00Z",
      hours: 40,
      planId: "growth",
    },
  },
  {
    id: 9,
    message:
      "Tipo de Consultoria: Análise de Dados\nMensagem: Preciso de insights para melhorar as vendas\nOrçamento: R$12000\nPrazo Esperado: 65 dias",
    createdAt: "2023-07-09T10:50:00Z",
    viewed: true,
    name: "Empresa Iota",
    email: "contato@iota.com",
    subscription: {
      signedAt: "2023-07-09T11:15:00Z",
      hours: 200,
      planId: "enterprise",
    },
  },
  {
    id: 10,
    message:
      "Tipo de Consultoria: Desenvolvimento Mobile\nMensagem: Preciso de um aplicativo para iOS e Android\nOrçamento: R$13000\nPrazo Esperado: 80 dias",
    createdAt: "2023-07-10T09:00:00Z",
    viewed: false,
    name: "Empresa Kappa",
    email: "contato@kappa.com",
    subscription: {
      signedAt: "2023-07-10T09:05:00Z",
      hours: 40,
      planId: "growth",
    },
  },
];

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
      consultancyType:
        lines[0]?.replace("Tipo de Consultoria:", "").trim() || "Não informado",
      userMessage: lines[1]?.replace("Mensagem:", "").trim() || "Não informado",
      budget: lines[2]?.replace("Orçamento:", "").trim() || "Não informado",
      timeline: lines[3]?.replace("Prazo Esperado:", "").trim() || "Não informado",
    };
  };

  const formatMoney = (value: number) =>
    value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

  const getPaymentStatus = (consultancy: Consultancy): "pago" => "pago";

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-white">
        <p>Carregando consultorias...</p>
      </div>
    );
  }

  return (
    <>
      <section className="relative z-20 pt-24 px-4 sm:px-6 lg:px-12 min-h-screen">
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white">
            Suas Consultorias
          </h1>
          <p className="mt-4 text-lg text-gray-300 max-w-2xl mx-auto">
            Confira suas solicitações e os detalhes da assinatura.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {consultancies.map((consultancy) => {
            const { consultancyType, userMessage, budget, timeline } = parseMessage(
              consultancy.message
            );
            const cardBackground = consultancy.subscription.planId
              ? subscriptionColors[consultancy.subscription.planId]
              : "bg-gradient-to-br from-green-800 to-green-900";
            const textColor = "text-white";
            const paymentStatus = getPaymentStatus(consultancy);
            const statusColor = "bg-green-500";

            return (
              <div
                key={consultancy.id}
                className={`flex flex-col ${cardBackground} p-6 rounded-3xl shadow-xl transition-all duration-300 border border-gray-700 hover:scale-105 hover:shadow-2xl`}
              >
                <h3 className={`text-2xl font-bold mb-3 ${textColor} text-center`}>
                  {consultancyType}
                </h3>
                <div className={`flex-1 ${textColor} text-sm space-y-1`}>
                  <p>
                    <span className="font-semibold">Mensagem:</span> {userMessage}
                  </p>
                  <p>
                    <span className="font-semibold">Orçamento:</span> {budget}
                  </p>
                  <p>
                    <span className="font-semibold">Prazo:</span> {timeline}
                  </p>
                </div>
                <div className="mt-3 text-xs text-gray-200">
                  <p>
                    <strong>Enviado em:</strong> {new Date(consultancy.createdAt).toLocaleDateString()}
                  </p>
                  <p className="flex items-center">
                    <strong className="mr-1">Status:</strong>
                    <span className={`inline-block w-2 h-2 rounded-full mr-1 ${statusColor}`}></span>
                    <span className="capitalize">{paymentStatus}</span>
                  </p>
                </div>
                <div className="mt-4">
                  <div className="text-xs text-gray-200">
                    <p>
                      <span className="font-semibold">Assinatura:</span>{" "}
                      {new Date(consultancy.subscription.signedAt).toLocaleString()}
                    </p>
                    <p>
                      <span className="font-semibold">Horas:</span> {consultancy.subscription.hours}
                    </p>
                    {consultancy.subscription.planId && (
                      <>
                        <p>
                          <span className="font-semibold">Desconto:</span> {discountMapping[consultancy.subscription.planId].toFixed(2)}%
                        </p>
                        <p>
                          <span className="font-semibold">Valor/hora:</span> {formatMoney(75)}
                        </p>
                      </>
                    )}
                  </div>
                  {/* Botões de ação */}
                  <div className="mt-4 flex items-center justify-between space-x-3">
                    {/* Botão de Nota Fiscal */}
                    <div className="relative group">
                      <button
                        className="w-9 h-9 flex items-center justify-center bg-white bg-opacity-20 hover:bg-opacity-30 rounded-full text-white transition duration-300"
                        onClick={() => {
                          showNotification("Baixando Nota Fiscal...", "info");
                          router.push("/plan/checkout");
                        }}
                      >
                        <FaFileInvoiceDollar className="text-base" />
                      </button>
                      <span className="absolute bottom-full mb-1 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black text-white text-[10px] rounded px-2 py-1">
                        Nota Fiscal
                      </span>
                    </div>
                    {/* Botão de Contrato */}
                    <div className="relative group">
                      <button
                        className="w-9 h-9 flex items-center justify-center bg-white bg-opacity-20 hover:bg-opacity-30 rounded-full text-white transition duration-300"
                        onClick={() => {
                          showNotification("Baixando Contrato...", "info");
                          router.push("/plan/checkout");
                        }}
                      >
                        <FaFileContract className="text-base" />
                      </button>
                      <span className="absolute bottom-full mb-1 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black text-white text-[10px] rounded px-2 py-1">
                        Contrato
                      </span>
                    </div>
                    {/* Botão de Pagamento */}
                    <div className="relative group flex-1">
                      <button
                        className="w-full flex items-center justify-center gap-2 py-3 bg-gradient-to-r from-indigo-600 to-indigo-800 hover:from-indigo-700 hover:to-indigo-900 rounded-full text-white text-sm font-bold shadow-lg transform hover:scale-105 transition duration-300"
                        onClick={() => {
                          showNotification("Redirecionando para o pagamento...", "info");
                          router.push("/plan/checkout");
                        }}
                      >
                        <FaCreditCard className="text-base" />
                        <span>Pagar Agora</span>
                      </button>
                      <span className="absolute bottom-full mb-1 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black text-white text-[10px] rounded px-2 py-1">
                        Pagar Agora
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
      {/* Footer com barra fina e elegante */}
      <footer className="w-full">
        <div className="mx-auto my-8 w-1/3 h-1 rounded-full bg-gradient-to-r from-purple-600 to-blue-600"></div>
      </footer>
    </>
  );
};

export default ConsultancyListPage;
