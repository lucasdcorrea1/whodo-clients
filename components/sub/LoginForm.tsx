"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import Lottie from "lottie-react";
import loadingAnimation from "@/animations/loading.json";
import { slideInFromTop } from "@/utils/motion";
import { useNotification } from "@/contexts/NotificationContext";
import { useAuth } from "@/contexts/AuthProvider";
import { FaUserCircle } from "react-icons/fa";
import styles from "./LoginForm.module.css";
import { loginUser, registerUser } from "@/services/authService";

const LoginForm = () => {
  const router = useRouter();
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
    setLoading(true);

    // Adiciona um timeout antes de executar os métodos principais
    setTimeout(async () => {
      try {
        if (state === "login") {
          if (!formData.email || !formData.password) {
            showNotification("Por favor, preencha todos os campos.", "warning");
            setLoading(false);
            return;
          }
          const data = await loginUser(formData.email, formData.password);
          login(data.data.user);
          showNotification("Login realizado com sucesso!", "success");
        } else if (state === "register" && currentStep === 2) {
          if (!formData.password || !formData.cpfCnpj) {
            showNotification("Por favor, preencha todos os campos.", "warning");
            setLoading(false);
            return;
          }
          await registerUser(
            formData.name,
            formData.email,
            formData.password,
            formData.cpfCnpj
          );
          showNotification("Registro realizado com sucesso!", "success");
          handleState("login");
        } else if (state === "recovery") {
          if (!formData.email) {
            showNotification("Por favor, preencha o e-mail.", "warning");
            setLoading(false);
            return;
          }
          showNotification(
            `Instruções de recuperação enviadas para: ${formData.email}`,
            "success"
          );
          handleState("login");
        }

        setTimeout(() => {
          setLoading(false);
          router.push("/");
        }, 5000); // Tempo para o redirecionamento após a execução principal
      } catch (error: any) {
        const errorMessage =
          error.response?.data?.message || "Erro inesperado. Tente novamente.";
        showNotification(`Erro: ${errorMessage}`, "error");
        setLoading(false);
      }
    }, 3000); // Aguarda 2 segundos antes de executar a lógica principal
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
        className={`${styles.formContainer} max-w-sm w-full p-6`}
      >
        <div className="flex flex-col items-center mb-4">
          <FaUserCircle className="text-4xl text-gray-200 mb-2" />
          <h2 className="text-lg font-semibold text-gray-200">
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
          <form className="w-full flex flex-col gap-2" onSubmit={handleSubmit}>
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
              </>
            )}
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
          </form>
        )}

        <div className="mt-3 flex flex-col gap-1 text-xs text-gray-300">
          {state === "login" && (
            <>
              <button
                type="button"
                className={styles.groupButton}
                onClick={() => handleState("register")}
              >
                Não tem uma conta? Registre-se
              </button>
              <button
                type="button"
                className={styles.groupButton}
                onClick={() => handleState("recovery")}
              >
                Esqueceu a senha? Recuperar
              </button>
            </>
          )}
          {state === "register" && (
            <button
              type="button"
              className={styles.groupButton}
              onClick={() => handleState("login")}
            >
              Já tem uma conta? Faça login
            </button>
          )}
          {state === "recovery" && (
            <button
              type="button"
              className={styles.groupButton}
              onClick={() => handleState("login")}
            >
              Voltar ao login
            </button>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
};

export default LoginForm;
