"use client";

import { createContext, useContext, ReactNode, useState } from "react";
import { Snackbar, Alert, Backdrop, CircularProgress } from "@mui/material";

// Tipagem do contexto global
interface GlobalContextType {
  loading: boolean;
  showLoading: () => void;
  hideLoading: () => void;
}

const GlobalContext = createContext<GlobalContextType | null>(null);

export const GlobalProvider = ({ children }: { children: ReactNode }) => {
  const [loading, setLoading] = useState(false);

  const showLoading = () => setLoading(true);
  const hideLoading = () => setLoading(false);

  return (
    <GlobalContext.Provider
      value={{
        loading,
        showLoading,
        hideLoading,
      }}
    >
      {children}
    </GlobalContext.Provider>
  );
};

export const useGlobalContext = (): GlobalContextType => {
  const context = useContext(GlobalContext);
  if (!context) {
    throw new Error("useGlobalContext must be used within a GlobalProvider");
  }
  return context;
};
