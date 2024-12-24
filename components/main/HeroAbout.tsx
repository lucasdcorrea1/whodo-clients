import React from "react";

const HeroAbout = () => {
  return (
    <div className="text-white pt-28 pb-16 px-8 min-h-screen flex flex-col items-center justify-start space-y-16">
      {/* Seção Principal */}
      <div className="text-center max-w-4xl">
        <h1 className="text-5xl sm:text-6xl font-extrabold tracking-tight mb-6">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500">
            CodeCrafterrs
          </span>
        </h1>
        <p className="text-lg sm:text-xl font-light leading-relaxed mb-8 text-gray-300">
          Na{" "}
          <span className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500">
            CodeCrafterrs
          </span>, criamos tecnologias inovadoras para transformar negócios e
          empoderar ideias. Nosso compromisso é construir soluções que criem
          impacto positivo, por meio da inovação e da excelência.
        </p>
      </div>

      {/* Seção de Missão, Visão e Valores */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl w-full">
        <div className="bg-gradient-to-r from-purple-700 to-purple-800 p-6 rounded-lg shadow-md hover:shadow-lg hover:scale-105 transition-transform duration-300">
          <h2 className="text-2xl font-bold mb-3">Missão</h2>
          <p className="text-gray-200 leading-relaxed">
            Oferecer soluções tecnológicas conscientes e inovadoras, que
            simplifiquem o complexo e permitam que nossos clientes alcancem
            seus maiores objetivos.
          </p>
        </div>
        <div className="bg-gradient-to-r from-purple-700 to-purple-800 p-6 rounded-lg shadow-md hover:shadow-lg hover:scale-105 transition-transform duration-300">
          <h2 className="text-2xl font-bold mb-3">Visão</h2>
          <p className="text-gray-200 leading-relaxed">
            Ser reconhecida globalmente como líder em tecnologia,
            destacando-se pela inovação, excelência e impacto transformador no
            mercado.
          </p>
        </div>
        <div className="bg-gradient-to-r from-purple-700 to-purple-800 p-6 rounded-lg shadow-md hover:shadow-lg hover:scale-105 transition-transform duration-300">
          <h2 className="text-2xl font-bold mb-3">Valores</h2>
          <ul className="list-disc list-inside text-gray-200 space-y-4">
            <li>
              <strong>Integridade:</strong> Atuamos com ética, honestidade e
              transparência.
            </li>
            <li>
              <strong>Inovação:</strong> Questionamos limites e entregamos
              ideias que transformam.
            </li>
            <li>
              <strong>Excelência:</strong> Buscamos sempre a perfeição em cada
              detalhe.
            </li>
            <li>
              <strong>Colaboração:</strong> Acreditamos no poder das conexões e
              parcerias.
            </li>
            <li>
              <strong>Impacto:</strong> Criamos soluções que geram resultados
              reais e duradouros.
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
