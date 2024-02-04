import Image from "next/image";
import React from "react";

interface Props {
  src: string;
  title: string;
  description: string;
}

const ProjectCard = ({ src, title, description }: Props) => {
  return (
    <div className="py-8 w-[33%] flex flex-col justify-center items-center relative overflow-hidden rounded-lg shadow-lg border border-[#2A0E61]">
      <Image
        src={src}
        alt={title}
        width={300}
        height={300}
        className="object-contain"
      />

      <div className="relative p-2 text-center w-[90%]">
        <h1 className="text-2xl font-semibold text-white">{title}</h1>
        <p className="mt-2 text-gray-300 text-sm">{description}</p>
      </div>
    </div>
  );
};

export default ProjectCard;
