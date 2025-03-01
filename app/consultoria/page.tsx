"use client";

import React, { useState, forwardRef } from "react";
import ReactDatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { ptBR } from "date-fns/locale/pt-BR";

import {
  FaDraftingCompass,
  FaDatabase,
  FaCogs,
  FaBalanceScale,
  FaProjectDiagram,
  FaConnectdevelop,
  FaCheckCircle,
} from "react-icons/fa";
import { useNotification } from "@/contexts/NotificationContext";
import { useAuth } from "@/contexts/AuthProvider";
import { consultancyService, getUser } from "@/services/AdminService";
import LoginFormModal from "@/components/modals/LoginFormModal";
import { useRouter } from "next/navigation";

// Função para definir degradês distintos para cada pacote
const getGradientClass = (hours: number) => {
  if (hours === 40)
    return "bg-gradient-to-r from-blue-600 to-blue-700";
  if (hours === 100)
    return "bg-gradient-to-r from-teal-600 to-blue-600";
  if (hours === 200)
    return "bg-gradient-to-r from-green-600 to-green-700";
  return "bg-gray-800";
};

// Definindo as propriedades para o componente customizado do ReactDatePicker
interface CustomDateInputProps {
  value?: string;
  onClick?: () => void;
  placeholder?: string;
}

// Componente customizado para o ReactDatePicker com tipagem adequada
const CustomDateInput = forwardRef<HTMLButtonElement, CustomDateInputProps>(
  ({ value, onClick, placeholder }, ref) => (
    <button
      type="button"
      onClick={onClick}
      ref={ref}
      className="w-full p-2 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
    >
      {value || placeholder}
    </button>
  )
);
CustomDateInput.displayName = "CustomDateInput";

// Função para formatar valores em BRL
const formatBRL = (value: number) =>
  new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value);

// Serviços
const services = [
  {
    title: "Gerenciamento Total de TI",
    description:
      "Terceirize a gestão completa do seu setor de TI com inovação e eficiência.",
    icon: <FaProjectDiagram className="text-white text-4xl" />,
  },
  {
    title: "Arquitetura de Software Avançada",
    description:
      "Desenvolvemos arquiteturas robustas e escaláveis para o crescimento do seu negócio.",
    icon: <FaDraftingCompass className="text-white text-4xl" />,
  },
  {
    title: "Desenvolvimento Sob Medida",
    description:
      "Soluções personalizadas com foco em performance, segurança e inovação.",
    icon: <FaCogs className="text-white text-4xl" />,
  },
  {
    title: "Otimização de Sistemas",
    description:
      "Identifique gargalos, reduza custos e melhore a experiência do usuário.",
    icon: <FaDatabase className="text-white text-4xl" />,
  },
  {
    title: "Compliance e LGPD",
    description:
      "Conforme sua empresa com a legislação, protegendo seus dados com segurança.",
    icon: <FaBalanceScale className="text-white text-4xl" />,
  },
  {
    title: "Integração e Automação com APIs",
    description:
      "Automatize processos e conecte seus sistemas para aumentar a produtividade.",
    icon: <FaConnectdevelop className="text-white text-4xl" />,
  },
];

// Pacotes pré-definidos para seleção rápida
const developmentOptions = [
  { hours: 40, oldPrice: 3057 / 0.85, newPrice: 3057 },
  { hours: 100, oldPrice: 7500, newPrice: 6000 },
  { hours: 200, oldPrice: 15000, newPrice: 10500 },
];

const ConsultingPage = () => {
  const { showNotification } = useNotification();
  const { isAuthenticated } = useAuth();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const router = useRouter();
  const today = new Date();

  // Dados do formulário
  const [formData, setFormData] = useState({
    consultancyType: services[0]?.title || "",
    message: "",
    developmentOption: "",
  });

  // Controle para opção personalizada
  const [isCustomSelected, setIsCustomSelected] = useState(false);
  const [customHours, setCustomHours] = useState("");

  // Data de entrega selecionada
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);

  // Datas para pagamento
  const [paymentDates, setPaymentDates] = useState({
    integral: "",
    quinzenaDate1: "",
    quinzenaDate2: "",
  });
  const [paymentOption, setPaymentOption] = useState("integral");

  // Cálculo dinâmico para opção personalizada
  const customHoursValue = parseInt(customHours) || 0;
  const discount =
    customHoursValue < 40
      ? 0
      : customHoursValue < 100
      ? 0.15
      : customHoursValue < 200
      ? 0.20
      : 0.30;
  const computedPrice =
    customHoursValue === 40
      ? 3057
      : customHoursValue === 100
      ? 6000
      : customHoursValue === 200
      ? 10500
      : customHoursValue * 76 * (1 - discount);

  const handleDateChangeFor = (
    field: "integral" | "quinzenaDate1" | "quinzenaDate2",
    date: Date | null
  ) => {
    setPaymentDates((prev) => ({
      ...prev,
      [field]: date ? date.toISOString().split("T")[0] : "",
    }));
  };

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

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handlePaymentOptionChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setPaymentOption(e.target.value);
  };

  const handleContactSubmit = async () => {
    let optionDescription = formData.developmentOption;
    if (isCustomSelected) {
      if (!customHours) {
        showNotification(
          "Por favor, informe a quantidade de horas desejadas.",
          "error"
        );
        return;
      }
      optionDescription = `${customHours} horas - ${formatBRL(
        computedPrice
      )} (desconto de ${discount * 100}%)`;
    }
    if (!formData.message || !optionDescription || !selectedDate) {
      showNotification("Por favor, preencha todos os campos!", "error");
      return;
    }
    if (paymentOption === "integral" && !paymentDates.integral) {
      showNotification("Informe a data do pagamento integral.", "error");
      return;
    }
    if (
      paymentOption === "quinzena" &&
      (!paymentDates.quinzenaDate1 || !paymentDates.quinzenaDate2)
    ) {
      showNotification(
        "Informe as duas datas dos pagamentos (quinzena).",
        "error"
      );
      return;
    }
    const formattedDate = selectedDate.toLocaleDateString("pt-BR");
    const user = getUser();
    if (!user) {
      showNotification("Usuário não autenticado. Faça login novamente.", "error");
      return;
    }
    const description = `
Plano: ${formData.consultancyType}
Observações: ${formData.message}
Opção: ${optionDescription}
Entrega: ${formattedDate}
Pagamento: ${
      paymentOption === "integral"
        ? `Integral - ${paymentDates.integral}`
        : `Quinzena - ${paymentDates.quinzenaDate1} e ${paymentDates.quinzenaDate2}`
    }
    `.trim();

    try {
      await consultancyService.createConsultancy({
        name: user.name,
        email: user.email,
        message: description,
        type: formData.consultancyType,
      });
      showNotification("Assinatura realizada com sucesso!", "success");
      handleStepChange(3);
    } catch (error: any) {
      showNotification(error.message || "Erro ao realizar a assinatura.", "error");
    }
  };

  return (
    <>
      <section className="relative z-20 mt-8 flex flex-col items-center gap-8 px-4 sm:px-8 lg:px-16 text-gray-100 py-12 min-h-screen bg-transparent">
        <div className="text-center max-w-4xl">
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-4 text-blue-200">
            Nossos Planos de Assinatura
          </h1>
          <p className="text-lg sm:text-xl text-blue-300">
            Escolha o plano que melhor se adapta às suas necessidades.
          </p>
        </div>

        {/* Barra de Progresso */}
        <div className="w-full max-w-4xl flex items-center gap-2">
          {[1, 2, 3].map((stepNumber) => (
            <div
              key={stepNumber}
              className={`flex-1 h-3 rounded-full ${
                step >= stepNumber ? "bg-blue-500" : "bg-gray-400"
              }`}
            />
          ))}
        </div>

        {/* Etapa 1: Seleção de Planos */}
        {step === 1 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-6xl">
            {services.map((service, index) => (
              <div
                key={index}
                className="flex flex-col items-center text-center bg-gray-800 p-6 rounded-xl border border-gray-700 shadow-md transition-transform duration-300 hover:scale-105"
              >
                <div className="p-4 rounded-full mb-4 bg-gray-700">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold mb-2 text-white">
                  {service.title}
                </h3>
                <p className="text-sm text-gray-300 mb-4">
                  {service.description}
                </p>
                <button
                  onClick={() => handleServiceClick(service.title)}
                  className="px-6 py-2 bg-blue-700 text-white rounded-full hover:bg-blue-600 transition"
                >
                  Assinar
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Etapa 2: Formulário de Assinatura */}
        {step === 2 && (
          <div className="w-full max-w-6xl bg-gray-800 p-8 rounded-2xl border border-gray-700 shadow-lg">
            <h2 className="text-3xl font-bold text-center mb-6 text-white">
              Assine Agora
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Coluna Esquerda */}
              <div className="flex flex-col gap-6">
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Observações ou necessidades..."
                  className="p-4 bg-gray-700 rounded-lg text-white border border-gray-600 focus:ring-2 focus:ring-blue-500 resize-none"
                  rows={5}
                />

                {/* Seleção de Pacotes Pré-Definidos */}
                <div className="space-y-4">
                  <h3 className="text-xl font-bold text-white">
                    Pacotes Rápidos
                  </h3>
                  <div className="grid grid-cols-3 gap-4">
                    {developmentOptions.map((option, index) => {
                      const discountOption =
                        ((option.oldPrice - option.newPrice) /
                          option.oldPrice) *
                        100;
                      const optionValue = `${option.hours} hrs - ${formatBRL(
                        option.newPrice
                      )}`;
                      const isSelected =
                        !isCustomSelected &&
                        formData.developmentOption === optionValue;
                      return (
                        <button
                          key={index}
                          onClick={() => {
                            setIsCustomSelected(false);
                            setFormData((prev) => ({
                              ...prev,
                              developmentOption: optionValue,
                            }));
                          }}
                          className={`w-full h-32 py-4 px-2 rounded-xl transition-transform duration-300 shadow-md hover:scale-105 focus:outline-none overflow-hidden ${
                            isSelected
                              ? getGradientClass(option.hours)
                              : "bg-gray-700/50"
                          } flex flex-col items-center justify-center`}
                        >
                          <h3 className="text-3xl font-bold">
                            {option.hours} hrs
                          </h3>
                          <div className="mt-2">
                            <span className="line-through text-sm block">
                              {formatBRL(option.oldPrice)}
                            </span>
                            <span className="text-xl font-semibold block">
                              {formatBRL(option.newPrice)}
                            </span>
                          </div>
                          <p className="mt-2 text-sm">
                            {discountOption.toFixed(0)}% OFF
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Opção Personalizada */}
                <div className="border-t border-gray-700 pt-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-bold text-white">
                      Opção Personalizada
                    </h3>
                    <button
                      type="button"
                      onClick={() => {
                        setIsCustomSelected(true);
                        setFormData((prev) => ({
                          ...prev,
                          developmentOption: "custom",
                        }));
                      }}
                      className="px-4 py-1 bg-blue-700 text-white rounded-full hover:bg-blue-600 transition"
                    >
                      Selecionar
                    </button>
                  </div>
                  {isCustomSelected && (
                    <div className="mt-3 p-4 bg-gray-700/50 rounded-lg shadow-md">
                      <label
                        htmlFor="customHours"
                        className="block text-lg font-bold text-white mb-2"
                      >
                        Quantas horas?
                      </label>
                      <div className="flex items-center space-x-4">
                        <input
                          id="customHours"
                          type="range"
                          min="10"
                          max="300"
                          step="5"
                          value={customHours}
                          onChange={(e) => setCustomHours(e.target.value)}
                          className="w-full h-2 bg-gray-600 rounded-lg appearance-none"
                        />
                        <input
                          type="number"
                          min="10"
                          max="300"
                          step="5"
                          value={customHours}
                          onChange={(e) => setCustomHours(e.target.value)}
                          placeholder="Ex.: 10"
                          className="w-20 p-2 bg-gray-700 rounded-lg text-white border border-gray-600 focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                      {customHours && (
                        <p className="mt-2 text-xl font-semibold text-white text-center">
                          Total: {formatBRL(computedPrice)}{" "}
                          {discount > 0 && (
                            <span className="text-sm text-green-400">
                              (desconto de {discount * 100}%)
                            </span>
                          )}
                        </p>
                      )}
                    </div>
                  )}
                </div>
              </div>

              {/* Coluna Direita */}
              <div className="flex flex-col gap-6">
                {/* Condições de Pagamento */}
                <div>
                  <label className="block text-lg mb-3 text-white">
                    Condições de Pagamento
                  </label>
                  <div className="flex gap-6 mb-4">
                    <label className="flex items-center text-white">
                      <input
                        type="radio"
                        name="paymentOption"
                        value="integral"
                        checked={paymentOption === "integral"}
                        onChange={handlePaymentOptionChange}
                        className="mr-2"
                      />
                      Integral
                    </label>
                    <label className="flex items-center text-white">
                      <input
                        type="radio"
                        name="paymentOption"
                        value="quinzena"
                        checked={paymentOption === "quinzena"}
                        onChange={handlePaymentOptionChange}
                        className="mr-2"
                      />
                      Quinzena
                    </label>
                  </div>
                  {paymentOption === "integral" ? (
                    <div>
                      <label className="block text-base mb-2 text-white">
                        Data do Pagamento
                      </label>
                      <ReactDatePicker
                        selected={
                          paymentDates.integral
                            ? new Date(paymentDates.integral)
                            : null
                        }
                        onChange={(date) => handleDateChangeFor("integral", date)}
                        dateFormat="dd/MM/yyyy"
                        placeholderText="Selecione a data"
                        minDate={today}
                        locale={ptBR}
                        customInput={<CustomDateInput />}
                        calendarClassName="bg-gray-700/50 rounded-lg shadow-lg p-3"
                      />
                    </div>
                  ) : (
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-base mb-2 text-white">
                          1º Pagamento
                        </label>
                        <ReactDatePicker
                          selected={
                            paymentDates.quinzenaDate1
                              ? new Date(paymentDates.quinzenaDate1)
                              : null
                          }
                          onChange={(date) =>
                            handleDateChangeFor("quinzenaDate1", date)
                          }
                          dateFormat="dd/MM/yyyy"
                          placeholderText="Data"
                          minDate={today}
                          locale={ptBR}
                          customInput={<CustomDateInput />}
                          calendarClassName="bg-gray-700/50 rounded-lg shadow-lg p-3"
                        />
                      </div>
                      <div>
                        <label className="block text-base mb-2 text-white">
                          2º Pagamento
                        </label>
                        <ReactDatePicker
                          selected={
                            paymentDates.quinzenaDate2
                              ? new Date(paymentDates.quinzenaDate2)
                              : null
                          }
                          onChange={(date) =>
                            handleDateChangeFor("quinzenaDate2", date)
                          }
                          dateFormat="dd/MM/yyyy"
                          placeholderText="Data"
                          minDate={today}
                          locale={ptBR}
                          customInput={<CustomDateInput />}
                          calendarClassName="bg-gray-700/50 rounded-lg shadow-lg p-3"
                        />
                      </div>
                    </div>
                  )}
                </div>

                {/* Data de Entrega */}
                <div>
                  <label className="block text-lg mb-3 text-white">
                    Data de Entrega
                  </label>
                  <ReactDatePicker
                    selected={selectedDate}
                    onChange={(date) => setSelectedDate(date)}
                    dateFormat="dd/MM/yyyy"
                    placeholderText="Selecione a data"
                    minDate={today}
                    locale={ptBR}
                    customInput={<CustomDateInput />}
                    calendarClassName="bg-gray-700/50 rounded-lg shadow-lg p-3"
                  />
                </div>
              </div>
            </div>

            {/* Botões de Navegação */}
            <div className="flex justify-between mt-8">
              <button
                type="button"
                onClick={() => handleStepChange(1)}
                className="px-6 py-3 bg-gray-600 text-white rounded-full hover:bg-gray-500 transition"
              >
                Voltar
              </button>
              <button
                type="button"
                onClick={handleContactSubmit}
                className="px-6 py-3 bg-blue-800 text-white rounded-full hover:bg-blue-700 transition"
              >
                Assinar
              </button>
            </div>
          </div>
        )}

        {/* Etapa 3: Confirmação */}
        {step === 3 && (
          <div className="w-full max-w-4xl bg-blue-800 p-10 rounded-2xl shadow-lg text-center">
            <FaCheckCircle className="text-white text-7xl mx-auto mb-6 animate-bounce" />
            <h2 className="text-4xl font-bold text-white mb-4">
              Compra Confirmada!
            </h2>
            <p className="text-xl text-white mb-6">
              Nossa equipe entrará em contato para agendar sua call ou visita.
            </p>
            <button
              onClick={() => router.push("/consultorias")}
              className="px-8 py-4 bg-white text-blue-800 font-bold rounded-full hover:bg-gray-200 transition"
            >
              Continuar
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
