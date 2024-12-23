"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { slideInFromTop } from "@/utils/motion";
import { useNotification } from "@/contexts/NotificationContext";
import { useAuth } from "@/contexts/AuthProvider";
import { FaUserCircle } from "react-icons/fa";
import styles from "./LoginForm.module.css";

const LoginForm = () => {
  const router = useRouter();
  const { showNotification } = useNotification();
  const { login } = useAuth();
  const [state, setState] = useState("login");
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

  type FormState = "login" | "register" | "recovery";
  const handleState = (newState:  FormState) => {
    setState(newState);
    resetForm();
  };

  const handleSubmit = async (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();

    if (state === "register") {
      if (!formData.name || !formData.email || !formData.password || !formData.cpfCnpj) {
        showNotification("Por favor, preencha todos os campos obrigatórios.", "warning");
        return;
      }
      await registerUser();
    } else if (state === "login") {
      if (!formData.email || !formData.password) {
        showNotification("Por favor, preencha o e-mail e a senha.", "warning");
        return;
      }
      await loginUser();
    }
  };

  const loginUser = async () => {
    try {
      const response = await fetch(
        "https://dolphin-app-drk83.ondigitalocean.app/api/v1/auth/login",
        {
          method: "POST",
          headers: {
            accept: "*/*",
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: formData.email,
            password: formData.password,
          }),
        }
      );

      if (response.ok) {
        const data = await response.json();
        login(data.data.user);
        localStorage.setItem("token", data.data.token);
        showNotification("Login realizado com sucesso!", "success");
        router.push("/");
      } else {
        const errorData = await response.json();
        showNotification(`Erro: ${errorData.message || "Falha no login"}`, "error");
      }
    } catch {
      showNotification("Erro ao realizar o login. Tente novamente.", "error");
    }
  };

  const registerUser = async () => {
    try {
      const response = await fetch(
        "https://dolphin-app-drk83.ondigitalocean.app/api/v1/user",
        {
          method: "POST",
          headers: {
            accept: "*/*",
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name: formData.name,
            email: formData.email,
            password: formData.password,
            CpfCnpj: formData.cpfCnpj,
          }),
        }
      );

      if (response.ok) {
        showNotification("Usuário registrado com sucesso!", "success");
        handleState("login");
      } else {
        const errorData = await response.json();
        showNotification(`Erro: ${errorData.message || "Falha no registro"}`, "error");
      }
    } catch {
      showNotification("Erro ao registrar o usuário. Tente novamente.", "error");
    }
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

        <div className="mt-2 text-center text-xs text-gray-400">
          {state === "login" && (
            <>
              <span>Não tem uma conta? </span>
              <button
                className="text-purple-500 font-medium hover:underline focus:outline-none focus:ring-2 focus:ring-purple-300"
                onClick={() => handleState("register")}
              >
                Registrar-se
              </button>
              <span className="mx-1">|</span>
              <button
                className="text-purple-500 font-medium hover:underline focus:outline-none focus:ring-2 focus:ring-purple-300"
                onClick={() => handleState("recovery")}
              >
                Recuperar senha
              </button>
            </>
          )}
          {state === "register" && (
            <>
              <span>Já tem uma conta? </span>
              <button
                className="text-purple-500 font-medium hover:underline focus:outline-none focus:ring-2 focus:ring-purple-300"
                onClick={() => handleState("login")}
              >
                Entrar
              </button>
            </>
          )}
          {state === "recovery" && (
            <>
              <span>Lembrou sua senha? </span>
              <button
                className="text-purple-500 font-medium hover:underline focus:outline-none focus:ring-2 focus:ring-purple-300"
                onClick={() => handleState("login")}
              >
                Entrar
              </button>
            </>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
};

export default LoginForm;
