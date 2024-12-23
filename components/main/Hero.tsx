import React from "react";
import HeroContent from "../sub/HeroContent";

const Hero = () => {
  return (
    <div className="relative flex flex-col items-center justify-center w-full min-h-screen" id="about-me">
      <video
        autoPlay
        muted
        loop
        className="absolute inset-0 h-full w-full object-cover z-[-1]"
      >
        <source src="/blackhole.webm" type="video/webm" />
      </video>
      <HeroContent />
    </div>
  );
};

export default Hero;
