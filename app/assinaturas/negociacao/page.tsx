"use client";

import React, { useState } from "react";
import {
  FaClock,
  FaDollarSign,
  FaPercentage,
  FaMoneyBillWave,
  FaPaperPlane,
} from "react-icons/fa";

const BASE_RATE = 75;

// Função para calcular desconto baseado nas horas
const calculateDiscount = (hours: number): number => {
  if (hours >= 200) return 30;
  if (hours >= 100) return 20;
  if (hours >= 40) return 15;
  return 0;
};

// Função para calcular o valor por hora com desconto
const calculateHourlyRate = (hours: number): number => {
  const discount = calculateDiscount(hours);
  return BASE_RATE - (BASE_RATE * discount) / 100;
};

interface ConditionCardProps {
  title: string;
  value: string;
  icon: React.ReactNode;
  gradient: string;
}

const ConditionCard: React.FC<ConditionCardProps> = ({ title, value, icon, gradient }) => (
  <div className={`flex flex-col items-center p-10 rounded-2xl shadow-2xl ${gradient} border border-gray-700 min-h-[150px]`}>
    <div className="p-4 bg-white rounded-full shadow-xl mb-4">{icon}</div>
    <p className="text-xl font-semibold text-gray-100">{title}</p>
    <p className="mt-1 text-4xl font-bold text-gray-100 text-center">{value}</p>
  </div>
);

const NegotiationPage: React.FC = () => {
  const [hoursValue, setHoursValue] = useState<number>(40);

  const discount = calculateDiscount(hoursValue);
  const hourlyRate = calculateHourlyRate(hoursValue);
  const monthlyValue = hoursValue * hourlyRate;

  const handleHoursChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setHoursValue(Number(e.target.value));
  };

  const handleSendProposal = () => {
    alert(
      `Proposta enviada:
Horas mensais: ${hoursValue}
Valor/hora: R$${hourlyRate.toFixed(0)} (${discount}% de desconto)
Valor Mensal: R$${monthlyValue.toFixed(0)}`
    );
  };

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="relative z-20 min-h-screen flex flex-col items-center justify-center px-6 py-8">
      <div className="w-full max-w-4xl space-y-10">
        {/* Cabeçalho */}
        <header className="text-center">
          <h1 className="text-5xl font-extrabold text-gray-900 drop-shadow-md">Negociação</h1>
          <p className="mt-2 text-2xl text-gray-700">Ajuste as condições da sua assinatura</p>
        </header>

        {/* Dashboard de Condições Atuais */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          <ConditionCard
            title="Horas"
            value={`${hoursValue} h`}
            icon={<FaClock className="text-3xl" style={{ color: "#FFFFFF" }} />}
            gradient="bg-gradient-to-br from-blue-900 to-blue-700"
          />
          <ConditionCard
            title="Valor Base"
            value={`R$ ${BASE_RATE.toFixed(0)}`}
            icon={<FaDollarSign className="text-3xl" style={{ color: "#FFFFFF" }} />}
            gradient="bg-gradient-to-br from-teal-900 to-teal-700"
          />
          <ConditionCard
            title="Desconto"
            value={`${discount}%`}
            icon={<FaPercentage className="text-3xl" style={{ color: "#FFFFFF" }} />}
            gradient="bg-gradient-to-br from-purple-900 to-purple-700"
          />
          <ConditionCard
            title="Mensal"
            value={`R$ ${monthlyValue.toFixed(0)}`}
            icon={<FaMoneyBillWave className="text-3xl" style={{ color: "#FFFFFF" }} />}
            gradient="bg-gradient-to-br from-indigo-900 to-indigo-700"
          />
        </div>

        {/* Slider para ajustar horas */}
        <div className="rounded-xl shadow-2xl p-8 border border-gray-700 bg-gray-800 bg-opacity-80">
          <input
            type="range"
            min={1}
            max={300}
            value={hoursValue}
            onChange={handleHoursChange}
            className="w-full h-2 bg-gray-600 rounded-lg appearance-none cursor-pointer"
          />
          <p className="mt-4 text-2xl text-gray-100 text-center">
            {hoursValue} horas mensais
          </p>
        </div>

        {/* Botão de Envio */}
        <div className="text-center">
          <button
            onClick={handleSendProposal}
            className="inline-flex items-center px-10 py-4 bg-indigo-700 hover:bg-indigo-800 rounded-full text-2xl font-bold transition-colors shadow-2xl"
          >
            Enviar Proposta{" "}
            <FaPaperPlane className="ml-4 text-2xl" style={{ color: "#FFFFFF" }} />
          </button>
        </div>
      </div>

      {/* Botão Voltar ao Topo */}
      <button
        onClick={handleBackToTop}
        className="fixed bottom-8 right-8 p-4 rounded-full bg-indigo-700 hover:bg-indigo-800 text-white shadow-2xl transition transform hover:scale-110 z-30"
        title="Voltar ao Topo"
      >
        ↑
      </button>
    </div>
  );
};

export default NegotiationPage;
