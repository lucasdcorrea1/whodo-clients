"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  slideInFromLeft,
  slideInFromRight,
  slideInFromTop,
} from "@/utils/motion";
import Image from "next/image";
import { log } from "console";

import Button from '@mui/material/Button';
import Snackbar, { SnackbarOrigin } from '@mui/material/Snackbar';


const LoginForm = () => {

  const [state, setState] = useState<string>('login');

  const handleState = (state: string) => {
    setState(state)
  }

  const handleButton = () => {
    console.log(`handle ${state}`);
  }

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      className="flex flex-row items-center justify-center px-20 mt-40 w-full z-[20]"
    >
            <motion.div
        variants={slideInFromRight(0.8)}
        className="w-full h-full flex justify-center items-center pe-10"
      >
        <Image
          src="/AWS_Cloud.svg"
          alt="work icons"
          height={400}
          width={400}
        />
      </motion.div>
      <motion.div
        variants={slideInFromTop}
      >
        <div className="h-full w-full flex flex-col gap-5 justify-center m-auto text-start ps-48 ">
          <form action="#" className="login">
            <h2>
              {
                {
                  login: 'Entrar',
                  register: 'Registrar-se',
                  recovery: 'Recuperar',
                }[state]
              }
            </h2>

            <div className="inputBox">
              <input className="field" type="text" placeholder="E-Mail" />
            </div>

            <div className="inputBox">
              {
                {
                  register: (<input className="field" type="text" placeholder="CPF/CNPJ" />),
                  recovery: (<></>),
                }[state]
              }
            </div>

            {state !== 'recovery' &&
              <>
                <div className="inputBox">
                  <input className="field" type="password" placeholder="Senha" />
                </div>
                <div className="inputBox">
                  <Button variant="text" onClick={() => handleButton()} className="submit" type="button" id="btn">conecte</Button>
                </div>
              </>
            }

            <div className="group">
              {state === 'login' &&
                <button onClick={() => handleState('recovery')}>Recuperação de Senha</button>
              }
              <button onClick={() => handleState(state === 'login' ? 'register' : 'login')}>{state === 'login' ? 'Registrar-se' : 'Entrar'}</button>
            </div>
          </form>
        </div>
      </motion.div>

    </motion.div>
  );
};

export default LoginForm;