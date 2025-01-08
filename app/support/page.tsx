"use client";

import { useState, useEffect } from "react";
import { FiMail, FiHelpCircle, FiSend, FiChevronDown } from "react-icons/fi";

interface FAQ {
  question: string;
  answer: string;
}

interface FormData {
  name: string;
  email: string;
  message: string;
}

const fetchFAQs = async (): Promise<FAQ[]> => {
  return await Promise.resolve([
    {
      question: "Como posso atualizar minha assinatura?",
      answer: "Você pode atualizar sua assinatura acessando a seção 'Assinaturas' no painel do cliente.",
    },
    {
      question: "Posso cancelar minha assinatura a qualquer momento?",
      answer: "Sim, você pode cancelar sua assinatura acessando o painel de assinaturas e clicando no botão 'Cancelar'.",
    },
    {
      question: "Como entro em contato com o suporte?",
      answer: "Você pode enviar uma mensagem para nossa equipe de suporte utilizando o formulário nesta página.",
    },
    {
      question: "Qual é o prazo para reembolsos?",
      answer: "O prazo para reembolsos é de até 7 dias úteis após a solicitação, conforme nossa política.",
    },
  ]);
};

const SupportPage = () => {
  const [faqs, setFaqs] = useState<FAQ[]>([]);
  const [expandedFAQ, setExpandedFAQ] = useState<number | null>(null);
  const [formData, setFormData] = useState<FormData>({ name: "", email: "", message: "" });
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const loadFAQs = async () => {
      const fetchedFAQs = await fetchFAQs();
      setFaqs(fetchedFAQs);
      setIsLoading(false);
    };
    loadFAQs();
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      alert("Mensagem enviada! Nossa equipe retornará em breve.");
      setFormData({ name: "", email: "", message: "" });
      setIsSubmitting(false);
    }, 2000);
  };

  return (
    <div className="flex flex-col gap-8 p-4 md:p-8 bg-gradient-to-b h-full w-full overflow-auto">
      <h1 className="text-2xl md:text-3xl font-bold text-white mt-8 md:mt-16 text-center md:text-left">
        Central de Ajuda
      </h1>

      {/* FAQs */}
      <section className="bg-white shadow-lg rounded-lg p-4 md:p-6 mx-4 md:mx-28">
        <h2 className="text-xl md:text-2xl font-medium text-gray-800 mb-6">Perguntas Frequentes</h2>
        {isLoading ? (
          <div className="text-center text-gray-500">Carregando...</div>
        ) : (
          <ul className="divide-y divide-gray-200">
            {faqs.map((faq, index) => (
              <li
                key={faq.question}
                className="py-4 cursor-pointer"
                onClick={() => setExpandedFAQ(expandedFAQ === index ? null : index)}
              >
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-semibold text-gray-800">{faq.question}</h3>
                  <FiChevronDown
                    className={`transition-transform ${
                      expandedFAQ === index ? "rotate-180" : "rotate-0"
                    }`}
                  />
                </div>
                {expandedFAQ === index && <p className="text-sm text-gray-600 mt-2">{faq.answer}</p>}
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* Contact Form */}
      <section className="bg-gradient-to-br from-indigo-500 to-purple-600 shadow-lg rounded-lg p-6 md:p-8 mx-4 md:mx-28 text-white">
        <h2 className="text-xl md:text-2xl font-medium mb-4">Envie uma Mensagem</h2>
        <form onSubmit={handleFormSubmit} className="flex flex-col gap-4">
          <div>
            <label htmlFor="name" className="block text-sm font-medium">
              Nome
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              required
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-white focus:border-white text-black"
            />
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-medium">
              E-mail
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              required
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-white focus:border-white text-black"
            />
          </div>
          <div>
            <label htmlFor="message" className="block text-sm font-medium">
              Mensagem
            </label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleInputChange}
              required
              rows={4}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-white focus:border-white text-black"
            />
          </div>
          <button
            type="submit"
            disabled={isSubmitting}
            className={`mt-4 bg-gradient-to-r from-green-400 to-green-600 text-white font-medium py-2 px-6 rounded-lg shadow hover:opacity-90 transition ${
              isSubmitting ? "opacity-50 cursor-not-allowed" : ""
            }`}
          >
            {isSubmitting ? "Enviando..." : "Enviar Mensagem"} <FiSend className="inline ml-2" />
          </button>
        </form>
      </section>

      {/* Extra Info Section */}
      <section className="bg-white shadow-lg rounded-lg p-4 md:p-6 mx-4 md:mx-28 mt-4 md:mt-6">
        <h2 className="text-xl md:text-2xl font-medium text-gray-800 mb-4">Outras Informações</h2>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
          <li className="flex items-center gap-4 p-4 bg-gray-100 rounded-lg shadow-md">
            <FiHelpCircle className="text-2xl md:text-3xl text-indigo-500" />
            <span className="text-sm md:text-base font-medium text-gray-700">
              Confira nossas <a href="#faq" className="text-indigo-600">FAQs</a> para respostas rápidas.
            </span>
          </li>
          <li className="flex items-center gap-4 p-4 bg-gray-100 rounded-lg shadow-md">
            <FiMail className="text-2xl md:text-3xl text-green-500" />
            <span className="text-sm md:text-base font-medium text-gray-700">
              Precisa de suporte? Envie-nos uma mensagem.
            </span>
          </li>
        </ul>
      </section>
    </div>
  );
};

export default SupportPage;
