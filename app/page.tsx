"use client";

import React, { useState, useEffect } from "react";
import Encryption from "../components/main/Encryption";
import Hero from "../components/main/Hero";
import Projects from "../components/main/Projects";
import Products from "../components/main/Products";
import Subscriptions from "../components/main/Subscriptions";

export default function Home() {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true); // Define que o cliente assumiu o controle.
  }, []);

  // Renderiza um fallback vazio até que o cliente assuma o controle.
  if (!isClient) {
    return <div suppressHydrationWarning />;
  }

  return (
    <main id="home" className="h-full w-full">
      <div className="flex flex-col">
          <Hero />
          <Subscriptions/>
          <Products />
          {/* <Projects /> */}
          <Encryption />
      </div>
    </main>
  );
}
