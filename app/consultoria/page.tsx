"use client";

import React, { useState, forwardRef } from "react";
import ReactDatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import ptBR from "date-fns/locale/pt-BR";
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

// Componente de input customizado para o ReactDatePicker
const CustomDateInput = forwardRef(({ value, onClick, placeholder }, ref) => (
  <button
    type="button" // Importante: evita que o clique no botão dispare o submit do formulário
    onClick={onClick}
    ref={ref}
    className="w-full p-3 bg-gray-700 border border-gray-600 rounded-md text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-600"
  >
    {value || placeholder}
  </button>
));
CustomDateInput.displayName = "CustomDateInput";

// Função auxiliar para formatar valores em BRL
const formatBRL = (value: number) =>
  new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(value);

// Serviços (Planos de assinatura)
const services = [
  {
    title: "Gerenciamento Total de TI",
    description: "Terceirize a gestão completa do seu setor de TI com inovação e eficiência.",
    icon: <FaProjectDiagram className="text-white text-4xl" />,
  },
  {
    title: "Arquitetura de Software Avançada",
    description: "Desenvolvemos arquiteturas robustas e escaláveis para o crescimento do seu negócio.",
    icon: <FaDraftingCompass className="text-white text-4xl" />,
  },
  {
    title: "Desenvolvimento Sob Medida",
    description: "Soluções personalizadas com foco em performance, segurança e inovação.",
    icon: <FaCogs className="text-white text-4xl" />,
  },
  {
    title: "Otimização de Sistemas",
    description: "Identifique gargalos, reduza custos e melhore a experiência do usuário.",
    icon: <FaDatabase className="text-white text-4xl" />,
  },
  {
    title: "Compliance e LGPD",
    description: "Conforme sua empresa com a legislação, protegendo seus dados com segurança.",
    icon: <FaBalanceScale className="text-white text-4xl" />,
  },
  {
    title: "Integração e Automação com APIs",
    description: "Automatize processos e conecte seus sistemas para aumentar a produtividade.",
    icon: <FaConnectdevelop className="text-white text-4xl" />,
  },
];

// Pacotes pré-definidos (com desconto fixo)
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

  // Datas para condições de pagamento
  const [paymentDates, setPaymentDates] = useState({
    integral: "",
    quinzenaDate1: "",
    quinzenaDate2: "",
  });
  const [paymentOption, setPaymentOption] = useState("integral");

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

  const handlePaymentOptionChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPaymentOption(e.target.value);
  };

  const handleContactSubmit = async () => {
    let optionDescription = formData.developmentOption;
    if (isCustomSelected) {
      if (!customHours) {
        showNotification("Por favor, informe a quantidade de horas desejadas.", "error");
        return;
      }
      const hoursInt = parseInt(customHours);
      const discount =
        hoursInt < 40 ? 0 : hoursInt < 100 ? 0.15 : hoursInt < 200 ? 0.20 : 0.30;
      const customPrice =
        hoursInt === 40
          ? 3057
          : hoursInt === 100
            ? 6000
            : hoursInt === 200
              ? 10500
              : hoursInt * 76 * (1 - discount);
      optionDescription = `${customHours} horas - ${formatBRL(customPrice)} (desconto de ${discount * 100}%)`;
    }
    if (!formData.message || !optionDescription || !selectedDate) {
      showNotification("Por favor, preencha todos os campos!", "error");
      return;
    }
    if (paymentOption === "integral" && !paymentDates.integral) {
      showNotification("Por favor, informe a data do pagamento integral.", "error");
      return;
    }
    if (
      paymentOption === "quinzena" &&
      (!paymentDates.quinzenaDate1 || !paymentDates.quinzenaDate2)
    ) {
      showNotification("Por favor, informe as duas datas dos pagamentos (quinzena).", "error");
      return;
    }
    const formattedDate = selectedDate.toLocaleDateString("pt-BR");
    const user = getUser();
    if (!user) {
      showNotification("Usuário não autenticado. Faça login novamente.", "error");
      return;
    }
    const description = `
Plano Escolhido: ${formData.consultancyType}
Observações: ${formData.message}
Opção de Assinatura: ${optionDescription}
Data de Entrega: ${formattedDate}
Condições de Pagamento: ${paymentOption === "integral"
        ? `Integral, Data: ${paymentDates.integral}`
        : `Quinzena, Datas: ${paymentDates.quinzenaDate1} e ${paymentDates.quinzenaDate2}`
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
      <section className="relative z-20 mt-16 flex flex-col items-center gap-8 px-4 sm:px-6 lg:px-12 text-white py-8 min-h-screen overflow-hidden">
        <div className="text-center">
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-4">
            Nossos Planos de Assinatura
          </h1>
          <p className="text-lg sm:text-xl text-gray-300 max-w-2xl mx-auto">
            Escolha o plano que melhor se adapta às suas necessidades.
          </p>
        </div>

        {/* Barra de Progresso */}
        <div className="w-full max-w-lg flex items-center gap-2">
          {[1, 2, 3].map((stepNumber) => (
            <div
              key={stepNumber}
              className={`flex-1 h-3 rounded-full ${step >= stepNumber ? "bg-gradient-to-r from-purple-600 to-blue-600" : "bg-gray-600"
                }`}
            />
          ))}
        </div>

        {/* Etapa 1: Seleção de Planos */}
        {step === 1 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-6xl">
            {services.map((service, index) => (
              <div
                key={index}
                className="flex flex-col items-center text-center bg-gradient-to-br from-gray-800 to-gray-900 p-6 rounded-xl shadow-lg transition-transform duration-300 hover:scale-105"
              >
                <div className="bg-gradient-to-br from-purple-500 to-purple-700 p-4 rounded-full shadow-lg">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold mt-4">{service.title}</h3>
                <p className="text-sm text-gray-300 mt-2">{service.description}</p>
                <button
                  onClick={() => handleServiceClick(service.title)}
                  className="mt-6 px-6 py-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-full hover:from-purple-500 hover:to-blue-500 transition"
                >
                  Assinar
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Etapa 2: Formulário de Assinatura */}
        {step === 2 && (
          <div className="w-full max-w-lg bg-gray-800 p-8 rounded-2xl shadow-2xl">
            <h2 className="text-3xl font-bold text-center mb-6">Assine Agora</h2>
            <form className="flex flex-col gap-6">
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                placeholder="Deixe suas observações ou necessidades..."
                className="p-4 bg-gray-700 rounded-md text-gray-200 focus:ring-2 focus:ring-purple-600 resize-none"
                rows={3}
              />

              {/* Opções pré-definidas */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {developmentOptions.map((option, index) => {
                  const discount =
                    ((option.oldPrice - option.newPrice) / option.oldPrice) * 100;
                  const optionValue = `${option.hours} horas - ${formatBRL(option.newPrice)}`;
                  const isSelected = !isCustomSelected && formData.developmentOption === optionValue;
                  return (
                    <div
                      key={index}
                      onClick={() => {
                        setIsCustomSelected(false);
                        setFormData(prev => ({ ...prev, developmentOption: optionValue }));
                      }}
                      className={`cursor-pointer transition-transform transform hover:scale-105 p-4 rounded-lg border-2 shadow-md ${isSelected
                          ? "bg-gradient-to-r from-purple-600 to-blue-600 border-transparent"
                          : "bg-gray-700 border-gray-600"
                        }`}
                    >
                      <div className="text-center">
                        <h3 className="text-xl font-bold text-white">{option.hours} horas</h3>
                        <p className="mt-1 text-sm text-gray-400 line-through">
                          {formatBRL(option.oldPrice)}
                        </p>
                        <p className="mt-1 text-lg font-bold text-white">{formatBRL(option.newPrice)}</p>
                        <p className="mt-1 text-xs text-green-300">
                          {discount.toFixed(2)}% OFF
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Opção Personalizada */}
              <div className="mt-4 border-t border-gray-600 pt-4">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-2xl font-bold text-white">Opção Personalizada</h3>
                  <button
                    type="button"
                    onClick={() => {
                      setIsCustomSelected(true);
                      setFormData(prev => ({ ...prev, developmentOption: "custom" }));
                    }}
                    className="px-4 py-2 bg-purple-600 text-white rounded-full hover:bg-purple-500 transition"
                  >
                    Selecionar
                  </button>
                </div>
                {isCustomSelected && (
                  <div>
                    <label htmlFor="customHours" className="block text-2xl text-gray-200 mb-2">
                      Quantas horas?
                    </label>
                    <input
                      id="customHours"
                      type="number"
                      min="1"
                      value={customHours}
                      onChange={e => setCustomHours(e.target.value)}
                      placeholder="Ex.: 10"
                      className="w-full p-4 text-2xl bg-gray-700 rounded-md text-gray-200 focus:ring-2 focus:ring-purple-600"
                    />
                    {customHours &&
                      (() => {
                        const hoursInt = parseInt(customHours);
                        const discount = hoursInt < 40 ? 0 : hoursInt < 100 ? 0.15 : hoursInt < 200 ? 0.20 : 0.30;
                        const customPrice =
                          hoursInt === 40
                            ? 3057
                            : hoursInt === 100
                              ? 6000
                              : hoursInt === 200
                                ? 10500
                                : hoursInt * 76 * (1 - discount);
                        return (
                          <p className="mt-2 text-2xl text-gray-200 font-semibold">
                            Total: {formatBRL(customPrice)}{" "}
                            {discount > 0 && (
                              <span className="text-lg text-green-300">
                                (desconto de {discount * 100}%)
                              </span>
                            )}
                          </p>
                        );
                      })()}
                  </div>
                )}
              </div>

              {/* Seção para Condições de Pagamento */}
              <div>
                <label className="block text-lg text-gray-200 mb-2">
                  Condições de Pagamento
                </label>
                <div className="flex gap-4 mb-4">
                  <label className="flex items-center">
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
                  <label className="flex items-center">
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
                    <label className="block text-lg text-gray-200 mb-2">
                      Data do Pagamento
                    </label>
                    <ReactDatePicker
                      selected={paymentDates.integral ? new Date(paymentDates.integral) : null}
                      onChange={date => handleDateChangeFor("integral", date)}
                      dateFormat="dd/MM/yyyy"
                      placeholderText="Selecione a data"
                      minDate={today}
                      locale={ptBR}
                      customInput={<CustomDateInput />}
                      calendarClassName="bg-gray-900 rounded-md shadow-lg p-4"
                      popperClassName="z-50"
                    />
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-lg text-gray-200 mb-2">
                        1º Pagamento
                      </label>
                      <ReactDatePicker
                        selected={paymentDates.quinzenaDate1 ? new Date(paymentDates.quinzenaDate1) : null}
                        onChange={date => handleDateChangeFor("quinzenaDate1", date)}
                        dateFormat="dd/MM/yyyy"
                        placeholderText="Selecione a data"
                        minDate={today}
                        locale={ptBR}
                        customInput={<CustomDateInput />}
                        calendarClassName="bg-gray-900 rounded-md shadow-lg p-4"
                        popperClassName="z-50"
                      />
                    </div>
                    <div>
                      <label className="block text-lg text-gray-200 mb-2">
                        2º Pagamento
                      </label>
                      <ReactDatePicker
                        selected={paymentDates.quinzenaDate2 ? new Date(paymentDates.quinzenaDate2) : null}
                        onChange={date => handleDateChangeFor("quinzenaDate2", date)}
                        dateFormat="dd/MM/yyyy"
                        placeholderText="Selecione a data"
                        minDate={today}
                        locale={ptBR}
                        customInput={<CustomDateInput />}
                        calendarClassName="bg-gray-900 rounded-md shadow-lg p-4"
                        popperClassName="z-50"
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Data de Entrega */}
              <div>
                <label className="block text-lg text-gray-200 mb-2">
                  Data de Entrega
                </label>
                <ReactDatePicker
                  selected={selectedDate}
                  onChange={date => setSelectedDate(date)}
                  dateFormat="dd/MM/yyyy"
                  placeholderText="Selecione a data"
                  minDate={today}
                  locale={ptBR}
                  customInput={<CustomDateInput />}
                  calendarClassName="bg-gray-900 rounded-md shadow-lg p-4"
                  popperClassName="z-50"
                />
              </div>

              {/* Botões de Navegação */}
              <div className="flex justify-between mt-8">
                <button
                  type="button"
                  onClick={() => handleStepChange(1)}
                  className="px-8 py-3 bg-gray-600 text-white rounded-full hover:bg-gray-500 transition"
                >
                  Voltar
                </button>
                <button
                  type="button"
                  onClick={handleContactSubmit}
                  className="px-8 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-full hover:from-purple-500 hover:to-blue-500 transition"
                >
                  Assinar
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Etapa 3: Mensagem de Confirmação */}
        {step === 3 && (
          <div className="w-full max-w-lg bg-gradient-to-br from-purple-600 to-blue-600 p-10 rounded-2xl shadow-2xl text-center">
            <FaCheckCircle className="text-white text-7xl mx-auto mb-6 animate-bounce" />
            <h2 className="text-4xl font-bold text-white mb-4">Compra Confirmada!</h2>
            <p className="text-xl text-gray-100 mb-6">
              Em breve, nossa equipe entrará em contato para agendar sua call ou visita.
            </p>
            <button
              onClick={() => router.push("/consultorias")}
              className="px-10 py-4 bg-white text-purple-600 font-bold rounded-full hover:bg-gray-200 transition"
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
