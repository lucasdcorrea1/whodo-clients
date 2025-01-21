"use client";

import React, { useState } from "react";
import { FaDraftingCompass, FaDatabase, FaCogs, FaBalanceScale } from "react-icons/fa";
import { useNotification } from "@/contexts/NotificationContext";
import { useAuth } from "@/contexts/AuthProvider";
import { consultancyService, getUser } from "@/services/AdminService";
import LoginFormModal from "@/components/modals/LoginFormModal";
import { useRouter } from "next/navigation";

const services = [
  {
    title: "Consultoria em Arquitetura",
    description: "Desenvolvimento orientado para arquitetura.",
    icon: (
      <div className="bg-gradient-to-r from-purple-500 to-blue-500 p-4 rounded-full shadow-lg">
        <FaDraftingCompass className="text-white text-4xl" />
      </div>
    ),
  },
  {
    title: "Desenvolvimento de Sistemas",
    description: "Personalizável, inovador e robusto.",
    icon: (
      <div className="bg-gradient-to-r from-purple-500 to-blue-500 p-4 rounded-full shadow-lg">
        <FaCogs className="text-white text-4xl" />
      </div>
    ),
  },
  {
    title: "Análise de Sistemas",
    description: "Manutenção, desenvolvimento e migração de sistemas legado.",
    icon: (
      <div className="bg-gradient-to-r from-purple-500 to-blue-500 p-4 rounded-full shadow-lg">
        <FaDatabase className="text-white text-4xl" />
      </div>
    ),
  },
  {
    title: "Consultoria Jurídica",
    description: "Soluções jurídicas personalizadas para LGPD e compliance.",
    icon: (
      <div className="bg-gradient-to-r from-purple-500 to-blue-500 p-4 rounded-full shadow-lg">
        <FaBalanceScale className="text-white text-4xl" />
      </div>
    ),
  },
];

const ConsultingPage = () => {
  const { showNotification } = useNotification();
  const { isAuthenticated } = useAuth();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const router = useRouter();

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
    if (isNaN(numericValue)) return "";
    return numericValue.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
    });
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;

    if (name === "budget") {
      setFormData((prev) => ({
        ...prev,
        budget: formatCurrency(value),
      }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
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
      Orçamento: ${formData.budget}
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
      <section className="relative z-20 flex flex-col items-center gap-6 pt-12 pb-16 px-4 sm:px-6 lg:px-12 text-white min-h-screen">
        <div className="text-center mt-4">
          <h1 className="text-3xl sm:text-4xl font-bold mb-4">
            Nossos Serviços de Consultoria
          </h1>
          <p className="text-sm sm:text-base text-gray-300 max-w-2xl mx-auto">
            Oferecemos soluções sob medida para atender às necessidades do seu negócio.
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

        {step === 1 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full max-w-4xl mb-6">
            {services.map((service, index) => (
              <div
                key={index}
                className="flex flex-col items-center text-center bg-gradient-to-br from-gray-800 to-gray-900 p-6 rounded-lg shadow-lg hover:scale-105 hover:shadow-xl transition-transform"
              >
                {service.icon}
                <h3 className="text-lg font-semibold text-white mb-2">{service.title}</h3>
                <p className="text-sm text-gray-300 mb-4">{service.description}</p>
                <button
                  onClick={() => handleServiceClick(service.title)}
                  className="px-6 py-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-medium rounded-full shadow-lg hover:scale-105 hover:bg-gradient-to-r hover:from-blue-500 hover:to-purple-500 transition-transform"
                >
                  Fale Conosco
                </button>
              </div>
            ))}
          </div>
        )}

        {step === 2 && (
          <div className="w-full max-w-lg bg-gray-800 p-6 rounded-lg shadow-lg">
            <h2 className="text-2xl font-bold text-center mb-4">Entre em Contato</h2>
            <form className="flex flex-col gap-4">
              <textarea
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                placeholder="Descreva brevemente o que você precisa"
                className="p-3 bg-gray-700 rounded-md text-gray-200 focus:ring-purple-500 focus:border-purple-500"
                rows={4}
              />
              <input
                type="text"
                name="budget"
                value={formData.budget}
                onChange={handleInputChange}
                placeholder="Qual o seu orçamento? (ex.: R$ 10.000)"
                className="p-3 bg-gray-700 rounded-md text-gray-200 focus:ring-purple-500 focus:border-purple-500"
              />
              <input
                type="text"
                name="timeline"
                value={formData.timeline}
                onChange={handleInputChange}
                placeholder="Qual o prazo esperado? (ex.: 3 meses)"
                className="p-3 bg-gray-700 rounded-md text-gray-200 focus:ring-purple-500 focus:border-purple-500"
              />
              <div className="flex justify-between mt-4">
                <button
                  type="button"
                  onClick={() => handleStepChange(1)}
                  className="px-6 py-3 bg-gray-600 text-white font-medium rounded-md hover:opacity-90 transition"
                >
                  Voltar
                </button>
                <button
                  type="button"
                  onClick={handleContactSubmit}
                  className="px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-medium rounded-md hover:opacity-90 transition"
                >
                  Enviar
                </button>
              </div>
            </form>
          </div>
        )}

        {step === 3 && (
          <div className="w-full max-w-lg bg-gray-800 p-6 rounded-lg shadow-lg text-center">
            <h2 className="text-2xl font-bold mb-4">Mensagem Enviada</h2>
            <p className="text-lg text-gray-300">
              Sua solicitação foi enviada com sucesso! Entraremos em contato em breve.
            </p>
            <button
              onClick={() => router.push("/consultorias")}
              className="mt-6 px-6 py-2 bg-purple-700 text-white rounded-full hover:bg-purple-600 transition"
            >
              Voltar para Consultorias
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
