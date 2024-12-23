import React from "react";
import LoginForm from "../sub/LoginForm";
import './styles.css';
import '../../app/globals.css';

const HeroLogin = () => {
  return (
    <div className="relative flex flex-col h-full w-full" id="about-me">
      <video
        autoPlay
        muted
        loop
        className="rotate-180 absolute top-[-340px]  h-full w-full left-0 z-[1]"
      >
        <source src="/blackhole.webm" type="video/webm" />
      </video>
      <LoginForm />
    </div>
  );
};

export default HeroLogin;
