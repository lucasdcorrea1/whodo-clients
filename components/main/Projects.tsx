import React from "react";
import ProjectCard from "../sub/ProjectCard";

const Projects = () => {
  return (
    <div
      className="flex flex-col items-center justify-center pt-16 px-4 sm:px-8 lg:px-12 relative"
      id="projects"
    >
      {/* Título da Seção */}
      <h1 className="text-2xl sm:text-4xl lg:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 mb-12 text-center">
        Transformação Digital com Segurança e Inovação
      </h1>

      {/* Grid de Projetos */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-6xl relative z-10">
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

      {/* Background Ajustado */}
      <div className="absolute top-0 left-0 w-full h-full bg-no-repeat bg-cover bg-center opacity-50 pointer-events-none z-0" style={{ backgroundImage: "url('/path-to-your-background-image.png')" }}></div>
    </div>
  );
};

export default Projects;
