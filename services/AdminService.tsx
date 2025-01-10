import axios from "axios";

// Auth Services
export const loginUser = async (email: string, password: string) => {
  const response = await axios.post(`https://apihml.codecrafterrs.com.br/api/v1/auth/login`, {
    email,
    password,
  });

  // Salvar token e usuário no localStorage
  const { token, user } = response.data.data;
  localStorage.setItem("token", token);
  localStorage.setItem("user", JSON.stringify(user));

  return response.data;
};

export const registerUser = async (
  name: string,
  email: string,
  password: string,
  cpfCnpj: string
) => {
  const response = await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/user`, {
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

  const response = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/order/subscriptions`, {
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
    const response = await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/order/subscription`, payload, {
      headers: {
        Accept: "*/*",
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (error) {
    
    // throw error.response?.data || { message: "Erro desconhecido." };
  }
};
