"use client";

import React from "react";

const teamMembers = [
  {
    name: "Lucas Damas Correa",
    role: "CIO",
    image: "/team/lucasdcorrea.png",
  },
  {
    name: "Kaio Lazaro",
    role: "CTO",
    image: "/team/kaio.png",
  },
  {
    name: "Rene Figueiredo",
    role: "CCO",
    image: "/team/rene.png",
  },
  {
    name: "Gabriel Rui",
    role: "CMO",
    image: "/team/gabriel.png",
  },
  {
    name: "Andressa",
    role: "Coordenadora de Produto",
    image: "/team/andressa.jpg",
  },
  {
    name: "David Barbosa Fernandes",
    role: "developer front-end",
    image: "/team/david.jpg",
  },
  {
    name: "Rafael Veríssimo da Silva",
    role: "developer back-end",
    image: "/team/rafael01.jpg",
  },
  {
    name: "Gustaro Soares",
    role: "developer full-stack",
    image: "/team/gugu.jpg",
  }
];

const TeamSection = () => {
  return (
    <section className="flex flex-col items-center justify-center gap-10 pt-10 pb-12 px-6 lg:px-12 min-h-screen text-white">
      {/* Título da Seção */}
      <div className="flex flex-col items-center text-center mb-8">
        <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500">
          Nossa Equipe
        </h1>
        <p className="text-gray-400 text-base sm:text-lg mt-2 max-w-2xl">
          Uma equipe dedicada a transformar desafios em soluções. Conheça os especialistas que impulsionam nossos projetos.
        </p>
      </div>

      {/* Grade de Colaboradores */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-6xl">
        {teamMembers.map((member, index) => (
          <div
            key={index}
            className="flex flex-col items-center bg-gray-800 p-6 rounded-lg shadow-md border border-gray-700 hover:shadow-lg hover:border-purple-500 transition-transform duration-300"
          >
            <div className="relative w-28 h-28 sm:w-32 z-20 sm:h-32 mb-4">
              <img
                src={member.image}
                alt={member.name}
                className="w-full h-full rounded-full object-cover border-4 border-purple-500 shadow-md"
              />
            </div>
            <h3 className="text-lg sm:text-xl font-semibold text-white">
              {member.name}
            </h3>
            <p className="text-sm sm:text-base text-gray-400">
              {member.role}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TeamSection;
