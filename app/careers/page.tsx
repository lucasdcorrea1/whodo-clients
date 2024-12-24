"use client";

import React, { useState } from "react";

const Careers = () => {
  const [formData, setFormData] = useState<{
    name: string;
    email: string;
    phone: string;
    position: string;
    resume: File | null;
  }>({
    name: "",
    email: "",
    phone: "",
    position: "",
    resume: null,
  });

  const [message, setMessage] = useState("");

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFormData({ ...formData, resume: e.target.files[0] });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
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
    <div className="min-h-screen mb-12 text-white flex flex-col items-center py-16 px-4 relative z-[20]">
      {/* Título */}
      <h1 className="text-4xl font-bold mb-12 mt-20 text-center relative z-[20]">
        Faça parte da nossa equipe!
      </h1>
      <p className="text-lg text-gray-300 text-center max-w-2xl mb-12 relative z-[20]">
        Estamos sempre em busca de talentos incríveis. Preencha o formulário
        abaixo para se candidatar às nossas vagas.
      </p>

      {/* Formulário */}
      <form
        onSubmit={handleSubmit}
        className="bg-gray-800 shadow-lg rounded-lg p-6 w-full max-w-md space-y-6 relative z-[20]"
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
            className="mt-1 block w-full p-3 rounded-md bg-gray-700 text-gray-200 focus:ring-purple-500 focus:border-purple-500"
          />
        </div>

        {/* Botão de Upload */}
        <div>
          <label htmlFor="resume" className="block text-sm font-medium text-gray-300">
            Envie seu Currículo (PDF)
          </label>
          <div className="relative mt-2">
            <input
              type="file"
              id="resume"
              name="resume"
              accept=".pdf"
              onChange={handleFileChange}
              required
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-[21]"
            />
            <div className="w-full py-3 px-4 bg-gray-700 text-gray-300 rounded-lg text-center border border-gray-600 cursor-pointer transition-all hover:bg-gray-600 hover:border-gray-500">
              {formData.resume ? formData.resume.name : "Selecione um arquivo"}
            </div>
          </div>
        </div>

        {/* Botão de Enviar */}
        <button
          type="submit"
          className="w-full py-3 px-6 bg-gradient-to-r from-purple-600 to-purple-800 text-white font-medium rounded-md hover:opacity-90 transition relative z-[21]"
        >
          Enviar Currículo
        </button>
      </form>

      {/* Mensagem de Confirmação */}
      {message && (
        <p className="mt-6 text-green-400 font-semibold relative z-[21]">{message}</p>
      )}
    </div>
  );
};

export default Careers;
