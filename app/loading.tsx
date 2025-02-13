// app/loading.tsx (ou /app/(admin)/loading.tsx, dependendo de onde você quer esse loader)
"use client";

import Lottie from "lottie-react";
import astronautAnimation from "@/animations/astronaut.json";

export default function Loading() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[#030014]">
      <Lottie
        animationData={astronautAnimation}
        loop
        style={{ width: 300, height: 300 }}
      />
    </div>
  );
}
