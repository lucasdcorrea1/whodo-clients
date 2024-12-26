"use client";

import React, { useState, useEffect } from "react";
import AuthenticatedLayout from "@/components/layouts/AuthenticatedLayout";
import dynamic from 'next/dynamic'
const StarsCanvas = dynamic(
  () => import("@/components/main/StarBackground"),
  { ssr: false }
)
import Footer from "@/components/main/Footer";
import Navbar from "@/components/main/Navbar";
import { AuthProvider } from "@/contexts/AuthProvider";
import { NotificationProvider } from "@/contexts/NotificationContext";
import Lottie from "lottie-react";
import loadingAnimation from "@/animations/astronaut.json";
import "./globals.css";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setIsLoading(false);
    }, 2000); // Ajuste o tempo conforme necessário

    return () => clearTimeout(timeout);
  }, []);

  return (
    <html lang="en">
      <body className="bg-[#030014] overflow-y-scroll overflow-x-hidden">
        <AuthProvider>
          <NotificationProvider>
            <StarsCanvas />
            <Navbar />
            {isLoading ? (
              <div className="flex items-center justify-center min-h-screen">
                <Lottie animationData={loadingAnimation} loop autoPlay className="w-64 h-64" />
              </div>
            ) : (
              <>
                <AuthenticatedLayout>{children}</AuthenticatedLayout>
                <Footer />
              </>
            )}
          </NotificationProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
