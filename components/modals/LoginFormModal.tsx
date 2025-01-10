"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import Lottie from "lottie-react";
import loadingAnimation from "@/animations/loading.json";
import { useNotification } from "@/contexts/NotificationContext";
import { useAuth } from "@/contexts/AuthProvider";
import { FaUserCircle } from "react-icons/fa";
import styles from "./LoginForm.module.css";
import { loginUser, registerUser } from "@/services/authService";

const LoginFormModal = ({ onClose }: { onClose: () => void }) => {
  const { showNotification } = useNotification();
  const { login } = useAuth();
  const [state, setState] = useState<"login" | "register" | "recovery">("login");
  const [loading, setLoading] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 2;
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    cpfCnpj: "",
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleState = (newState: "login" | "register" | "recovery") => {
    setState(newState);
    setCurrentStep(1);
    setFormData({ name: "", email: "", password: "", cpfCnpj: "" });
  };

  const handleNextStep = () => {
    if (currentStep === 1) {
      if (!formData.name || !formData.email) {
        showNotification("Por favor, preencha todos os campos obrigatórios.", "warning");
        return;
      }
      setCurrentStep(2);
    }
  };

const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();

  if (state === "login" && (!formData.email || !formData.password)) {
    showNotification("Por favor, preencha todos os campos.", "warning");
    return;
  }

  if (state === "register" && currentStep === 2 && (!formData.password || !formData.cpfCnpj)) {
    showNotification("Por favor, preencha todos os campos.", "warning");
    return;
  }

  if (state === "recovery" && !formData.email) {
    showNotification("Por favor, preencha o e-mail.", "warning");
    return;
  }

  setLoading(true);

  try {
    let response;

    if (state === "login") {
      // Faz a chamada para login
      response = await loginUser(formData.email, formData.password);
      console.log("Login response:", response); // Log detalhado da resposta

      if (response?.data?.token) {
        const { token, user } = response.data;

        // Salva o token e autentica o usuário
        localStorage.setItem("token", token);
        login(user);

        showNotification("Login realizado com sucesso!", "success");
        onClose();
        return;
      } else {
        throw new Error("Resposta inesperada do servidor.");
      }
    } else if (state === "register" && currentStep === 2) {
      // Faz a chamada para registro
      response = await registerUser(
        formData.name,
        formData.email,
        formData.password,
        formData.cpfCnpj
      );
      console.log("Register response:", response); // Log detalhado da resposta

      if (response?.data) {
        showNotification("Registro realizado com sucesso!", "success");
        handleState("login");
        return;
      } else {
        throw new Error("Erro ao realizar registro.");
      }
    } else if (state === "recovery") {
      console.log("Recuperação de senha iniciada para:", formData.email);
      showNotification(
        `Instruções de recuperação enviadas para: ${formData.email}`,
        "success"
      );
      handleState("login");
      return;
    }
  } catch (error: any) {
    console.error("Erro capturado:", error); // Log detalhado do erro

    const errorMessage =
      error?.response?.data?.message || "Erro inesperado. Tente novamente.";
    showNotification(`Erro: ${errorMessage}`, "error");
  } finally {
    setLoading(false);
  }
};


  return (
    <motion.div
      className="fixed inset-0 flex items-center justify-center bg-black/50 backdrop-blur-lg z-50"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        className="relative w-full max-w-md bg-gradient-to-b from-[#1f1f38] to-[#13132a] p-6 rounded-lg shadow-lg text-white"
        initial={{ scale: 0.9 }}
        animate={{ scale: 1 }}
        exit={{ scale: 0.9 }}
      >
        {/* Botão para fechar */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-400 hover:text-white text-2xl focus:outline-none"
          aria-label="Fechar"
        >
          ✖
        </button>

        <div className="flex flex-col items-center mb-4">
          <FaUserCircle className="text-4xl text-gray-200 mb-2" />
          <h2 className="text-lg font-semibold">
            {state === "register"
              ? "Crie sua conta"
              : state === "recovery"
              ? "Recupere sua senha"
              : "Faça login"}
          </h2>
        </div>

        {state === "register" && (
          <div className="w-full flex items-center justify-between mb-4">
            {[...Array(totalSteps)].map((_, index) => (
              <div
                key={index}
                className={`h-2 flex-1 rounded-full ${
                  currentStep > index ? "bg-blue-500" : "bg-gray-600"
                } mx-1 transition-all duration-300`}
              />
            ))}
          </div>
        )}

        {loading ? (
          <Lottie animationData={loadingAnimation} loop className="w-40 h-40 mx-auto" />
        ) : (
          <form className="w-full flex flex-col gap-4" onSubmit={handleSubmit}>
            {state === "login" && (
              <>
                <input
                  name="email"
                  className={styles.field}
                  type="email"
                  placeholder="E-Mail"
                  value={formData.email}
                  onChange={handleInputChange}
                />
                <input
                  name="password"
                  className={styles.field}
                  type="password"
                  placeholder="Senha"
                  value={formData.password}
                  onChange={handleInputChange}
                />
                <button type="submit" className={styles.buttonPrimary}>
                  Entrar
                </button>
              </>
            )}

            {state === "register" && currentStep === 1 && (
              <>
                <input
                  name="name"
                  className={styles.field}
                  type="text"
                  placeholder="Nome"
                  value={formData.name}
                  onChange={handleInputChange}
                />
                <input
                  name="email"
                  className={styles.field}
                  type="email"
                  placeholder="E-Mail"
                  value={formData.email}
                  onChange={handleInputChange}
                />
                <button
                  type="button"
                  className={styles.buttonPrimary}
                  onClick={handleNextStep}
                >
                  Próxima etapa
                </button>
                <button
                  type="button"
                  className={styles.groupButton}
                  onClick={() => handleState("login")}
                >
                  Voltar
                </button>
              </>
            )}

            {state === "register" && currentStep === 2 && (
              <>
                <input
                  name="cpfCnpj"
                  className={styles.field}
                  type="text"
                  placeholder="CPF/CNPJ"
                  value={formData.cpfCnpj}
                  onChange={handleInputChange}
                />
                <input
                  name="password"
                  className={styles.field}
                  type="password"
                  placeholder="Senha"
                  value={formData.password}
                  onChange={handleInputChange}
                />
                <button type="submit" className={styles.buttonPrimary}>
                  Finalizar registro
                </button>
                <button
                  type="button"
                  className={styles.groupButton}
                  onClick={() => setCurrentStep(1)}
                >
                  Voltar
                </button>
              </>
            )}

            {state === "recovery" && (
              <>
                <input
                  name="email"
                  className={styles.field}
                  type="email"
                  placeholder="E-Mail"
                  value={formData.email}
                  onChange={handleInputChange}
                />
                <button type="submit" className={styles.buttonPrimary}>
                  Enviar instruções
                </button>
                <button
                  type="button"
                  className={styles.groupButton}
                  onClick={() => handleState("login")}
                >
                  Voltar
                </button>
              </>
            )}
          </form>
        )}

        <div className="mt-3 flex flex-col gap-1 text-sm text-gray-300">
          {state === "login" && (
            <>
              <button
                type="button"
                className="hover:underline"
                onClick={() => handleState("register")}
              >
                Não tem uma conta? Registre-se
              </button>
              <button
                type="button"
                className="hover:underline"
                onClick={() => handleState("recovery")}
              >
                Esqueceu a senha? Recuperar
              </button>
            </>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
};

export default LoginFormModal;
