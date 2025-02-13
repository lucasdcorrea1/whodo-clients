"use client";

import React from "react";
import Sidebar from "@/components/main/Sidebar";
import { useAuth } from "@/contexts/AuthProvider";
import Loading from "../main/Loading";

const AuthenticatedLayout = ({ children }: { children: React.ReactNode }) => {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return <div>Carregando...</div>; // Exibe enquanto autenticação é carregada
  }
  
  return (
    <div className="flex w-full">
      <Loading />
      {isAuthenticated && <Sidebar />}
      <div className="flex-grow w-4/5">{children}</div>
    </div>
  );
};

export default AuthenticatedLayout;
