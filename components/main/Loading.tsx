"use client";

import { useGlobalContext } from "@/contexts/GlobalContext";
import { Typography } from "@mui/material";

import loadingAnimation from "@/animations/astronaut.json";
import Lottie from "lottie-react";

const Loading = () => {
  const { loading } = useGlobalContext();

  if (!loading) return null;

  return (
    <div className="fixed inset-0 z-50 bg-gradient-to-br from-[#3b82f6]/30 to-[#8b5cf6]/30 backdrop-blur-lg flex items-center justify-center">
      <Lottie
        animationData={loadingAnimation}
        loop
        style={{ width: 200, height: 200 }}
      />
      <Typography fontWeight="bold" variant="h6" className="mt-4">
        Carregando dados<span className="dot-ellipsis">.</span>
      </Typography>
      <style jsx>{`
        .dot-ellipsis::after {
          content: '';
          display: inline-block;
          width: 1em;
          text-align: left;
          animation: ellipsis steps(4, end) 900ms infinite;
        }

        @keyframes ellipsis {
          0% {
            content: '';
          }
          25% {
            content: '.';
          }
          50% {
            content: '..';
          }
          75% {
            content: '...';
          }
        }
      `}</style>
    </div>
  );
};

export default Loading;
