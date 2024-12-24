import React from "react";
import ProjectCard from "../sub/ProjectCard";

const Projects = () => {
  return (
    <div
      className="flex flex-col items-center justify-center pt-16 px-4 sm:px-8 lg:px-12 relative"
      id="projects"
    >
      {/* Título da Seção */}
      <h1
        className="text-2xl sm:text-4xl lg:text-5xl font-bold text-white mb-8 text-center"
        style={{
          lineHeight: "1.2",
        }}
      >
        Soluções Inovadoras para Impulsionar Negócios
      </h1>

      {/* Subtítulo Inspirador */}
      <p className="text-lg sm:text-xl text-gray-300 text-center mb-12 max-w-3xl">
        Oferecemos tecnologias avançadas e serviços personalizados para transformar suas ideias em grandes conquistas.
      </p>

      {/* Grid de Projetos */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-6xl relative">
        <ProjectCard
          src="/CodeCraf.svg"
          title="Inteligência Artificial"
          description="Desenvolvemos IA para automação, suporte ao cliente e análises preditivas. Transforme seus dados em decisões inteligentes."
        />
        <ProjectCard
          src="/LGPD.svg"
          title="Soluções na Nuvem"
          description="Oferecemos serviços completos de migração e infraestrutura na nuvem para escalabilidade, segurança e alta disponibilidade."
        />
        <ProjectCard
          src="/MVP.svg"
          title="E-commerce Avançado"
          description="Crie uma experiência única para seus clientes com plataformas de e-commerce personalizadas e otimizadas para alta performance."
        />
      </div>
    </div>
  );
};

export default Projects;
