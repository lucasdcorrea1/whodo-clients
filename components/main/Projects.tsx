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
        className="text-2xl sm:text-4xl lg:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 mb-16 text-center"
        style={{
          lineHeight: "1.2", // Ajuste de espaçamento entre linhas para evitar cortes
        }}
      >
        Soluções Inovadoras para Impulsionar Negócios
      </h1>

      {/* Subtítulo Inspirador */}
      <p className="text-lg sm:text-xl text-gray-300 text-center mb-12 max-w-4xl">
        Oferecemos tecnologias avançadas e serviços personalizados para transformar suas ideias em grandes conquistas.
      </p>

      {/* Grid de Projetos */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-6xl relative z-10">
        <ProjectCard
          src="/CodeCraf.svg"
          title="Inteligência Artificial"
          description="Soluções de IA personalizadas para automação, análise e suporte ao cliente. Transforme dados em insights poderosos."
        />
        <ProjectCard
          src="/LGPD.svg"
          title="Soluções na Nuvem"
          description="Migração e infraestrutura em nuvem para escalabilidade, segurança e eficiência operacional."
        />
        <ProjectCard
          src="/MVP.svg"
          title="E-commerce Avançado"
          description="Plataformas de e-commerce robustas e otimizadas para aumentar suas vendas e expandir sua presença online."
        />
      </div>

      {/* Background Ajustado */}
      <div
        className="absolute top-0 left-0 w-full h-full bg-no-repeat bg-cover bg-center opacity-50 pointer-events-none z-0"
        style={{
          backgroundImage: "url('/path-to-your-background-image.png')",
        }}
      ></div>
    </div>
  );
};

export default Projects;
