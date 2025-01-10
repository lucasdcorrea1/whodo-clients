"use client";

import React, { useState } from "react";
import { FaDraftingCompass, FaDatabase, FaCogs, FaBalanceScale } from "react-icons/fa";
import { useNotification } from "@/contexts/NotificationContext";

const services = [
  {
    title: "Consultoria em Arquitetura",
    description: "Desenvolvimento orientado para arquitetura.",
    icon: <FaDraftingCompass className="text-purple-600 text-2xl" />,
  },
  {
    title: "Desenvolvimento de Sistemas",
    description: "Personalizável, inovador e robusto.",
    icon: <FaCogs className="text-purple-600 text-2xl" />,
  },
  {
    title: "Análise de Sistemas",
    description: "Manutenção, desenvolvimento e migração de sistemas legado.",
    icon: <FaDatabase className="text-purple-600 text-2xl" />,
  },
  {
    title: "Consultoria Jurídica",
    description: "Soluções jurídicas personalizadas para LGPD e compliance.",
    icon: <FaBalanceScale className="text-purple-600 text-2xl" />,
  },
];

const ConsultingPage = () => {
  const [step, setStep] = useState(1); // Controla o passo atual do formulário
  const { showNotification } = useNotification(); // Usando o sistema de notificações

  const handleStepChange = (nextStep: number) => {
    setStep(nextStep); // Avança ou retrocede entre os steps
  };

  const handleContactSubmit = () => {
    showNotification("Mensagem enviada com sucesso!", "success");
    setStep(3); // Muda para a etapa de confirmação
  };

  return (
    <section className="relative z-20 flex flex-col items-center justify-center gap-6 pt-12 pb-16 px-4 sm:px-6 lg:px-12 text-white min-h-screen">
      {/* Título Principal */}
      <div className="text-center mt-4">
        <h1 className="text-3xl sm:text-4xl font-bold mb-4">
          Nossos Serviços de Consultoria
        </h1>
        <p className="text-sm sm:text-base text-gray-300 max-w-2xl mx-auto">
          Oferecemos soluções sob medida para atender às necessidades do seu negócio.
        </p>
      </div>

      {/* Barra de Steps (progressiva) */}
      <div className="flex justify-center items-center mb-6 w-full max-w-xs sm:max-w-md">
        <div className="flex items-center space-x-2 w-full">
          <div
            className={`h-1 flex-1 rounded-full ${step >= 1 ? "bg-purple-600" : "bg-gray-600"} mx-1 transition-all duration-300`}
          />
          <div
            className={`h-1 flex-1 rounded-full ${step >= 2 ? "bg-purple-600" : "bg-gray-600"} mx-1 transition-all duration-300`}
          />
          <div
            className={`h-1 flex-1 rounded-full ${step === 3 ? "bg-purple-600" : "bg-gray-600"} mx-1 transition-all duration-300`}
          />
        </div>
      </div>

      {/* Cards de Serviços */}
      {step === 1 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-6xl mb-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="flex flex-col items-center text-center bg-purple-100/80 backdrop-blur-lg p-4 rounded-xl shadow-lg border border-purple-200 hover:scale-105 hover:shadow-xl transition-all duration-300"
            >
              {/* Ícone */}
              <div className="p-3 rounded-full bg-gradient-to-tr from-purple-200 to-purple-300 shadow-md mb-4">
                {service.icon}
              </div>
              {/* Título */}
              <h3 className="text-base sm:text-lg font-semibold text-purple-900 mb-2">{service.title}</h3>
              {/* Descrição */}
              <p className="text-sm sm:text-base text-purple-700 mb-4">{service.description}</p>
              {/* Botão */}
              <button
                onClick={() => handleStepChange(2)} // Avança para o formulário
                className="px-6 py-2 bg-gradient-to-r from-purple-600 to-purple-700 text-white rounded-full font-medium hover:opacity-90 transition"
              >
                Fale Conosco
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Formulário de Contato */}
      {step === 2 && (
        <div className="w-full max-w-lg bg-gray-800 p-6 rounded-lg shadow-lg">
          <h2 className="text-2xl font-bold text-center mb-4">Entre em Contato</h2>
          <form className="flex flex-col gap-4">
            <input
              type="text"
              placeholder="Seu nome"
              className="p-3 bg-gray-700 rounded-md text-gray-200 focus:ring-purple-500 focus:border-purple-500"
            />
            <input
              type="email"
              placeholder="Seu email"
              className="p-3 bg-gray-700 rounded-md text-gray-200 focus:ring-purple-500 focus:border-purple-500"
            />
            <textarea
              placeholder="Sua mensagem"
              className="p-3 bg-gray-700 rounded-md text-gray-200 focus:ring-purple-500 focus:border-purple-500"
              rows={4}
            />
            <div className="flex justify-between mt-4">
              <button
                type="button"
                onClick={() => handleStepChange(1)} // Volta para a etapa 1
                className="px-6 py-3 bg-gray-600 text-white font-medium rounded-md hover:opacity-90 transition"
              >
                Voltar
              </button>
              <button
                type="button"
                onClick={handleContactSubmit} // Passa para o próximo step e envia o formulário
                className="px-6 py-3 bg-gradient-to-r from-purple-500 to-cyan-500 text-white font-medium rounded-md hover:opacity-90 transition"
              >
                Enviar
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Etapa 3 de Confirmação */}
      {step === 3 && (
        <div className="w-full max-w-lg bg-gray-800 p-6 rounded-lg shadow-lg text-center">
          <h2 className="text-2xl font-bold mb-4">Mensagem Enviada</h2>
          <p className="text-lg text-gray-300">
            Sua mensagem foi enviada com sucesso. Em breve, entraremos em contato.
          </p>
          <button
            className="mt-6 px-6 py-2 bg-purple-700 text-white rounded-full hover:bg-purple-600 transition"
            onClick={() => handleStepChange(1)}
          >
            Voltar para Início
          </button>
        </div>
      )}
    </section>
  );
};

export default ConsultingPage;
