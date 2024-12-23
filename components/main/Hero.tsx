import React from "react";
import HeroContent from "../sub/HeroContent";

const Hero = () => {
  return (
    <div className="relative w-full h-full pt-24 pb-12">
      <video
        autoPlay
        muted
        loop
        className="absolute inset-0 h-full w-full pointer-events-none"
        style={{
          position: "absolute",
          zIndex: 1,
          transform: "rotate(180deg) scale(1.2)", // Gira e ajusta escala
          left: "50%",
          top: "11%",
          transformOrigin: "center",
          translate: "-50% -50%", // Centraliza o vídeo
        }}
      >
        <source src="/blackhole.webm" type="video/webm" />
      </video>
      <HeroContent />
    </div>
  );
};

export default Hero;
