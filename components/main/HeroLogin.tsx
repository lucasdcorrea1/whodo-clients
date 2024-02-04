import React from "react";
import LoginForm from "../sub/LoginForm";
import NavbarLogin from "./NavbarLogin";
import StarsCanvas from "@/components/main/StarBackground";
import './styles.css';
import '../../app/globals.css';

const HeroLogin = () => {

  return (
    <div className="relative flex flex-col h-full w-full" id="about-me">
         {/* <StarsCanvas /> */}
        <NavbarLogin/>
      
      <video
        autoPlay
        muted
        loop
        className="rotate-180 absolute top-[-400px]  h-full w-full left-0 z-[1]"
      >
        <source src="/blackhole.webm" type="video/webm" />
      </video>
      <LoginForm/>
    </div>
  );
};

export default HeroLogin;
