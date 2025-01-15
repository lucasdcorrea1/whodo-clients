import axios from "axios";

const API_URL =  "http://localhost:5000";

// Auth Services
export const loginUser = async (email: string, password: string) => {
  const response = await axios.post(`${API_URL}/api/v1/auth/login`, {
    email,
    password,
  });

  // Salvar token e usuário no localStorage
  const { token, user } = response.data.data;
  localStorage.setItem("token", token);
  localStorage.setItem("user", JSON.stringify(user));

  return response.data;
};

export const blogService = {
  // Busca todos os posts
  async getPosts() {
    const response = await axios.get(`${API_URL}/api/v1/blog/posts`);
    return response.data.data;
  },

  // Incrementa likes de um post
  async incrementLike(postId: string) {
    await axios.put(`${API_URL}/api/v1/blog/posts/${postId}/like`);
  },

  // Incrementa visualizações de um post
  async incrementView(postId: string) {
    await axios.put(`${API_URL}/api/v1/blog/posts/${postId}/view`);
  },
};

export const registerUser = async (
  name: string,
  email: string,
  password: string,
  cpfCnpj: string
) => {
  const response = await axios.post(`${API_URL}/api/v1/user`, {
    name,
    email,
    password,
    CpfCnpj: cpfCnpj,
  });

  return response.data;
};

export const getToken = () => localStorage.getItem("token");

export const getUser = () => {
  const user = localStorage.getItem("user");
  return user ? JSON.parse(user) : null;
};

export const clearAuthData = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
};

// Subscription Services
export const getUserSubscriptions = async () => {
  const token = getToken();
  if (!token) {
    throw new Error("Usuário não autenticado.");
  }

  const response = await axios.get(`${API_URL}/api/v1/order/subscriptions`, {
    headers: {
      Accept: "*/*",
      Authorization: `Bearer ${token}`,
    },
  });
  return response.data;
};

export const createSubscription = async (value: number) => {
  const token = getToken();
  if (!token) {
    throw new Error("Usuário não autenticado.");
  }

  const payload = {
    value: value,
  };

  try {
    const response = await axios.post(`${API_URL}/api/v1/order/subscription`, payload, {
      headers: {
        Accept: "*/*",
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: "Erro desconhecido." };
  }
};
