import React from "react";
import HeroAbout from "@/components/main/HeroAbout";
import Encryption from "@/components/main/Encryption";
import Products from "@/components/main/Projects";
import TeamSection from "@/components/main/TeamSection";

const AboutPage = () => {
  return (
    <main className="h-full w-full">
      <div className="flex flex-col items-center justify-center min-h-screen">
        {/* Hero Section */}
        <HeroAbout />
        <Products/>
        <TeamSection/>
        <Encryption/>
      </div>
    </main>
  );
};

export default AboutPage;
