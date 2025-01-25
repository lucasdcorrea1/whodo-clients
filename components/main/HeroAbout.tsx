import React from "react";

const HeroAbout = () => {
  return (
    <div className="text-white pt-28 pb-16 px-8 min-h-screen flex flex-col items-center justify-start space-y-16">
      {/* Seção Principal */}
      <div className="text-center max-w-4xl">
        <h1 className="text-5xl sm:text-6xl font-extrabold tracking-tight mb-6">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-green-500">
            Inove com Whodo
          </span>
        </h1>
        <p className="text-lg sm:text-xl font-light leading-relaxed mb-8 text-gray-300">
          Potencialize seu negócio com consultorias estratégicas voltadas para{" "}
          <span className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-green-500">
            inovação digital
          </span>. Transformamos ideias em soluções tecnológicas que geram
          impacto e crescimento sustentável.
        </p>
      </div>

      {/* Seção de Serviços Oferecidos */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl w-full">
        <div className="bg-gradient-to-r from-blue-700 to-blue-800 p-6 rounded-lg shadow-md hover:shadow-lg hover:scale-105 transition-transform duration-300">
          <h2 className="text-2xl font-bold mb-3">Estratégia Digital</h2>
          <p className="text-gray-200 leading-relaxed">
            Desenvolvemos estratégias que alinham tecnologia e negócios para
            alcançar resultados transformadores.
          </p>
        </div>
        <div className="bg-gradient-to-r from-blue-700 to-blue-800 p-6 rounded-lg shadow-md hover:shadow-lg hover:scale-105 transition-transform duration-300">
          <h2 className="text-2xl font-bold mb-3">Transformação Tecnológica</h2>
          <p className="text-gray-200 leading-relaxed">
            Implementamos soluções tecnológicas personalizadas para modernizar
            seus processos e aumentar a eficiência.
          </p>
        </div>
        <div className="bg-gradient-to-r from-blue-700 to-blue-800 p-6 rounded-lg shadow-md hover:shadow-lg hover:scale-105 transition-transform duration-300">
          <h2 className="text-2xl font-bold mb-3">Capacitação e Inovação</h2>
          <p className="text-gray-200 leading-relaxed">
            Treinamos sua equipe para pensar de forma inovadora e aplicar
            tecnologia de forma estratégica.
          </p>
        </div>
      </div>

      {/* Seção de Diferenciais */}
      <div className="text-center max-w-4xl mt-12">
        <h2 className="text-4xl font-extrabold tracking-tight mb-6">
          Por que escolher a Whodo?
        </h2>
        <p className="text-lg sm:text-xl font-light leading-relaxed text-gray-300">
          Nossa abordagem é colaborativa e focada em resultados. Combinamos
          experiência em tecnologia e negócios para criar soluções inovadoras
          que impulsionam seu crescimento.
        </p>
      </div>

      {/* Botão de Ação */}
      <div className="mt-8">
        <a
          href="#"
          className="px-8 py-4 text-lg font-bold text-white rounded-lg bg-gradient-to-r from-green-500 to-blue-500 hover:opacity-90 shadow-lg transition-transform duration-300"
        >
          Agende uma Consultoria
        </a>
      </div>

      {/* Margem Inferior Adicional */}
      <div className="h-16"></div>
    </div>
  );
};

export default HeroAbout;
