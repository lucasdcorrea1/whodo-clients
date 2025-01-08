"use client";

import React, { useState, useEffect } from "react";
import StarsCanvas from "@/components/main/StarBackground";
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
    }, 1000);

    return () => clearTimeout(timeout);
  }, []);

  return (
    <html lang="en">
      <body className="bg-[#030014] text-white overflow-x-hidden">
        <AuthProvider>
          <NotificationProvider>
            <StarsCanvas />
            {isLoading ? (
              <div className="flex items-center justify-center min-h-screen bg-[#030014]">
                <Lottie
                  animationData={loadingAnimation}
                  loop
                  autoPlay
                  className="w-48 h-48 sm:w-64 sm:h-64"
                />
              </div>
            ) : (
              <main className="mt-16 px-4 sm:px-8">
                <Navbar />
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                  {children}
                </div>
                <Footer />
              </main>
            )}
          </NotificationProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
