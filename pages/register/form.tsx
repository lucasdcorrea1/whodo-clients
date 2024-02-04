import React from 'react';
import { Inter } from "next/font/google";
import HeroLogin from "@/components/main/HeroLogin";

import "../../app/globals.css";
const inter = Inter({ subsets: ["latin"] });

const Register = () => {
  return (
      <section className={`${inter.className} bg-[#030014] overflow-y-scroll overflow-x-hidden`}>
         <HeroLogin/>
      </section>
    
  );
}

export default Register;