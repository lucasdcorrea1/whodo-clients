import React from 'react';
import HeroLogin from "@/components/main/HeroLogin";

const Login = () => {

  return (
    <main className="h-full w-full">
      <div className="flex flex-col items-center justify-center min-h-screen">
        {/* Hero Section */}

        <HeroLogin />
      </div>
    </main>
  );
};

export default Login;
