import React from "react";
import LoginForm from "../sub/LoginForm";
import '../../app/globals.css';

const HeroLogin = () => {
  return (
    <div className="relative flex flex-col h-full w-full" id="about-me">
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
          top: "10%",
          transformOrigin: "center",
          translate: "-50% -50%", // Centraliza o vídeo
        }}
      >
        <source src="/blackhole.webm" type="video/webm" />
      </video>
      <LoginForm />
    </div>
  );
};

export default HeroLogin;
