import React from "react";

const HeroAbout = () => {
  return (
    <div className="text-white pt-28 pb-16 px-8 min-h-screen flex flex-col items-center justify-start space-y-16">
      {/* Seção Principal */}
      <div className="text-center max-w-4xl">
        <h1 className="text-5xl font-extrabold tracking-tight mb-6 drop-shadow-md">
          Sobre a {" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500">
            CodeCrafterrs
          </span>
        </h1>
        <p className="text-lg font-light leading-relaxed mb-8 text-gray-300">
          Na{" "}
          <span className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500">
            CodeCrafterrs
          </span>, criamos soluções tecnológicas inovadoras para transformar negócios. Nosso compromisso é entregar excelência com impacto real.
        </p>
      </div>

      {/* Seção de Missão, Visão e Valores */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl w-full">
        <div className="bg-purple-800 bg-opacity-20 backdrop-blur-md rounded-lg p-6 shadow-lg hover:scale-105 hover:shadow-xl transition-all duration-300">
          <h2 className="text-2xl font-bold mb-3">Missão</h2>
          <p className="text-gray-200 leading-relaxed">
            Simplificar o complexo, desenvolvendo tecnologias que capacitam
            empresas a alcançar seu máximo potencial.
          </p>
        </div>
        <div className="bg-purple-800 bg-opacity-20 backdrop-blur-md rounded-lg p-6 shadow-lg hover:scale-105 hover:shadow-xl transition-all duration-300">
          <h2 className="text-2xl font-bold mb-3">Visão</h2>
          <p className="text-gray-200 leading-relaxed">
            Ser referência global em soluções tecnológicas, reconhecida por
            criatividade, qualidade e impacto positivo no mercado.
          </p>
        </div>
        <div className="bg-purple-800 bg-opacity-20 backdrop-blur-md rounded-lg p-6 shadow-lg hover:scale-105 hover:shadow-xl transition-all duration-300">
          <h2 className="text-2xl font-bold mb-3">Valores</h2>
          <ul className="list-disc list-inside text-gray-200 space-y-4">
            <li>
              <strong>Integridade:</strong> Ética e transparência em tudo que fazemos.
            </li>
            <li>
              <strong>Inovação:</strong> Desafiar o status quo com ideias ousadas e tecnológicas.
            </li>
            <li>
              <strong>Excelência:</strong> Entregar qualidade superior em cada projeto.
            </li>
            <li>
              <strong>Colaboração:</strong> Crescer juntos, valorizando parcerias sólidas.
            </li>
            <li>
              <strong>Impacto:</strong> Criar soluções que realmente fazem a diferença.
            </li>
          </ul>
        </div>
      </div>

      {/* Margem Inferior Adicional */}
      <div className="h-16"></div>
    </div>
  );
};

export default HeroAbout;
