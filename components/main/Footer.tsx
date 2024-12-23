import React from "react";
import {
  RxDiscordLogo,
  RxGithubLogo,
  RxInstagramLogo,
  RxTwitterLogo,
  RxLinkedinLogo,
} from "react-icons/rx";
import { FaYoutube } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="w-full text-gray-200 py-10 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {/* Comunidade */}
        <div className="flex flex-col items-center lg:items-start">
          <h2 className="font-bold text-lg mb-4">Comunidade</h2>
          <ul className="space-y-3">
            <li className="flex items-center gap-2 cursor-pointer hover:text-purple-400 transition">
              <FaYoutube />
              <span>Youtube</span>
            </li>
            <li className="flex items-center gap-2 cursor-pointer hover:text-purple-400 transition">
              <RxGithubLogo />
              <span>Github</span>
            </li>
            <li className="flex items-center gap-2 cursor-pointer hover:text-purple-400 transition">
              <RxDiscordLogo />
              <span>Discord</span>
            </li>
          </ul>
        </div>

        {/* Mídias Sociais */}
        <div className="flex flex-col items-center lg:items-start">
          <h2 className="font-bold text-lg mb-4">Mídias Sociais</h2>
          <ul className="space-y-3">
            <li className="flex items-center gap-2 cursor-pointer hover:text-purple-400 transition">
              <RxInstagramLogo />
              <span>Instagram</span>
            </li>
            <li className="flex items-center gap-2 cursor-pointer hover:text-purple-400 transition">
              <RxTwitterLogo />
              <span>Twitter</span>
            </li>
            <li className="flex items-center gap-2 cursor-pointer hover:text-purple-400 transition">
              <RxLinkedinLogo />
              <span>Linkedin</span>
            </li>
          </ul>
        </div>

        {/* Sobre */}
        <div className="flex flex-col items-center lg:items-start">
          <h2 className="font-bold text-lg mb-4">Sobre</h2>
          <ul className="space-y-3">
            <li className="cursor-pointer hover:text-purple-400 transition">
              Software House
            </li>
            <li className="cursor-pointer hover:text-purple-400 transition">
              SignaJuris Consultoria
            </li>
            <li className="cursor-pointer hover:text-purple-400 transition">
              suporte@codecrafterrs.com.br
            </li>
          </ul>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="mt-10 text-center border-t border-gray-600 pt-6 text-sm">
        &copy; 2024 CodeCrafterrs Inc. Todos os direitos reservados.
      </div>
    </footer>
  );
};

export default Footer;
