import React from "react";
import HeroContent from "../sub/HeroContent";

const Hero = () => {
  return (
    <div className="relative w-full h-screen pt-24 pb-12">
      <video
        autoPlay
        muted
        loop
        className="absolute w-full h-auto pointer-events-none hidden md:block" // Esconde o vídeo em telas pequenas
        style={{
          position: "absolute",
          zIndex: 1,
          transform: "rotate(180deg) scale(1.2)", // Gira e ajusta escala
          left: "50%",
          top: "9.5%", // Ajuste para posicionar um pouco acima da metade
          transformOrigin: "center",
          translate: "-50% -50%", // Centraliza o vídeo
          minWidth: "100%", // Garante largura total
          minHeight: "100%", // Garante altura total
          objectFit: "cover", // Mantém a proporção enquanto cobre o container
        }}
      >
        <source src="/blackhole.webm" type="video/webm" />
      </video>
      <HeroContent />
    </div>
  );
};

export default Hero;
