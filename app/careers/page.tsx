"use client";

import React, { useState } from "react";

const Careers = () => {
  const [formData, setFormData] = useState<{
    name: string;
    email: string;
    phone: string;
    position: string;
    resume: File | null; // Corrigido para aceitar `File` ou `null`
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
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center py-16 px-4">
      <h1 className="text-4xl font-bold mb-8 text-center">
        Faça parte da nossa equipe!
      </h1>
      <p className="text-lg text-gray-300 text-center max-w-2xl mb-12">
        Estamos sempre em busca de talentos incríveis. Preencha o formulário
        abaixo para se candidatar às nossas vagas.
      </p>
      <form
        onSubmit={handleSubmit}
        className="bg-gray-800 shadow-lg rounded-lg p-6 w-full max-w-md space-y-6"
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
        {/* Outros campos do formulário */}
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
            className="mt-1 block w-full p-3 rounded-md bg-gray-700 text-gray-200 focus:ring-purple-500 focus:border-purple-500"
          />
        </div>
        <button
          type="submit"
          className="w-full py-3 px-6 bg-purple-600 text-white font-medium rounded-md hover:bg-purple-700 transition"
        >
          Enviar Currículo
        </button>
      </form>
      {message && <p className="mt-6 text-green-400 font-semibold">{message}</p>}
    </div>
  );
};

export default Careers;
