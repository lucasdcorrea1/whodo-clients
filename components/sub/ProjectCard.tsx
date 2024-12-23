import Image from "next/image";
import React from "react";

interface Props {
  src: string;
  title: string;
  description: string;
}

const ProjectCard = ({ src, title, description }: Props) => {
  return (
    <div className="w-full max-w-sm flex flex-col items-center justify-between bg-[#1a1a2c] rounded-lg shadow-md border border-[#2A0E61] p-6 mx-auto transition-transform hover:scale-105">
      {/* Imagem do Projeto */}
      <Image
        src={src}
        alt={title}
        width={200}
        height={200}
        className="object-contain mb-4"
      />

      {/* Conteúdo */}
      <div className="text-center">
        <h1 className="text-xl sm:text-2xl font-semibold text-white mb-2">
          {title}
        </h1>
        <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
          {description}
        </p>
      </div>
    </div>
  );
};

export default ProjectCard;
