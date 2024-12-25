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
  isAuthenticated: boolean;
  login: (user: User) => void;
  logout: () => void;
  isLoading: boolean; // Para indicar o estado de carregamento
  error: string | null; // Para armazenar erros
}

const AuthContext = createContext<AuthContextType | null>(null);

// Helper para manipular armazenamento
const STORAGE_KEY = "user";

const getUserFromStorage = (): User | null => {
  try {
    const storedUser = localStorage.getItem(STORAGE_KEY);
    return storedUser ? JSON.parse(storedUser) : null;
  } catch (error) {
    console.error("Erro ao carregar o usuário do armazenamento:", error);
    return null;
  }
};

const saveUserToStorage = (user: User) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
  } catch (error) {
    console.error("Erro ao salvar o usuário no armazenamento:", error);
  }
};

const removeUserFromStorage = () => {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error("Erro ao remover o usuário do armazenamento:", error);
  }
};

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Carregar dados do usuário armazenado ao inicializar
  useEffect(() => {
    try {
      const storedUser = getUserFromStorage();
      if (storedUser) {
        setUser(storedUser);
      }
    } catch (e) {
      setError("Erro ao carregar os dados do usuário.");
    } finally {
      setIsLoading(false); // Conclui o estado de carregamento
    }
  }, []);

  // Função para fazer login
  const login = (user: User) => {
    try {
      saveUserToStorage(user); // Armazena no localStorage
      setUser(user); // Atualiza o estado global
      setError(null); // Limpa erros anteriores
    } catch (e) {
      setError("Erro ao fazer login.");
    }
  };

  // Função para fazer logout
  const logout = () => {
    try {
      removeUserFromStorage(); // Remove do localStorage
      setUser(null); // Limpa o estado global
      setError(null); // Limpa erros anteriores
    } catch (e) {
      setError("Erro ao fazer logout.");
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        login,
        logout,
        isLoading,
        error,
      }}
    >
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
