"use client";

import React, { createContext, useContext, useState, ReactNode, useEffect } from "react";

// Definição da interface do Usuário
interface User {
  name: string;
  email: string; // Caso precise armazenar o e-mail
}

// Tipos para o contexto de autenticação
interface AuthContextType {
  user: User | null;
  login: (user: User) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);

  // Carregar dados do usuário armazenado ao inicializar
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  // Função para fazer login
  const login = (user: User) => {
    localStorage.setItem("user", JSON.stringify(user)); // Armazena no localStorage
    setUser(user); // Atualiza o estado global
  };

  // Função para fazer logout
  const logout = () => {
    localStorage.removeItem("user"); // Remove do localStorage
    setUser(null); // Limpa o estado global
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// Hook personalizado para usar o AuthContext
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
