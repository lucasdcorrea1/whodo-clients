"use client"

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useNotification } from "@/contexts/NotificationContext";
import { useAuth } from "@/contexts/AuthProvider";
import { loginUser } from "@/services/AdminService";
import styles from "./LoginForm.module.css";

const LoginForm = () => {
  const router = useRouter();
  const { showNotification } = useNotification();
  const { login } = useAuth();
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!formData.email || !formData.password) {
      showNotification("Por favor, preencha todos os campos.", "warning");
      return;
    }

    setLoading(true);

    try {
      const data = await loginUser(formData.email, formData.password);
      login(data.user); // Use data.user diretamente
      showNotification("Login realizado com sucesso!", "success");
      router.push("/"); // Redireciona após o login
    } catch (error: any) {
      showNotification(
        error.response?.data?.message || "Erro inesperado. Tente novamente.",
        "error"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <h2 className={styles.title}>Login</h2>
      <input
        type="email"
        name="email"
        value={formData.email}
        onChange={handleInputChange}
        placeholder="E-mail"
        className={styles.input}
        required
      />
      <input
        type="password"
        name="password"
        value={formData.password}
        onChange={handleInputChange}
        placeholder="Senha"
        className={styles.input}
        required
      />
      <button
        type="submit"
        className={styles.button}
        disabled={loading}
      >
        {loading ? "Carregando..." : "Entrar"}
      </button>
    </form>
  );
};

export default LoginForm;
