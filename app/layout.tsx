// app/layout.tsx (ou RootLayout)
import React from "react";
import StarsCanvas from "@/components/main/StarBackground";
import Footer from "@/components/main/Footer";
import { AuthProvider } from "@/contexts/AuthProvider";
import { NotificationProvider } from "@/contexts/NotificationContext";
import "./globals.css";
import AuthenticatedLayout from "@/components/layouts/AuthenticatedLayout";
import { GlobalProvider } from "@/contexts/GlobalContext";

// Importa o Navbar dinamicamente, desabilitando o SSR:
import Navbar from "@/components/main/Navbar";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-[#030014] text-white overflow-x-hidden">
        <GlobalProvider>
          <AuthProvider>
            <NotificationProvider>
              <StarsCanvas />
              <Navbar />
              <main className="sm:px-8">
                <AuthenticatedLayout>{children}</AuthenticatedLayout>
                <Footer />
              </main>
            </NotificationProvider>
          </AuthProvider>
        </GlobalProvider>
      </body>
    </html>
  );
}
