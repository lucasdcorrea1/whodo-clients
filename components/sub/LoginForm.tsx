"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { slideInFromTop } from "@/utils/motion";
import { useNotification } from "@/contexts/NotificationContext";
import { useAuth } from "@/contexts/AuthProvider";
import { FaUserCircle } from "react-icons/fa";
import styles from "./LoginForm.module.css";
import { loginUser, registerUser, clearAuthData } from "@/services/authService";

const LoginForm = () => {
  const router = useRouter();
  const { showNotification } = useNotification();
  const { login, logout } = useAuth();
  const [state, setState] = useState<"login" | "register" | "recovery">("login");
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

  const resetForm = () => {
    setFormData({ name: "", email: "", password: "", cpfCnpj: "" });
  };

  const handleState = (newState: "login" | "register" | "recovery") => {
    setState(newState);
    resetForm();
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      if (state === "register") {
        if (
          !formData.name ||
          !formData.email ||
          !formData.password ||
          !formData.cpfCnpj
        ) {
          showNotification(
            "Por favor, preencha todos os campos obrigatórios.",
            "warning"
          );
          return;
        }
        await handleRegister();
      } else if (state === "login") {
        if (!formData.email || !formData.password) {
          showNotification("Por favor, preencha o e-mail e a senha.", "warning");
          return;
        }
        await handleLogin();
      }
    } catch (error: any) {
      const errorMessage =
        error.response?.data?.message || "Erro inesperado. Tente novamente.";
      showNotification(`Erro: ${errorMessage}`, "error");
    }
  };

  const handleLogin = async () => {
    const data = await loginUser(formData.email, formData.password);
    login(data.data.user); // Atualiza o contexto de autenticação
    showNotification("Login realizado com sucesso!", "success");
    router.push("/");
  };

  const handleRegister = async () => {
    await registerUser(
      formData.name,
      formData.email,
      formData.password,
      formData.cpfCnpj
    );
    showNotification("Usuário registrado com sucesso!", "success");
    handleState("login");
  };

  const handleLogout = () => {
    clearAuthData(); // Limpa token e usuário da memória
    logout(); // Atualiza o contexto de autenticação
    router.push("/");
    showNotification("Você saiu com sucesso!", "info");
  };

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      className={`relative flex items-center justify-center h-screen w-screen bg-[#030014] overflow-hidden ${styles.loginPage}`}
    >
      <video
        autoPlay
        muted
        loop
        className="absolute top-0 left-0 w-full h-full object-cover z-[-1]"
      >
        <source src="/blackhole.webm" type="video/webm" />
      </video>
      <motion.div
        variants={slideInFromTop}
        className={styles.formContainer}
      >
        <div className="flex flex-col items-center mb-3">
          <FaUserCircle className="text-purple-500 text-xl" />
          <h2 className="text-sm font-semibold text-gray-200 mt-1">
            {state === "register"
              ? "Crie sua conta"
              : state === "recovery"
              ? "Recupere sua senha"
              : "Faça login"}
          </h2>
        </div>

        <form className="w-full flex flex-col gap-1" onSubmit={handleSubmit}>
          {state === "register" && (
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
                name="cpfCnpj"
                className={styles.field}
                type="text"
                placeholder="CPF/CNPJ"
                value={formData.cpfCnpj}
                onChange={handleInputChange}
              />
            </>
          )}
          <input
            name="email"
            className={styles.field}
            type="email"
            placeholder="E-Mail"
            value={formData.email}
            onChange={handleInputChange}
          />
          {state !== "recovery" && (
            <input
              name="password"
              className={styles.field}
              type="password"
              placeholder="Senha"
              value={formData.password}
              onChange={handleInputChange}
            />
          )}
          <button
            type="submit"
            className={styles.buttonPrimary}
          >
            {state === "register"
              ? "Registrar-se"
              : state === "recovery"
              ? "Recuperar Senha"
              : "Entrar"}
          </button>
        </form>
      </motion.div>
    </motion.div>
  );
};

export default LoginForm;
