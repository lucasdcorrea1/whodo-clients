// src/services/AdminService.ts
import axios from "axios";
import {
  Consultancy,
  AuthResponse,
  Plan,
  Product,
  User,
  Post,
  Company,
  Subscription,
  PaginatedResponse,
} from "@/types/Consultancy";

const API_URL = "https://api.brillify.com.br";
const API_GO_URL = "https://walrus-app-hpj92.ondigitalocean.app";

/**
 * Funções auxiliares (getToken, handleError, etc.)
 */
const handleError = (error: unknown): never => {
  if (axios.isAxiosError(error)) {
    throw new Error(error.response?.data?.message || "Erro inesperado.");
  }
  throw new Error("Erro inesperado.");
};

export const getToken = (): string | null => localStorage.getItem("token");

export const clearAuthData = (): void => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
};

export const getUser = (): User | null => {
  const user = localStorage.getItem("user");
  return user ? JSON.parse(user) : null;
};

/**
 * Exemplo de rota que atualiza *TEMPLATE* e *THEME* juntos no mesmo endpoint
 */
interface UpdateTemplateAndThemePayload {
  // Dados do Template
  name?: string;
  description?: string;
  previewUrl?: string;
  jsonData?: string; // Layout/cores do template

  // Dados do Theme
  themeId?: number;
  themeName?: string;
  themeDescription?: string;
  themeJsonData?: string;
  themePreviewUrl?: string;
}

export const templateService = {
  async updateTemplate(templateId: string | number, data: {
    name?: string;
    jsonData?: any;
  }): Promise<any> {
    // Chama PUT /templates/:id
    const response = await axios.put(
      `${API_GO_URL}/templates/${templateId}`,
      data,
      { headers: { "Content-Type": "application/json" } }
    );
    return response.data;
  },

  async getTemplateById(templateId: string | number): Promise<any> {
    const response = await axios.get(`${API_GO_URL}/templates/${templateId}`);
    return response.data; // ou .data.data, dependendo da sua estrutura
  },

  // etc. se precisar de create, list, delete...
};

export const themeService = {
  /**
   * Recupera lista de 'temas' disponíveis (já existente).
   */
  async getThemes(): Promise<
    { id: string; name: string; description?: string; previewUrl?: string }[]
  > {
    try {
      const response = await axios.get<{ data: { id: string; name: string }[] }>(
        `${API_URL}/api/v1/theme`
      );
      return response.data.data;
    } catch (error) {
      handleError(error);
      return Promise.reject(new Error("Erro inesperado."));
    }
  },

  /**
   * Atualização conjunta (Template + Theme) no endpoint Go
   * Supondo que 'templateId' é o ID do Template no Go
   */
  async updateTheme(themeId: string | number, data: {
    name?: string;
    description?: string;
    jsonData?: any;
    previewUrl?: string;
  }): Promise<any> {
    // Chama PUT /themes/:id
    const response = await axios.put(
      `${API_GO_URL}/themes/${themeId}`,
      data,
      { headers: { "Content-Type": "application/json" } }
    );
    return response.data;
  },

};



// Auth Services
export const loginUser = async (email: string, password: string): Promise<AuthResponse> => {
  try {
    const response = await axios.post < AuthResponse > (`${API_URL}/api/v1/auth/login`, {
      email,
      password,
    });

    const { token, user } = response.data.data;
    localStorage.setItem("token", token);
    localStorage.setItem("user", JSON.stringify(user));

    return response.data;
  } catch (error) {
    handleError(error);
    return Promise.reject(new Error("Erro inesperado."));
  }
};

export const registerUser = async (
  name: string,
  email: string,
  password: string,
  cpfCnpj: string
): Promise<User> => {
  try {
    const response = await axios.post < User > (`${API_URL}/api/v1/user`, {
      name,
      email,
      password,
      CpfCnpj: cpfCnpj,
    });

    return response.data;
  } catch (error) {
    handleError(error);
    return Promise.reject(new Error("Erro inesperado."));
  }
};

// Blog Services
export const blogService = {
  async getPosts(): Promise<Post[]> {
    try {
      const response = await axios.get < { data: Post[] } > (`${API_URL}/api/v1/blog/posts`);
      return response.data.data;
    } catch (error) {
      handleError(error);
      return Promise.reject(new Error("Erro inesperado."));
    }
  },

  async incrementLike(postId: string): Promise<void> {
    try {
      await axios.put(`${API_URL}/api/v1/blog/posts/${postId}/like`);
    } catch (error) {
      handleError(error);
      return Promise.reject(new Error("Erro inesperado."));
    }
  },

  async incrementView(postId: string): Promise<void> {
    try {
      await axios.put(`${API_URL}/api/v1/blog/posts/${postId}/view`);
    } catch (error) {
      handleError(error);
      return Promise.reject(new Error("Erro inesperado."));
    }
  },
};

// Subscription Services
export const getUserSubscriptions = async (): Promise<Subscription[]> => {
  const token = getToken();
  if (!token) throw new Error("Usuário não autenticado.");

  try {
    const response = await axios.get < { data: Subscription[] } > (
      `${API_URL}/api/v1/plans/subscriptions`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return response.data.data;
  } catch (error) {
    handleError(error);
    return Promise.reject(new Error("Erro inesperado."));
  }
};

export const createSubscription = async (value: number): Promise<Subscription> => {
  const token = getToken();
  if (!token) throw new Error("Usuário não autenticado.");

  try {
    const response = await axios.post < Subscription > (
      `${API_URL}/api/v1/plans/subscription`,
      { value },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return response.data;
  } catch (error) {
    handleError(error);
    return Promise.reject(new Error("Erro inesperado."));
  }
};


// Product Services
export const productService = {
  async getProducts(pageSize: number, pageNumber: number): Promise<PaginatedResponse<Product>> {
    const token = getToken();
    if (!token) throw new Error("Usuário não autenticado.");

    try {
      const response = await axios.get < { items: Product[]; totalPages: number } > (
        `${API_URL}/api/v1/product`,
        {
          params: { PageSize: pageSize, PageNumber: pageNumber },
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      return {
        items: response.data.items,
        totalPages: response.data.totalPages || 1,
      };
    } catch (error) {
      handleError(error);
      return Promise.reject(new Error("Erro inesperado."));
    }
  },
};

// Consultancy Services
export const consultancyService = {
  async createConsultancy({
    name,
    email,
    message,
    type,
  }: {
    name: string;
    email: string;
    message: string;
    type: string;
  }): Promise<void> {
    const token = getToken();
    if (!token) throw new Error("Usuário não autenticado.");

    try {
      await axios.post(
        `${API_URL}/api/v1/consultancy`,
        {
          name,
          email,
          message,
          type,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
    } catch (error) {
      handleError(error);
    }
  },

  async getClientConsultancies(): Promise<Consultancy[]> {
    const token = getToken();
    if (!token) throw new Error("Usuário não autenticado.");

    try {
      const response = await axios.get < { data: Consultancy[] } > (
        `${API_URL}/api/v1/consultancy/client`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      return response.data.data;
    } catch (error) {
      handleError(error);
      return Promise.reject(new Error("Erro ao carregar as consultorias."));
    }
  },
  // Outros métodos...
  async updateViewedStatus(id: number, viewed: boolean): Promise<void> {
    const response = await fetch(`/api/consultancies/${id}/viewed`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ viewed }),
    });

    if (!response.ok) {
      throw new Error("Failed to update viewed status");
    }
  },
  async getAllConsultancies(): Promise<Consultancy[]> {
    const token = getToken();
    if (!token) throw new Error("Usuário não autenticado.");

    try {
      const response = await axios.get < { data: Consultancy[] } > (
        `${API_URL}/api/v1/consultancy/moderator`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      return response.data.data;
    } catch (error) {
      handleError(error);
      return Promise.reject(new Error("Erro ao carregar todas as consultorias."));
    }
  },
};


export const fetchPlans = async (): Promise<Plan[]> => {
  const token = localStorage.getItem("token");
  if (!token) {
    throw new Error("Usuário não autenticado.");
  }

  try {
    const response = await axios.get < { data: Plan[] } > (`${API_URL}/api/v1/plans`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(error.response?.data?.message || "Erro ao carregar os planos.");
    }
    throw new Error("Erro inesperado.");
  }
};
/**
 * ================================
 * Abaixo, código pré-existente (exemplos de login, register, etc.)
 * ================================
 */
// Subscription Services
export const createDetailedSubscription = async (formData: {
  companyName: string;
  companyDescription: string;
  themeId: number;
  templateId: number;
  value: number;
}): Promise<Subscription> => {
  const token = getToken();
  if (!token) throw new Error("Usuário não autenticado.");

  try {
    const response = await axios.post<Subscription>(
      `${API_URL}/api/v1/plans/subscription`,
      {
        companyName: formData.companyName,
        companyDescription: formData.companyDescription,
        themeId: formData.themeId,
        templateId: formData.templateId,
        value: formData.value,
      },
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return response.data;
  } catch (error) {
    handleError(error);
    return Promise.reject(new Error("Erro ao criar a assinatura."));
  }
};

// ... (demais services, loginUser, registerUser, blogService, etc.) ...

export const companyService = {
  async getCompanyById(companyId: string): Promise<Company> {
    try {
      const response = await axios.get<{ data: Company }>(
        `${API_URL}/api/v1/company/${companyId}`
      );
      return response.data.data;
    } catch (error) {
      handleError(error);
      return Promise.reject(new Error("Erro inesperado."));
    }
  },

  async updateCompanyTheme(companyId: string, themeId: string): Promise<void> {
    const token = getToken();
    if (!token) throw new Error("Usuário não autenticado.");

    try {
      await axios.put(
        `${API_URL}/api/v1/company/${companyId}/theme/${themeId}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
    } catch (error) {
      handleError(error);
      return Promise.reject(new Error("Erro inesperado."));
    }
  },

  async getUserCompanies(): Promise<Company[]> {
    const token = getToken();
    if (!token) throw new Error("Usuário não autenticado.");

    try {
      const response = await axios.get<{ data: Company[] }>(
        `${API_URL}/api/v1/user/companies`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      return response.data.data;
    } catch (error) {
      handleError(error);
      return Promise.reject(new Error("Erro inesperado."));
    }
  },
};

// ... (demais services de produto, consultoria, etc.) ...
