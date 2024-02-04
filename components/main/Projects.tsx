import React from "react";
import ProjectCard from "../sub/ProjectCard";

const Projects = () => {
  return (
    <div
      className="flex flex-col items-center justify-center pt-16 "
      id="projects"
    >
      <h1 className="text-[40px] font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 py-20">
      Transformação Digital com Segurança e Inovação
      </h1>
      <div className="h-full w-full flex flex-col md:flex-row gap-10 px-10">
        <ProjectCard
          src="/CodeCraf.svg"
          title="CodeCrafterrs Alquimistas Digitais"
          description="Forjando Códigos, Transformando Visões. Onde a Inovação encontra a Excelência Técnica."
        />
        <ProjectCard
          src="/LGPD.svg"
          title="Guardião LGPD"
          description="Segurança cibernética eficiente, sua defesa sólida para a conformidade LGPD. Proteja com confiança."
        />
        <ProjectCard
          src="/MVP.svg"
          title="Impulso Inicial"
          description="Desperte Novas Possibilidades com Nosso Lançamento Inovador."
        />
      </div>
    </div>
  );
};

export default Projects;
