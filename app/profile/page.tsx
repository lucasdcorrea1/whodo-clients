"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { FaEdit, FaSave } from "react-icons/fa";
import { useRouter } from "next/navigation";
import { profileService } from "@/services/ProfileService";

// Tipos para o Perfil do Usuário
interface UserProfile {
  fullName: string;
  phoneNumber: string;
  imageProfile: string;
  cnpj: string;
  address: string;
  updatedAt: string;
}

interface User {
  name: string;
  email: string;
  profile: UserProfile;
}

const ProfilePage: React.FC = () => {
  const [user, setUser] = useState<any>(null);
  const [profileUser, setProfileUser] = useState<UserProfile | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editProfile, setEditProfile] = useState<UserProfile | null>(null);
  const router = useRouter();

  // useEffect(() => {
  //   // Ao carregar a página, busca o perfil do usuário
  //   const userData = localStorage.getItem("user");
  //   const fetchProfile = async () => {
  //     try {
  //       const userProfile = await profileService.getProfile();
  //       if (userProfile) {
  //         setProfileUser(userProfile);
  //       } else {
  //         // Se a API não retornar nada, significa que não existe perfil
  //         // Você pode já iniciar o modo de edição/cadastro
  //         setIsEditing(true);
  //       }
  //     } catch (error) {
        
  //       console.error("Erro ao buscar o perfil:", error);
  //       // Se der erro 401 ou algo assim, redireciona para login
  //       router.replace("/login");
  //     }
  //   };

  //   fetchProfile();
  // }, [router]);

  
useEffect(() => {
  const userData = localStorage.getItem("user");

  if (userData) {
    const parsedUser = JSON.parse(userData) as User;

    // Se não existir `profile`, cria um objeto de perfil vazio
    if (!parsedUser.profile) {
      parsedUser.profile = {
        fullName: "",
        phoneNumber: "",
        imageProfile: "",
        cnpj: "",
        address: "",
        updatedAt: new Date().toISOString(),
      };
      // Já coloca em modo de edição, pois queremos cadastrar o perfil
      setIsEditing(true);
    }

    setUser(parsedUser);
    setEditProfile({ ...parsedUser.profile });
  } else {
    router.replace("/login");
  }
}, [router]);

  const handleInputChange = (field: keyof UserProfile, value: string) => {
    if (editProfile) {
      setEditProfile({ ...editProfile, [field]: value });
    }
  };

  const handleSave = () => {
    if (user && editProfile) {
      const updateUser = { 
        name: user.name,
        address: editProfile.address,
        cnpj: editProfile.cnpj,
        phoneNumber: editProfile.phoneNumber,
        imageProfile: editProfile.imageProfile,
      };

      profileService.updateProfile(updateUser).then((r) => {
        const updatedUser = { ...user, profile: { ...editProfile, updatedAt: new Date().toISOString() } };
        setUser(updatedUser);
        setIsEditing(false);
        localStorage.setItem("user", JSON.stringify(updatedUser));
      })
    }
  };

  if (!user || !editProfile) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-gray-500">Carregando perfil...</p>
      </div>
    );
  }

  const { profile, email } = user;

  return (
    <div className="relative flex flex-col items-center min-h-screen px-6 pt-20 pb-10 text-white z-20">
      {/* Título */}
      <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-600 mb-10">
        Meu Perfil
      </h1>

      {/* Card de Perfil */}
      <div className="bg-gray-800 rounded-lg shadow-lg p-6 w-full max-w-3xl">
        <div className="flex items-center gap-6 mb-6">
          <Image
            src={profile.imageProfile || "/default-avatar.png"}
            alt="Foto do Usuário"
            width={120}
            height={120}
            className="w-28 h-28 rounded-full border-4 border-blue-500 shadow-md object-cover"
          />
          <div className="flex-1">
            {isEditing ? (
              <input
                type="text"
                value={editProfile.fullName || ""}
                onChange={(e) => handleInputChange("fullName", e.target.value)}
                className="bg-gray-700 text-white text-lg rounded p-2 w-full"
                placeholder="Nome Completo"
              />
            ) : (
              <h2 className="text-2xl font-bold">{profile.fullName}</h2>
            )}
            <p className="text-gray-300">{email}</p>
            <p className="text-sm text-gray-400 mt-2">
              Última atualização:{" "}
              {new Intl.DateTimeFormat("pt-BR", {
                day: "2-digit",
                month: "short",
                year: "numeric",
              }).format(new Date(profile.updatedAt))}
            </p>
          </div>
        </div>

        {/* Detalhes do Perfil */}
        <div className="bg-gray-700 rounded-lg p-4">
          <h3 className="text-xl font-bold mb-4 text-white">Detalhes do Perfil</h3>
          <div className="space-y-3 text-gray-300">
            <div className="flex gap-2 items-center">
              <span className="font-semibold text-white w-1/4">Telefone:</span>
              {isEditing ? (
                <input
                  type="text"
                  value={editProfile.phoneNumber || ""}
                  onChange={(e) => handleInputChange("phoneNumber", e.target.value)}
                  className="bg-gray-600 text-white rounded p-1 flex-1"
                />
              ) : (
                <span className="flex-1">{profile.phoneNumber}</span>
              )}
            </div>
            <div className="flex gap-2 items-center">
              <span className="font-semibold text-white w-1/4">Documento:</span>
              {isEditing ? (
                <input
                  type="text"
                  value={editProfile.cnpj || ""}
                  onChange={(e) => handleInputChange("cnpj", e.target.value)}
                  className="bg-gray-600 text-white rounded p-1 flex-1"
                />
              ) : (
                <span className="flex-1">{profile.cnpj}</span>
              )}
            </div>
            <div className="flex gap-2 items-center">
              <span className="font-semibold text-white w-1/4">Endereço:</span>
              {isEditing ? (
                <textarea
                  value={editProfile.address || ""}
                  onChange={(e) => handleInputChange("address", e.target.value)}
                  className="bg-gray-600 text-white rounded p-1 flex-1 resize-none"
                />
              ) : (
                <span className="flex-1">{profile.address}</span>
              )}
            </div>
          </div>
        </div>

        {/* Botões */}
        <div className="mt-6 flex justify-end gap-4">
          {isEditing ? (
            <button
              onClick={handleSave}
              className="bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-500 transition flex items-center gap-2"
            >
              <FaSave />
              Salvar
            </button>
          ) : (
            <button
              onClick={() => setIsEditing(true)}
              className="bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-500 transition flex items-center gap-2"
            >
              <FaEdit />
              Editar
            </button>
          )}
        </div>
      </div>

      {/* Botão de Voltar */}
      <button
        onClick={() => router.push("/dashboard")}
        className="mt-10 bg-gray-700 text-white py-2 px-6 rounded-lg hover:bg-gray-600 transition"
      >
        Voltar ao Dashboard
      </button>
    </div>
  );
};

export default ProfilePage;
