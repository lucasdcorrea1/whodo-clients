import React from "react";
import HeroAbout from "@/components/main/HeroAbout";

const About = () => {
  return (
    <main className="h-full w-full">
      <div className="flex flex-col items-center justify-center min-h-screen">
        {/* Hero Section */}
        <HeroAbout />
      </div>
    </main>
  );
};

export default About;
