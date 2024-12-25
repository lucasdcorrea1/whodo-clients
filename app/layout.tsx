import React from "react";
import AuthenticatedLayout from "@/components/layouts/AuthenticatedLayout";
import StarsCanvas from "@/components/main/StarBackground";
import Footer from "@/components/main/Footer";
import Navbar from "@/components/main/Navbar";
import { AuthProvider } from "@/contexts/AuthProvider";
import { NotificationProvider } from "@/contexts/NotificationContext";
import "./globals.css";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-[#030014] overflow-y-scroll overflow-x-hidden">
        <AuthProvider>
          <NotificationProvider>
            <StarsCanvas />
            <Navbar />
            {/* Certifique-se de que este é um Client Component */}
            <AuthenticatedLayout>{children}</AuthenticatedLayout>
            <Footer />
          </NotificationProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
