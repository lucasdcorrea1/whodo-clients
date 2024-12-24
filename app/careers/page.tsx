"use client";

import React, { useState } from "react";

const Careers = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    position: "",
    resume: null,
  });

  const [message, setMessage] = useState("");

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFormData({ ...formData, resume: e.target.files[0] });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulação de envio
    setMessage("Obrigado por enviar seu currículo! Analisaremos seu perfil.");
    setFormData({
      name: "",
      email: "",
      phone: "",
      position: "",
      resume: null,
    });
  };

  return (
    <div className="min-h-screen text-white flex flex-col items-center py-16 px-4">
      <h1 className="text-4xl font-bold mb-8 text-center">
        Faça parte da nossa equipe!
      </h1>
      <p className="text-lg text-gray-300 text-center max-w-2xl mb-12">
        Estamos sempre em busca de talentos incríveis. Preencha o formulário
        abaixo para se candidatar às nossas vagas.
      </p>

      {/* Formulário */}
      <form
        onSubmit={handleSubmit}
        className="bg-gray-800 bg-opacity-80 shadow-xl rounded-lg p-6 w-full max-w-md space-y-6 border border-gray-600"
      >
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-300">
            Nome Completo
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            required
            placeholder="Seu nome completo"
            className="mt-1 block w-full p-3 rounded-md bg-gray-700 text-gray-200 border border-gray-600 focus:ring-purple-500 focus:border-purple-500"
          />
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-300">
            Email
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            required
            placeholder="Seu email"
            className="mt-1 block w-full p-3 rounded-md bg-gray-700 text-gray-200 border border-gray-600 focus:ring-purple-500 focus:border-purple-500"
          />
        </div>

        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-gray-300">
            Telefone
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleInputChange}
            required
            placeholder="Seu telefone"
            className="mt-1 block w-full p-3 rounded-md bg-gray-700 text-gray-200 border border-gray-600 focus:ring-purple-500 focus:border-purple-500"
          />
        </div>

        <div>
          <label htmlFor="position" className="block text-sm font-medium text-gray-300">
            Posição Desejada
          </label>
          <select
            id="position"
            name="position"
            value={formData.position}
            onChange={handleInputChange}
            required
            className="mt-1 block w-full p-3 rounded-md bg-gray-700 text-gray-200 border border-gray-600 focus:ring-purple-500 focus:border-purple-500"
          >
            <option value="">Selecione uma posição</option>
            <option value="Desenvolvedor Frontend">Desenvolvedor Frontend</option>
            <option value="Desenvolvedor Backend">Desenvolvedor Backend</option>
            <option value="Designer UI/UX">Designer UI/UX</option>
            <option value="Gerente de Projetos">Gerente de Projetos</option>
          </select>
        </div>

        <div>
          <label htmlFor="resume" className="block text-sm font-medium text-gray-300">
            Envie seu Currículo (PDF)
          </label>
          <input
            type="file"
            id="resume"
            name="resume"
            accept=".pdf"
            onChange={handleFileChange}
            required
            className="mt-1 block w-full p-3 rounded-md bg-gray-700 text-gray-200 border border-gray-600 focus:ring-purple-500 focus:border-purple-500"
          />
        </div>

        <button
          type="submit"
          className="w-full py-3 px-6 bg-purple-600 text-white font-medium rounded-md hover:bg-purple-700 transition"
        >
          Enviar Currículo
        </button>
      </form>

      {/* Mensagem de Sucesso */}
      {message && (
        <p className="mt-6 text-green-400 font-semibold">{message}</p>
      )}
    </div>
  );
};

export default Careers;
