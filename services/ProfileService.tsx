import axios from "axios";
import { getToken } from "./AdminService";
// import { Consultancy, AuthResponse,Plan, Product, User , Post, Company, Subscription, PaginatedResponse} from "@/types/Consultancy";

// import { UserProfile, User } from "@/types/Consultancy"; 
// Ajuste o path e nome dos types conforme sua aplicação

const API_URL = "https://api.brillify.com.br";

export const profileService = {
  /**
   * Obtém o perfil do usuário logado.
   */
  async getProfile(): Promise<any> {
    const token = getToken();
    if (!token) throw new Error("Usuário não autenticado.");

    try {
      // Ajuste a rota conforme a sua API real
      const response = await axios.get<{ data: any }>(
        `${API_URL}/api/v1/user`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      // Retornamos o objeto de perfil
      return response.data.data;
    } catch (error) {
      // handleError(error);
    }
  },

  /**
   * Cria o perfil do usuário (caso não exista).
   */
  async createProfile(profileData: any): Promise<any> {
    const token = getToken();
    if (!token) throw new Error("Usuário não autenticado.");

    try {
      // Ajuste a rota e método (POST/PUT) conforme sua API.
      const response = await axios.post<{ data: any }>(
        `${API_URL}/api/v1/user/profile`,
        profileData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      return response.data.data;
    } catch (error) {
      // handleError(error);
    }
  },

  async getUsers(): Promise<any> {
    const token = getToken();
    if (!token) throw new Error("Usuário não autenticado.");

    try {
      // Ajuste a rota e método (POST/PUT) conforme sua API.
      const response = await axios.get<{ data: any }>(
        `${API_URL}/api/v1/user`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      return response.data;
    } catch (error) {
      // handleError(error);
    }
  },

  
  /**
   * Atualiza o perfil do usuário.
   */
  async updateProfile(profileData: any): Promise<any> {
    const token = getToken();
    if (!token) throw new Error("Usuário não autenticado.");

    try {
      // Ajuste a rota conforme a sua API real
      const response = await axios.put<{ data: any }>(
        `${API_URL}/api/v1/user/profile`,
        {
          userProfile: profileData,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      return response.data.data;
    } catch (error) {
      // handleError(error);
    }
  },
};
