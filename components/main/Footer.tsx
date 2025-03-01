import React from "react";
import Link from "next/link";
import Image from "next/image";
import { FaInstagram, FaYoutube, FaTiktok } from "react-icons/fa";
import {
  RxGithubLogo,
  RxDiscordLogo,
  RxTwitterLogo,
  RxLinkedinLogo,
} from "react-icons/rx";

const Footer = () => {
  return (
    <footer className="w-full text-gray-400 py-10 px-6 relative z-20">
      {/* Seção principal */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {/* Ajuda */}
        <div>
          <h2 className="font-bold text-lg text-white mb-4">Ajuda</h2>
          <ul className="space-y-3">
            <li>
              <a
                href="/support" 
                rel="noopener noreferrer"
                className="hover:text-purple-400 transition"
              >
                Central de Ajuda
              </a>
            </li>
            <li>
              <a
                href="https://www.asaas.com/ouvidoria"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-purple-400 transition"
              >
                Ouvidoria
              </a>
            </li>
            <li>
              <a
                href="https://www.contatoseguro.com.br/alerta_fraude_asaas"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-purple-400 transition"
              >
                Alerta de Fraude
              </a>
            </li>
          </ul>
        </div>

        {/* Informações úteis */}
        <div>
          <h2 className="font-bold text-lg text-white mb-4">Links Rápidos</h2>
          <ul className="space-y-3">
            <li>
              <a
                href="https://api.Brillify.com.br/swagger/index.html"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-purple-400 transition"
              >
                APIs de Integração
              </a>
            </li>
            <li>
              <a
                href="https://www.asaas.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-purple-400 transition"
              >
                Meios de Pagamento
              </a>
            </li>
            <li>
              <Link href="/blog" className="hover:text-purple-400 transition">
                Blog
              </Link>
            </li>
            <li>
              <Link href="/landing" className="hover:text-purple-400 transition">
                Landing Codecrafters
              </Link>
            </li>
          </ul>
        </div>

        {/* Sobre e Contato */}
        <div>
          <h2 className="font-bold text-lg text-white mb-4">Sobre</h2>
          <ul className="space-y-3">
            <li>
              <Link href="/about" className="hover:text-purple-400 transition">
                Sobre a Brillify
              </Link>
            </li>
            <li>
              <Link href="/careers" className="hover:text-purple-400 transition">
                Carreiras
              </Link>
            </li>
            <li className="cursor-pointer hover:text-purple-400 transition">
              suporte@brillify.com.br
            </li>
          </ul>
        </div>

        {/* Redes sociais */}
        <div>
          <h2 className="font-bold text-lg text-white mb-4">Siga-nos</h2>
          <div className="flex space-x-4">
            <a
              href="https://www.instagram.com/brillify.oficial"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-purple-400 transition"
            >
              <FaInstagram className="text-2xl" />
            </a>
            {/* <a
              href="https://www.youtube.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-purple-400 transition"
            >
              <FaYoutube className="text-2xl" />
            </a> */}
            {/* <a
              href="https://github.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-purple-400 transition"
            >
              <RxGithubLogo className="text-2xl" />
            </a> */}
            {/* <a
              href="https://discord.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-purple-400 transition"
            >
              <RxDiscordLogo className="text-2xl" />
            </a> */}
            {/* <a
              href="https://twitter.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-purple-400 transition"
            >
              <RxTwitterLogo className="text-2xl" />
            </a> */}
            <a
              href="https://linkedin.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-purple-400 transition"
            >
              <RxLinkedinLogo className="text-2xl" />
            </a>
            <a
              href="https://www.tiktok.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-purple-400 transition"
            >
              <FaTiktok className="text-2xl" />
            </a>
          </div>
        </div>
      </div>

      {/* Rodapé inferior com integração sutil e versão do app */}
      <div className="mt-10 border-t border-gray-700 pt-6 text-sm text-center text-gray-500">
        <p className="mb-2">
          © 2025 Brillify Inc. | Todos os direitos reservados.
        </p>
        <p className="mb-4">
        Av. Alonso Y Alonso, 1.219 - 14° Andar - Centro, Franca - SP, 14400-770 (High Business Franca) | CNPJ:
          41.768.424/0001-88
        </p>
        <p className="mb-4">Versão do App: 2.0.0</p>
        <p className="flex justify-center items-center space-x-2">
          <span>Integração com:</span>
          <a
            href="https://www.asaas.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:opacity-80 transition"
          >
            <Image
              src="/svgasaas.svg"
              alt="Logo Asaas"
              width={80}
              height={24}
            />
          </a>
          <span>Parceiro Jurídico:</span>
          <a
            href="https://signajuris.com.br"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:opacity-80 transition"
          >
            <Image
              src="/signa.jpg"
              alt="Logo Signa"
              width={40}
              height={40}
              className="rounded-full"
            />
          </a>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
