'use client';
import React from "react";
import { FaInstagram, FaLinkedin } from "react-icons/fa";

type TimelineItem = {
  date: string;
  description: string;
  imageUrl?: string;
  link?: string;
};

type PortfolioItem = {
  title: string;
  description: string;
  link?: string;
};

type Collaborator = {
  id: string;
  name: string;
  position: string;
  bio: string;
  photoUrl: string;
  instagram?: string;
  linkedin?: string;
  timeline: TimelineItem[];
  projects: PortfolioItem[];
  portfolio: PortfolioItem[];
  careerAndStudies: PortfolioItem[];
};

const collaboratorData: Collaborator[] = [
  {
    id: "lucas",
    name: "Lucas Damas Correa",
    position: "CEO",
    bio: "Sou Lucas Damas Correa, um desenvolvedor apaixonado por inovação e liderança. Com anos de experiência em desenvolvimento de software, fundei empresas como CodeCrafterrs e Whodo para criar soluções tecnológicas que impactam vidas. Minha trajetória reflete dedicação, aprendizado contínuo e o desejo de transformar ideias em realidade.",
    photoUrl: "/team/lucasdcorrea.png",
    instagram: "https://www.instagram.com/lucasdcorreabr",
    linkedin: "https://www.linkedin.com/in/lucas-damas",
    timeline: [
      {
        date: "fev de 2017 - ago de 2018",
        description:
          "Curso Técnico em Informática no Senac Brasil. Estudo focado em manutenção de computadores, redes, servidores e desenvolvimento em VB.NET.",
      },
      {
        date: "ago de 2018 - jun de 2021",
        description:
          "Tecnólogo em Análise e Desenvolvimento de Sistemas na Fatec Franca.",
      },
      {
        date: "13 de set. de 2018",

        imageUrl: "https://code-crafterrs-ecommerce-admin-api.nyc3.cdn.digitaloceanspaces.com/code-crafterrs-ecommerce-admin-api/Screenshot%202025-01-25%20000843.png",
        description:
          "Na minha primeira entrevista, Kaio, meu sócio e amigo, me emprestou uma camisa social para eu ir à CloudMed, simbolizando o apoio desde o início da minha carreira.",
      },
      {
        date: "ago de 2018 - fev de 2020",
        description:
          "Estagiário na CloudMed, focado em suporte e manutenção de sistemas UNIMED, aprimorando códigos legados e contribuindo para melhorias operacionais.",
        imageUrl:
          "https://code-crafterrs-ecommerce-admin-api.nyc3.cdn.digitaloceanspaces.com/code-crafterrs-ecommerce-admin-api/IMG-20181208-WA0073.jpg",
        link: "https://cloudmed.io",
      },
      {
        date: "jan de 2018 - jan de 2020",
        description:
          "Engenheiro de software voluntário na Casa de Apoio IANSA, contribuindo com o desenvolvimento web e melhorias na presença online da instituição.",
        link: "https://www.iansa.org.br",
      },
      {
        date: "fev de 2020 - set de 2021",
        description:
          "Desenvolvedor Full-stack na CloudMed, liderando projetos com C#, .NET Core, Node.js, React e Vue. Trabalhei no desenvolvimento de sistemas UNIMED e APIs escaláveis.",
        imageUrl:
          "https://code-crafterrs-ecommerce-admin-api.nyc3.cdn.digitaloceanspaces.com/code-crafterrs-ecommerce-admin-api/eesss.png",
        link: "https://cloudmed.io",
      },
      {
        date: "set de 2021",
        description:
          "Curso de Imersão em Inglês para Tecnologia no Times Idiomas, aprimorando habilidades de comunicação técnica.",
      },
      {
        date: "set de 2021 - abr de 2022",
        description:
          "Back-end Developer na 5by5, contribuindo para o aplicativo Minha Azul, utilizado por aeronautas da Azul, com foco em escalabilidade e performance.",
        imageUrl:
          "https://code-crafterrs-ecommerce-admin-api.nyc3.cdn.digitaloceanspaces.com/code-crafterrs-ecommerce-admin-api/IMG_0061.PNG",
        link: "https://5by5.com.br",
      },
      {
        date: "abr de 2022 - dez de 2024",
        description:
          "Programador no Time de Integrações B2C da Multilaser. Líder em iniciativas de integração e inovação no e-commerce, utilizando .NET e arquiteturas escaláveis.",
        imageUrl:
          "https://code-crafterrs-ecommerce-admin-api.nyc3.cdn.digitaloceanspaces.com/code-crafterrs-ecommerce-admin-api/IMG_0058.PNG",
        link: "https://www.multilaser.com.br",
      },
      {
        date: "14 de agosto de 2024",
        description: "Participação em uma palestra oferecida pela Multilaser na sede da Google, abordando inovações tecnológicas e tendências no setor.",
        imageUrl:
          "https://code-crafterrs-ecommerce-admin-api.nyc3.cdn.digitaloceanspaces.com/code-crafterrs-ecommerce-admin-api/Screenshot%202025-01-25%20003127.png",
      },
      {
        date: "15 de agosto de 2024",
        description: "Participação no AWS Summit São Paulo.",
        imageUrl:
          "https://code-crafterrs-ecommerce-admin-api.nyc3.cdn.digitaloceanspaces.com/code-crafterrs-ecommerce-admin-api/IMG_0064.PNG",
      },
      {
        date: "dez de 2018 - o momento",
        description:
          "Fundador e CEO da Whodo Group, liderando soluções SaaS e consultoria tecnológica para otimização de processos.",
        imageUrl:
          "https://code-crafterrs-ecommerce-admin-api.nyc3.cdn.digitaloceanspaces.com/code-crafterrs-ecommerce-admin-api/whodo.jpg",
        link: "https://whodo.com",
      },
      {
        date: "dez de 2023 - o momento",
        description:
          "CEO da CodeCrafterrs, especializado em desenvolvimento de software personalizado e consultoria técnica.",
      },
      {
        date: "dez de 2023 - o momento",
        description:
          "CEO da Whodo, uma plataforma SaaS inovadora para gestão de projetos e otimização de equipes.",
      },
      {
        imageUrl: "https://code-crafterrs-ecommerce-admin-api.nyc3.cdn.digitaloceanspaces.com/code-crafterrs-ecommerce-admin-api/Screenshot%202025-01-25%20004113.png",
        date: "dez de 2024 - o momento",
        description:
          "Fundação da Brillify como sócio-fundador, unindo inovação e tecnologia no lançamento oficial em 25 de fevereiro.",
        link: "https://www.brillify.com.br"
      }



    ],
    careerAndStudies: [
      {
        title: "Tecnólogo em Análise e Desenvolvimento de Sistemas",
        description: "Fatec Franca (2018 - 2021)",
      },
      {
        title: "Curso Técnico em Informática",
        description: "Senac Brasil (2017 - 2018). Nota final: 10.",
      },
      {
        title: "Curso de Imersão em Inglês para Tecnologia",
        description: "Times Idiomas (2021)",
      },
    ],
    portfolio: [
      {
        title: "Plataforma SaaS Whodo",
        description:
          "Sistema robusto para otimização de processos e integração de equipes, ajudando empresas a alcançar eficiência máxima.",
        link: "https://whodo.com",
      },
      {
        title: "API de Reconhecimento Facial",
        description:
          "Solução inovadora desenvolvida na CloudMed para autenticação biométrica em sistemas médicos.",
      },
      {
        title: "Aplicativo Minha Azul",
        description:
          "Projeto de backend escalável para otimizar a gestão de aeronautas da Azul na 5by5.",
      },
      {
        title: "Sistema UNIMED",
        description:
          "Desenvolvimento e modernização de sistemas legados na CloudMed, promovendo eficiência e confiabilidade.",
      },
      {
        title: "Website Casa de Apoio IANSA",
        description:
          "Plataforma desenvolvida para fortalecer a presença online da instituição e engajar novos apoiadores.",
        link: "https://github.com/lucasdcorrea1/Iansa-web",
      },
    ],
    projects: [
      {
        title: "The Whodo",
        description:
          "Plataforma SaaS para gestão de projetos, promovendo integração e produtividade para empresas de todos os portes.",
      },
      {
        title: "CodeCrafterrs",
        description:
          "Empresa de software especializada em soluções sob medida, consultoria e inovação tecnológica.",
      },
      {
        title: "Casa de Apoio IANSA",
        description:
          "Desenvolvimento de um sistema completo para engajamento social, utilizando Vue.js e Node.js.",
        link: "https://github.com/lucasdcorrea1/Iansa-web",
      },
    ],
  },
  {
    id: "kaio",
    name: "Kaio Lazaro",
    position: "CTO",
    bio: "Kaio Lazaro, cofundador e CTO da CodeCrafterrs, lidera a equipe de tecnologia, impulsionando soluções inovadoras em arquitetura de sistemas e desenvolvimento escalável.",
    photoUrl: "/team/kaio.jpg",
    instagram: "https://www.instagram.com/kaiofelipegl",
    linkedin: "https://www.linkedin.com/in/kaiofgl",
    timeline: [
      {
        date: "dez de 2023 - o momento",
        description:
          "Cofundador e CTO da CodeCrafterrs, desenvolvendo sistemas robustos e liderando a equipe técnica para soluções escaláveis.",
      },
    ],
    careerAndStudies: [],
    portfolio: [
      {
        title: "Arquitetura de Sistemas Escaláveis",
        description:
          "Planejamento e implementação de arquiteturas modernas para atender demandas de projetos SaaS.",
      },
      {
        title: "Plataforma SaaS CodeCrafterrs",
        description:
          "Contribuição fundamental na construção de sistemas para integração e otimização de processos.",
      },
    ],
    projects: [],
  },
  {
    id: "rene",
    name: "Rene Figueiredo",
    position: "CCO",
    bio: "Rene Figueiredo é o Chief Creative Officer da Brillfy, trazendo inovação e criatividade para todos os projetos da empresa.",
    photoUrl: "/team/rene.png",
    instagram: "https://www.instagram.com/_rene_figueiredo_",
    linkedin: "https://www.instagram.com/_rene_figueiredo_",
    timeline: [
      {
        date: "dez de 2023 - o momento",
        description:
          "Cofundador e CCO da CodeCrafterrs, garantindo a excelência criativa em todos os projetos desenvolvidos.",
      },
    ],
    careerAndStudies: [],
    portfolio: [
      {
        title: "Design de Interfaces Intuitivas",
        description:
          "Responsável por criar interfaces focadas na experiência do usuário em produtos da Brillify.",
      },
    ],
    projects: [],
  },
  {
    id: "luna",
    name: "Luna",
    position: "Suporte",
    bio: "Luna Figueiredo é o Chief Creative Officer da Brillfy, trazendo inovação e criatividade para todos os projetos da empresa.",
    photoUrl: "/team/luna.png",
    instagram: "https://www.instagram.com/_rene_figueiredo_",
    linkedin: "https://www.instagram.com/_rene_figueiredo_",
    timeline: [
      {
        date: "dez de 2023 - o momento",
        description:
          "Cofundador e CCO da CodeCrafterrs, garantindo a excelência criativa em todos os projetos desenvolvidos.",
      },
    ],
    careerAndStudies: [],
    portfolio: [
      {
        title: "Design de Interfaces Intuitivas",
        description:
          "Responsável por criar interfaces focadas na experiência do usuário em produtos da Brillify.",
      },
    ],
    projects: [],
  },
  {
    id: "gabriel",
    name: "Gabriel Rui",
    position: "CMO",
    bio: "Gabriel Rui, como CMO da CodeCrafterrs, lidera estratégias de marketing e divulgação para alcançar novos mercados.",
    photoUrl: "/team/gabriel.png",
    instagram: "",
    linkedin: "",
    timeline: [
      {
        date: "dez de 2023 - o momento",
        description:
          "Cofundador e CMO da CodeCrafterrs, responsável pela comunicação e marketing da empresa.",
      },
    ],
    careerAndStudies: [],
    portfolio: [],
    projects: [],
  },
  {
    id: "andressa",
    name: "Andressa",
    position: "Product Manager",
    bio: "Andressa é a gerente de produtos da CodeCrafterrs, garantindo que os projetos atendam às necessidades dos clientes com eficiência.",
    photoUrl: "/team/andressa.jpg",
    instagram: "https://www.instagram.com/andressahscipriano",
    linkedin:
      "https://www.linkedin.com/in/andressa-helena-de-souza-cipriano-60564a2a",
    timeline: [
      {
        date: "dez de 2023 - o momento",
        description:
          "Product Manager na CodeCrafterrs, gerenciando entregas e alinhando expectativas dos clientes.",
      },
    ],
    careerAndStudies: [],
    portfolio: [],
    projects: [],
  },
  {
    id: "david",
    name: "David Barbosa Fernandes",
    position: "Developer Front-End",
    bio: "David Barbosa Fernandes é desenvolvedor front-end na CodeCrafterrs, especializado em criar interfaces web modernas e responsivas.",
    photoUrl: "/team/david.jpg",
    instagram: "https://www.instagram.com/daviidbarbossa",
    linkedin: "https://www.linkedin.com/in/david-barbosa-76b99a260",
    timeline: [
      {
        date: "dez de 2023 - o momento",
        description:
          "Front-End Developer na CodeCrafterrs, desenvolvendo interfaces elegantes e funcionais para sistemas SaaS.",
      },
    ],
    careerAndStudies: [],
    portfolio: [],
    projects: [],
  },
  {
    id: "rafael",
    name: "Rafael Veríssimo da Silva",
    position: "Developer Back-End",
    bio: "Rafael Veríssimo da Silva atua como desenvolvedor back-end na CodeCrafterrs, focado em criar APIs robustas e sistemas escaláveis.",
    photoUrl: "/team/rafael01.jpg",
    instagram: "",
    linkedin: "",
    timeline: [
      {
        date: "dez de 2023 - o momento",
        description:
          "Back-End Developer na CodeCrafterrs, liderando a criação de APIs para suporte a plataformas escaláveis.",
      },
    ],
    careerAndStudies: [],
    portfolio: [],
    projects: [],
  },
  {
    id: "gustavo",
    name: "Gustavo Soares",
    position: "Developer Full-Stack",
    bio: "Gustavo Soares é desenvolvedor full-stack na CodeCrafterrs, combinando habilidades de front-end e back-end para entregar soluções completas.",
    photoUrl: "/team/gugu.jpg",
    instagram: "https://www.instagram.com/gustavo123th",
    linkedin:
      "https://www.linkedin.com/in/gustavo-soares-corr%C3%AAa-807669265",
    timeline: [
      {
        date: "dez de 2023 - o momento",
        description:
          "Full-Stack Developer na CodeCrafterrs, desenvolvendo soluções integradas para sistemas SaaS.",
      },
    ],
    careerAndStudies: [],
    portfolio: [],
    projects: [],
  },

];


type Props = {
  params: { id: string };
};

const CollaboratorPortfolio: React.FC<Props> = ({ params }) => {
  const { id } = params;
  const collaborator = collaboratorData.find((col) => col.id === id);
  if (!collaborator) {
    return (
      <div className="p-6 text-center min-h-screen flex items-center justify-center text-white">
        <h1 className="text-2xl font-bold text-gray-300">
          Colaborador não encontrado
        </h1>
      </div>
    );
  }

  const handleBack = () => {
    if (window.history.length > 1) {
      window.history.back();
    } else {
      window.location.href = '/about'; // Fallback para uma rota específica
    }
  };

  return (
    <div className="flex flex-col items-center min-h-screen mt-20 p-4">
   {/* Botão de Voltar */}
   <div
        className="fixed top-24 right-4 z-[1000] flex items-center justify-center"
        style={{ zIndex: 1000 }}
      >
        <button
          onClick={handleBack}
          className="p-3 bg-purple-500 text-white font-medium rounded-full shadow-md hover:bg-purple-600 transition-all"
        >
          ← Voltar
        </button>
      </div>


      <div className="max-w-4xl w-full p-8 rounded-lg shadow-lg text-gray-100 relative z-20">
        {/* Cabeçalho */}
        <div className="flex flex-col md:flex-row items-center md:items-start md:gap-10 p-6 bg-gradient-to-r from-gray-800 to-gray-900 rounded-xl shadow-lg">
          {/* Imagem do colaborador */}
          <div className="flex-shrink-0 relative w-44 h-44 md:w-52 md:h-52 rounded-full overflow-hidden shadow-lg border-4 border-purple-500">
            <img
              src={collaborator.photoUrl}
              alt={`Foto de ${collaborator.name}`}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Informações do colaborador */}
          <div className="flex-1 flex flex-col items-center md:items-start text-center md:text-left">
            <h1 className="text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-purple-600">
              {collaborator.name}
            </h1>
            <p className="mt-2 text-xl font-medium text-purple-300">{collaborator.position}</p>
            <p className="mt-4 text-gray-300 leading-relaxed">
              {collaborator.bio}
            </p>

            {/* Links de redes sociais */}
            <div className="mt-6 flex gap-5">
              {collaborator.instagram && (
                <a
                  href={collaborator.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-pink-500 hover:text-pink-300 transition duration-300"
                  aria-label={`Instagram de ${collaborator.name}`}
                >
                  <FaInstagram className="w-7 h-7" />
                </a>
              )}
              {collaborator.linkedin && (
                <a
                  href={collaborator.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-500 hover:text-blue-300 transition duration-300"
                  aria-label={`LinkedIn de ${collaborator.name}`}
                >
                  <FaLinkedin className="w-7 h-7" />
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Linha do Tempo */}
        <div className="mt-10">
          <h2 className="text-2xl font-semibold mb-6 text-purple-300 text-center sm:text-left">
            Linha do Tempo
          </h2>
          <div className="relative">
            {/* Linha vertical central (somente para desktop) */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 bg-purple-500 h-full z-10 hidden sm:block"></div>
            <ul className="relative space-y-16">
              {collaborator.timeline.map((item, index) => (
                <li
                  key={index}
                  className={`relative flex flex-col items-center sm:flex-row ${index % 2 === 0 ? "sm:justify-end" : "sm:justify-start"
                    }`}
                >
                  {/* Bolinha no ponto da linha */}
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-5 h-5 bg-purple-500 rounded-full z-20"></div>

                  {/* Linha horizontal conectando à bolinha (desktop) */}
                  <div
                    className={`absolute top-[calc(50%-2px)] w-16 h-1 bg-purple-500 z-10 hidden sm:block ${index % 2 === 0
                      ? "right-[calc(50%+1rem)]"
                      : "left-[calc(50%+1rem)]"
                      }`}
                  ></div>

                  {/* Data (ajuste responsivo) */}
                  <time
                    className={`absolute top-[calc(50%-10px)] text-sm font-medium text-gray-400 ${index % 2 === 0
                      ? "sm:right-[calc(50%+6rem)] sm:text-right left-[calc(50%-3rem)] text-center sm:left-auto"
                      : "sm:left-[calc(50%+6rem)] sm:text-left left-[calc(50%-3rem)] text-center sm:right-auto"
                      }`}
                  >
                    {item.date}
                  </time>

                  {/* Card com descrição */}
                  <div
                    className={`w-full sm:w-[calc(50%-6rem)] max-w-md p-6 rounded-lg shadow-lg bg-gray-700 z-20 ${index % 2 === 0 ? "sm:ml-12 text-right" : "sm:mr-12 text-left"
                      }`}
                  >
                    <p className="mt-2 text-gray-100">{item.description}</p>
                    {item.imageUrl && (
                      <img
                        src={item.imageUrl}
                        alt={item.description}
                        className="mt-4 w-full h-40 object-cover rounded-lg shadow-md"
                      />
                    )}
                    {item.link && (
                      <a
                        href={item.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block mt-4 text-purple-400 underline hover:text-purple-600"
                      >
                        Saiba mais
                      </a>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>


        {/* Portfólio */}
        <div className="mt-10">
          <h2 className="text-2xl font-semibold mb-6 text-purple-300">Artigos e Portfólio</h2>
          <ul className="space-y-6">
            {collaborator.portfolio.map((item, index) => (
              <li
                key={index}
                className="p-4 rounded-lg shadow-md bg-gray-700 hover:bg-gray-600 transition-colors"
              >
                <h3 className="text-lg font-semibold">{item.title}</h3>
                <p className="text-sm text-gray-300 mt-2">{item.description}</p>
                {item.link && (
                  <a
                    href={item.link}
                    className="text-purple-400 text-sm underline hover:text-purple-600 mt-2 inline-block"
                  >
                    Leia mais
                  </a>
                )}
              </li>
            ))}
          </ul>
        </div>

        {/* Carreira e Estudos */}
        <div className="mt-10">
          <h2 className="text-2xl font-semibold mb-6 text-purple-300">Carreira e Estudos</h2>
          <ul className="space-y-6">
            {collaborator.careerAndStudies.map((item, index) => (
              <li
                key={index}
                className="p-4 rounded-lg shadow-md bg-gray-700 hover:bg-gray-600 transition-colors"
              >
                <h3 className="text-lg font-semibold">{item.title}</h3>
                <p className="text-sm text-gray-300 mt-2">{item.description}</p>
              </li>
            ))}
          </ul>
        </div>

        {/* Projetos */}
        <div className="mt-10">
          <h2 className="text-2xl font-semibold mb-6 text-purple-300">Projetos</h2>
          <ul className="space-y-6">
            {collaborator.projects.map((project, index) => (
              <li key={index}>
                <h3 className="text-lg font-semibold">{project.title}</h3>
                <p className="text-sm text-gray-300 mt-2">{project.description}</p>
                {project.link && (
                  <a
                    href={project.link}
                    className="text-purple-400 text-sm underline hover:text-purple-600"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Ver Projeto
                  </a>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default CollaboratorPortfolio;
