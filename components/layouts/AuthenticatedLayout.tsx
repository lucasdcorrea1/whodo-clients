"use client";

import React from "react";
import Sidebar from "@/components/main/Sidebar";
import { useAuth } from "@/contexts/AuthProvider";

const AuthenticatedLayout = ({ children }: { children: React.ReactNode }) => {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return <div>Carregando...</div>; // Exibe enquanto autenticação é carregada
  }

  return (
    <div className="flex">
      {isAuthenticated && <Sidebar />}
      <div className="flex-grow">{children}</div>
    </div>
  );
};

export default AuthenticatedLayout;
