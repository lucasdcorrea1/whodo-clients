"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { FaInstagram, FaLinkedin } from "react-icons/fa";

const teamMembers = [
  {
    id: "lucas",
    name: "Lucas Damas Correa",
    role: "CEO",
    image: "/team/lucasdcorrea.png",
    instagram: "https://www.instagram.com/lucasdcorreabr",
    linkedin: "https://www.linkedin.com/in/lucas-damas",
  },
  {
    id: "kaio",
    name: "Kaio Lazaro",
    role: "CTO",
    image: "/team/kaio.jpg",
    instagram: "https://www.instagram.com/kaiofelipegl",
    linkedin: "https://www.linkedin.com/in/kaiofgl",
  },
  {
    id: "rene",
    name: "Rene Figueiredo",
    role: "CCO",
    image: "/team/rene.png",
    instagram: "https://www.instagram.com/_rene_figueiredo_",
    linkedin: "https://www.instagram.com/_rene_figueiredo_",
  },
  {
    id: "gabriel",
    name: "Gabriel Rui",
    role: "CMO",
    image: "/team/gabriel.png",
    instagram: "",
    linkedin: "",
  },
  {
    id: "andressa",
    name: "Andressa",
    role: "Product Manager",
    image: "/team/andressa.jpg",
    instagram: "https://www.instagram.com/andressahscipriano",
    linkedin:
      "https://www.linkedin.com/in/andressa-helena-de-souza-cipriano-60564a2a",
  },
  {
    id: "david",
    name: "David Barbosa Fernandes",
    role: "Developer Front-End",
    image: "/team/david.jpg",
    instagram: "https://www.instagram.com/daviidbarbossa",
    linkedin: "https://www.linkedin.com/in/david-barbosa-76b99a260",
  },
  {
    id: "rafael",
    name: "Rafael Veríssimo da Silva",
    role: "Developer Back-End",
    image: "/team/rafael01.jpg",
    instagram: "",
    linkedin: "",
  },
  {
    id: "gustavo",
    name: "Gustavo Soares",
    role: "Developer Full-Stack",
    image: "/team/gugu.jpg",
    instagram: "https://www.instagram.com/gustavo123th",
    linkedin: "https://www.linkedin.com/in/gustavo-soares-corr%C3%AAa-807669265",
  },
  {
    id: "vinicius",
    name: "Vinicius",
    role: "CloudArquiteto",
    image: "/team/vinicius.jpg",
    instagram: "https://www.instagram.com/gustavo123th",
    linkedin: "https://www.linkedin.com/in/gustavo-soares-corr%C3%AAa-807669265",
  },  {
    id: "luna",
    name: "Luna",
    role: "Suporte",
    image: "/team/luna.PNG",
    instagram: "https://www.instagram.com/gustavo123th",
    linkedin: "https://www.linkedin.com/in/gustavo-soares-corr%C3%AAa-807669265",
  },
];

const TeamSection = () => {
  const router = useRouter();

  const handleRedirect = (id: string) => {
    router.push(`/about/collab/${id}`);
  };

  return (
    <section className="flex flex-col items-center justify-center gap-10 pt-10 pb-12 px-6 lg:px-12 min-h-screen z-20 text-white">
      {/* Título da Seção */}
      <div className="flex flex-col items-center text-center mb-8">
        <h1 className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-purple-500">
          Whodo Stars
        </h1>
        <p className="text-gray-300 text-base sm:text-lg mt-4 max-w-3xl">
          Cada projeto que realizamos brilha com o talento e dedicação de nossa
          equipe. Conheça as estrelas que iluminam o caminho da Whodo e tornam
          nossos sonhos realidade.
        </p>
      </div>

      {/* Grade de Colaboradores */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-7xl">
        {teamMembers.map((member) => (
          <div
            key={member.id}
            onClick={() => handleRedirect(member.id)}
            className="relative flex flex-col items-center bg-gray-800 p-6 rounded-xl shadow-lg border border-gray-700 hover:shadow-2xl hover:border-yellow-400 transition-transform duration-300 cursor-pointer"
          >
            <div className="relative w-32 h-32 sm:w-36 sm:h-36 mb-4">
              <img
                src={member.image}
                alt={member.name}
                className="w-full h-full rounded-full object-cover border-4 border-yellow-400 shadow-md"
              />
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-white">
              {member.name}
            </h3>
            <p className="text-sm sm:text-base text-gray-400">{member.role}</p>
            <div className="mt-4 flex gap-4 z-20">
              {member.instagram && (
                <a
                  href={member.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-pink-500 hover:text-pink-300"
                  aria-label={`Instagram de ${member.name}`}
                  onClick={(e) => e.stopPropagation()}
                >
                  <FaInstagram className="w-6 h-6" />
                </a>
              )}
              {member.linkedin && (
                <a
                  href={member.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-500 hover:text-blue-300"
                  aria-label={`LinkedIn de ${member.name}`}
                  onClick={(e) => e.stopPropagation()}
                >
                  <FaLinkedin className="w-6 h-6" />
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TeamSection;
