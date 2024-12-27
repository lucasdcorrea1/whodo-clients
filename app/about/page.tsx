import React from "react";
import HeroAbout from "@/components/main/HeroAbout";
import TeamSection from "@/components/main/TeamSection";

const AboutPage = () => {
  return (
    <main className="h-full w-full">
      <div className="flex flex-col items-center justify-center min-h-screen">
        {/* Hero Section */}
        <HeroAbout />
        <TeamSection/>
      </div>
    </main>
  );
};

export default AboutPage;
