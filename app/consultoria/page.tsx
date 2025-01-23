"use client";

import React, { useState } from "react";
import { FaDraftingCompass, FaDatabase, FaCogs, FaBalanceScale,FaProjectDiagram, FaPencilRuler, FaConnectdevelop, FaServer } from "react-icons/fa";
import { useNotification } from "@/contexts/NotificationContext";
import { useAuth } from "@/contexts/AuthProvider";
import { consultancyService, getUser } from "@/services/AdminService";
import LoginFormModal from "@/components/modals/LoginFormModal";
import { useRouter } from "next/navigation";

// Serviços oferecidos
const services = [
  {
    title: "Gerenciamento Total de TI",
    description:
      "Terceirize a gestão completa do seu setor de TI. Cuidamos do planejamento estratégico, lideramos seu time interno e otimizamos processos, garantindo inovação, eficiência e resultados mensuráveis.",
    icon: <FaProjectDiagram className="text-white text-4xl" />,
  },
  {
    title: "Arquitetura de Software Avançada",
    description:
      "Desenvolvemos arquiteturas robustas e escaláveis, preparadas para o crescimento do seu negócio e alinhadas às melhores práticas do mercado.",
    icon: <FaDraftingCompass className="text-white text-4xl" />,
  },
  {
    title: "Desenvolvimento Sob Medida",
    description:
      "Criamos soluções personalizadas para atender às suas demandas específicas, com foco em alta performance, segurança e inovação.",
    icon: <FaCogs className="text-white text-4xl" />,
  },
  {
    title: "Otimização de Sistemas",
    description:
      "Identifique e elimine gargalos, reduza custos operacionais e melhore a experiência do usuário com sistemas otimizados e mais eficientes.",
    icon: <FaDatabase className="text-white text-4xl" />,
  },
  {
    title: "Compliance e LGPD",
    description:
      "Garanta conformidade total com a legislação vigente, protegendo sua empresa e dados sensíveis com uma abordagem técnica e jurídica completa.",
    icon: <FaBalanceScale className="text-white text-4xl" />,
  },
  {
    title: "Integração e Automação com APIs",
    description:
      "Conecte seus sistemas de forma inteligente e automatize processos para reduzir erros e aumentar a produtividade.",
    icon: <FaConnectdevelop className="text-white text-4xl" />,
  }
];



const ConsultingPage = () => {
  const { showNotification } = useNotification();
  const { isAuthenticated } = useAuth();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const router = useRouter();

  // Dados do formulário
  const [formData, setFormData] = useState({
    consultancyType: services[0]?.title || "",
    message: "",
    budget: "",
    timeline: "",
  });

  const handleStepChange = (nextStep: 1 | 2 | 3) => setStep(nextStep);

  const handleServiceClick = (serviceTitle: string) => {
    if (!isAuthenticated) {
      setIsLoginModalOpen(true);
      return;
    }
    setFormData((prev) => ({ ...prev, consultancyType: serviceTitle }));
    handleStepChange(2);
  };

  const handleLoginSuccess = () => {
    setIsLoginModalOpen(false);
    handleStepChange(2);
  };

  const formatCurrency = (value: string) => {
    const numericValue = parseFloat(value.replace(/[^\d]/g, "")) / 100;
    return isNaN(numericValue)
      ? ""
      : `R$ ${numericValue.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}`;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "budget" ? formatCurrency(value) : value,
    }));
  };

  const handleContactSubmit = async () => {
    if (!formData.message || !formData.budget || !formData.timeline) {
      showNotification("Por favor, preencha todos os campos!", "error");
      return;
    }

    const user = getUser();
    if (!user) {
      showNotification("Usuário não autenticado. Faça login novamente.", "error");
      return;
    }

    const description = `
      Tipo de Consultoria: ${formData.consultancyType}
      Mensagem: ${formData.message}
      Orçamento Mensal: ${formData.budget}
      Prazo Esperado: ${formData.timeline}
    `.trim();

    try {
      await consultancyService.createConsultancy({
        name: user.name,
        email: user.email,
        message: description,
        type: formData.consultancyType,
      });

      showNotification("Consultoria enviada com sucesso!", "success");
      handleStepChange(3);
    } catch (error: any) {
      showNotification(error.message || "Erro ao enviar a consultoria.", "error");
    }
  };

  return (
    <>
      <section
        className="relative z-20 flex flex-col items-center gap-6 px-4 sm:px-6 lg:px-12 text-white min-h-screen"
        style={{ paddingTop: "calc(4rem + 24px)" }} // Ajusta o espaçamento superior dinamicamente
      >
        <div className="text-center">
          <h1 className="text-3xl font-bold mb-4">Nossos Serviços de Consultoria</h1>
          <p className="text-sm text-gray-300 max-w-2xl mx-auto">
            Soluções feitas para atender às suas necessidades.
          </p>
        </div>

        {/* Barra de Progresso */}
        <div className="w-full max-w-lg flex items-center gap-2 mt-6">
          {[1, 2, 3].map((stepNumber) => (
            <div
              key={stepNumber}
              className={`flex-1 h-2 rounded-full ${
                step >= stepNumber ? "bg-purple-600" : "bg-gray-500"
              }`}
            />
          ))}
        </div>

        {/* Seleção de Serviços */}
        {step === 1 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full max-w-4xl">
            {services.map((service, index) => (
              <div
                key={index}
                className="flex flex-col items-center text-center bg-gray-800 p-6 rounded-lg shadow-lg hover:scale-105 transition-transform"
              >
                <div className="bg-purple-500 p-4 rounded-full shadow-lg">{service.icon}</div>
                <h3 className="text-lg font-semibold text-white mt-4">{service.title}</h3>
                <p className="text-sm text-gray-300 mt-2">{service.description}</p>
                <button
                  onClick={() => handleServiceClick(service.title)}
                  className="mt-4 px-6 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-500"
                >
         Iniciar Consultoria
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Formulário de Contato */}
        {step === 2 && (
          <div className="w-full max-w-lg bg-gray-800 p-6 rounded-lg shadow-lg">
            <h2 className="text-2xl font-bold text-center mb-4">Fale Conosco</h2>
            <form className="flex flex-col gap-4">
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                placeholder="Descreva o que você precisa"
                className="p-3 bg-gray-700 rounded-md text-gray-200 focus:ring-purple-500 focus:border-purple-500"
                rows={4}
              />
              <input
                id="budget"
                type="text"
                name="budget"
                value={formData.budget}
                onChange={handleInputChange}
                placeholder="Orçamento mensal (Ex.: R$ 1.500,00)"
                className="p-3 bg-gray-700 rounded-md text-gray-200 focus:ring-purple-500 focus:border-purple-500"
              />
              <input
                id="timeline"
                type="text"
                name="timeline"
                value={formData.timeline}
                onChange={handleInputChange}
                placeholder="Prazo esperado (Ex.: 3 meses)"
                className="p-3 bg-gray-700 rounded-md text-gray-200 focus:ring-purple-500 focus:border-purple-500"
              />
              <div className="flex justify-between">
                <button
                  type="button"
                  onClick={() => handleStepChange(1)}
                  className="px-6 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-500"
                >
                  Voltar
                </button>
                <button
                  type="button"
                  onClick={handleContactSubmit}
                  className="px-6 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-500"
                >
                  Enviar
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Confirmação */}
        {step === 3 && (
          <div className="w-full max-w-lg bg-gray-800 p-6 rounded-lg text-center">
            <h2 className="text-2xl font-bold mb-4">Mensagem Enviada</h2>
            <p className="text-lg text-gray-300">
              Obrigado! Entraremos em contato em breve.
            </p>
            <button
              onClick={() => router.push("/consultorias")}
              className="mt-6 px-6 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-500"
            >
              Voltar
            </button>
          </div>
        )}
      </section>

      {isLoginModalOpen && (
        <LoginFormModal
          onClose={() => setIsLoginModalOpen(false)}
          onLoginSuccess={handleLoginSuccess}
        />
      )}
    </>
  );
};

export default ConsultingPage;
