"use client";

import React, { useEffect, useState } from "react";
import { FaFileInvoiceDollar, FaCheckCircle, FaArrowLeft, FaArrowRight } from "react-icons/fa";

interface PaymentHistory {
  id: number;
  date: string;
  amount: number;
  status: "paid" | "pending";
}

interface DeliveredProject {
  id: number;
  title: string;
  deliveredAt: string;
  hoursUsed: number;
  documentUrl: string;
}

const PAYMENTS_PER_PAGE = 3;
const PROJECTS_PER_PAGE = 3;

const fakePaymentHistory: PaymentHistory[] = [
  { id: 1, date: "2023-06-01", amount: 3000, status: "paid" },
  { id: 2, date: "2023-07-01", amount: 3000, status: "paid" },
  { id: 3, date: "2023-08-01", amount: 3000, status: "paid" },
  { id: 4, date: "2023-09-01", amount: 3000, status: "paid" },
  { id: 5, date: "2023-10-01", amount: 3000, status: "paid" },
];

const fakeDeliveredProjects: DeliveredProject[] = [
  { id: 1, title: "Suporte Mensal", deliveredAt: "2023-06-15", hoursUsed: 40, documentUrl: "https://example.com/projeto1.pdf" },
  { id: 2, title: "Consultoria Estratégica", deliveredAt: "2023-07-15", hoursUsed: 40, documentUrl: "https://example.com/projeto2.pdf" },
  { id: 3, title: "Automação de Processos", deliveredAt: "2023-08-15", hoursUsed: 40, documentUrl: "https://example.com/projeto3.pdf" },
  { id: 4, title: "Otimização de Sistemas", deliveredAt: "2023-09-15", hoursUsed: 40, documentUrl: "https://example.com/projeto4.pdf" },
  { id: 5, title: "Análise de Dados", deliveredAt: "2023-10-15", hoursUsed: 40, documentUrl: "https://example.com/projeto5.pdf" },
];

const HistoricoAssinaturas: React.FC = () => {
  const [loading, setLoading] = useState<boolean>(true);
  const [payments, setPayments] = useState<PaymentHistory[]>([]);
  const [projects, setProjects] = useState<DeliveredProject[]>([]);
  const [currentPaymentPage, setCurrentPaymentPage] = useState<number>(1);
  const [currentProjectPage, setCurrentProjectPage] = useState<number>(1);

  // Garantir que o acesso ao DOM seja feito apenas no cliente
  useEffect(() => {
    if (typeof window !== "undefined") {
      setTimeout(() => {
        setPayments(fakePaymentHistory);
        setProjects(fakeDeliveredProjects);
        setLoading(false);
      }, 1000);
    }
  }, []);

  const handleDownloadInvoice = (paymentId: number) => {
    alert(`Baixando Nota Fiscal do pagamento ${paymentId}...`);
  };

  const totalPaymentPages = Math.ceil(payments.length / PAYMENTS_PER_PAGE);
  const paginatedPayments = payments.slice(
    (currentPaymentPage - 1) * PAYMENTS_PER_PAGE,
    currentPaymentPage * PAYMENTS_PER_PAGE
  );

  const totalProjectPages = Math.ceil(projects.length / PROJECTS_PER_PAGE);
  const paginatedProjects = projects.slice(
    (currentProjectPage - 1) * PROJECTS_PER_PAGE,
    currentProjectPage * PROJECTS_PER_PAGE
  );

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-white relative z-20">
        <p className="text-3xl">Carregando histórico...</p>
      </div>
    );
  }

  return (
    <div className="relative z-20 py-16 px-6 lg:px-12">
      <div className="max-w-4xl mx-auto">
        <header className="text-center mb-12">
          <h1 className="text-5xl font-extrabold text-white mb-4 drop-shadow-lg">
            Histórico de Assinaturas
          </h1>
          <p className="text-xl text-gray-200">
            Confira seus pagamentos mensais e os projetos entregues.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Seção de Pagamentos */}
          <div className="p-8 rounded-2xl shadow-xl bg-gradient-to-r from-indigo-500 to-indigo-700">
            <div className="flex items-center mb-6">
              <FaFileInvoiceDollar className="text-5xl text-white mr-4" />
              <h2 className="text-3xl font-bold text-white">Pagamentos</h2>
            </div>
            <ul className="space-y-4">
              {paginatedPayments.map((payment) => (
                <li
                  key={payment.id}
                  className="flex justify-between items-center border-b border-white border-opacity-70 pb-2"
                >
                  <div>
                    <p className="text-2xl font-semibold text-white">
                      {new Date(payment.date).toLocaleDateString()}
                    </p>
                    <p className="text-xl text-gray-100">
                      {payment.status === "paid" ? "Pago" : "Pendente"}
                    </p>
                  </div>
                  <div className="flex items-center space-x-3">
                    <p className="text-2xl font-bold text-white">
                      {payment.amount.toLocaleString("pt-BR", {
                        style: "currency",
                        currency: "BRL",
                      })}
                    </p>
                    <button
                      onClick={() => handleDownloadInvoice(payment.id)}
                      title="Baixar Nota Fiscal"
                      className="w-10 h-10 flex items-center justify-center rounded-full bg-white hover:bg-white/90 transition"
                    >
                      <FaFileInvoiceDollar className="text-xl text-indigo-700" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
            {totalPaymentPages > 1 && (
              <div className="mt-4 flex items-center justify-center space-x-4">
                <button
                  onClick={() => setCurrentPaymentPage(currentPaymentPage - 1)}
                  disabled={currentPaymentPage === 1}
                  className="p-2 rounded-full bg-white bg-opacity-40 hover:bg-opacity-50 transition disabled:opacity-40"
                  title="Anterior"
                >
                  <FaArrowLeft className="text-white text-lg" />
                </button>
                <span className="text-xl text-white">
                  {currentPaymentPage} de {totalPaymentPages}
                </span>
                <button
                  onClick={() => setCurrentPaymentPage(currentPaymentPage + 1)}
                  disabled={currentPaymentPage === totalPaymentPages}
                  className="p-2 rounded-full bg-white bg-opacity-40 hover:bg-opacity-50 transition disabled:opacity-40"
                  title="Próxima"
                >
                  <FaArrowRight className="text-white text-lg" />
                </button>
              </div>
            )}
          </div>

          {/* Seção de Projetos */}
          <div className="p-8 rounded-2xl shadow-xl bg-gradient-to-r from-sky-500 to-blue-600">
            <div className="flex items-center mb-6">
              <FaCheckCircle className="text-5xl text-white mr-4" />
              <h2 className="text-3xl font-bold text-white">Projetos</h2>
            </div>
            <ul className="space-y-4">
              {paginatedProjects.map((project) => (
                <li key={project.id} className="border-b border-white border-opacity-70 pb-2">
                  <p className="text-2xl font-semibold text-white">{project.title}</p>
                  <p className="text-xl text-gray-100">
                    {new Date(project.deliveredAt).toLocaleDateString()}
                  </p>
                  <p className="text-xl text-gray-100">Horas: {project.hoursUsed}</p>
                  <a
                    href={project.documentUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block mt-1 text-xl text-yellow-400 underline hover:text-yellow-300 transition"
                  >
                    Ver Documento
                  </a>
                </li>
              ))}
            </ul>
            {totalProjectPages > 1 && (
              <div className="mt-4 flex items-center justify-center space-x-4">
                <button
                  onClick={() => setCurrentProjectPage(currentProjectPage - 1)}
                  disabled={currentProjectPage === 1}
                  className="p-2 rounded-full bg-white bg-opacity-40 hover:bg-opacity-50 transition disabled:opacity-40"
                  title="Anterior"
                >
                  <FaArrowLeft className="text-white text-lg" />
                </button>
                <span className="text-xl text-white">
                  {currentProjectPage} de {totalProjectPages}
                </span>
                <button
                  onClick={() => setCurrentProjectPage(currentProjectPage + 1)}
                  disabled={currentProjectPage === totalProjectPages}
                  className="p-2 rounded-full bg-white bg-opacity-40 hover:bg-opacity-50 transition disabled:opacity-40"
                  title="Próxima"
                >
                  <FaArrowRight className="text-white text-lg" />
                </button>
              </div>
            )}
          </div>
        </div>

        <footer className="mt-8 text-center">
          <div className="mx-auto my-4 w-1/2 h-1 rounded-full bg-gradient-to-r from-sky-500 to-blue-600"></div>
          <p className="text-xl text-gray-100">
            Acompanhe seu progresso e celebre cada conquista.
          </p>
        </footer>
      </div>
    </div>
  );
};

export default HistoricoAssinaturas;
