"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";

// Tipos para o Perfil do Usuário
interface UserProfile {
  fullName?: string;
  phoneNumber?: string;
  imageProfile?: string;
  cnpj?: string;
  address?: string;
  updatedAt?: string;
}

interface User {
  name: string;
  email: string;
  profile: UserProfile;
}

const ProfilePage: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const router = useRouter();

  useEffect(() => {
    try {
      const userData = localStorage.getItem("user");
      if (userData) {
        setUser(JSON.parse(userData) as User);
      } else {
        router.replace("/login"); // Redireciona para login se não houver dados do usuário
      }
    } catch (error) {
      console.error("Erro ao carregar dados do usuário:", error);
      router.replace("/login");
    }
  }, [router]);

  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-screen z-20">
        <p className="text-gray-500">Carregando perfil...</p>
      </div>
    );
  }

  const { name, email, profile } = user;

  return (
    <div className="relative flex flex-col items-center min-h-screen bg-gradient-to-b from-gray-900 to-gray-800 text-white px-6 pt-24 pb-10 z-20">
      {/* Card do Perfil */}
      <div className="w-full max-w-3xl bg-gray-800 rounded-xl shadow-lg p-6">
        {/* Seção de Avatar e Informações Básicas */}
        <div className="flex items-center gap-6 mb-6">
          <Image
            src={profile?.imageProfile || "/default-avatar.png"}
            alt="Foto do Usuário"
            width={120}
            height={120}
            className="w-28 h-28 rounded-full border-4 border-blue-500 shadow-md object-cover"
          />
          <div>
            <h2 className="text-2xl font-semibold">{profile?.fullName || name}</h2>
            <p className="text-gray-300">{email}</p>
            <p className="text-sm text-gray-400 mt-2">
              Última atualização:{" "}
              {profile?.updatedAt
                ? new Intl.DateTimeFormat("pt-BR", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                  }).format(new Date(profile.updatedAt))
                : "Não disponível"}
            </p>
          </div>
        </div>

        {/* Detalhes do Perfil */}
        <div className="bg-gray-700 rounded-lg p-4">
          <h3 className="text-xl font-bold mb-4">Detalhes do Perfil</h3>
          <div className="text-gray-300 space-y-3">
            <p>
              <span className="font-semibold text-white">Nome Completo:</span>{" "}
              {profile?.fullName || "Não informado"}
            </p>
            <p>
              <span className="font-semibold text-white">Telefone:</span>{" "}
              {profile?.phoneNumber || "Não informado"}
            </p>
            <p>
              <span className="font-semibold text-white">CNPJ:</span>{" "}
              {profile?.cnpj || "Não informado"}
            </p>
            <p>
              <span className="font-semibold text-white">Endereço:</span>{" "}
              {profile?.address || "Não informado"}
            </p>
          </div>
        </div>
      </div>

      {/* Botão de Voltar */}
      <button
        onClick={() => router.push("/dashboard")}
        className="mt-8 bg-blue-600 hover:bg-blue-500 text-white font-semibold py-2 px-6 rounded-lg shadow-md transition-transform hover:scale-105"
      >
        Voltar ao Dashboard
      </button>
    </div>
  );
};

export default ProfilePage;
